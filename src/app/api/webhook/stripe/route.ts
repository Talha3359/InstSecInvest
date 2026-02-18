import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getDb } from '@/lib/db';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    let event;

    // If webhook secret is configured, verify the signature
    if (webhookSecret && signature) {
      try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      } catch (err) {
        console.error('Webhook signature verification failed:', err);
        return NextResponse.json(
          { error: 'Invalid signature' },
          { status: 400 }
        );
      }
    } else {
      // For development without webhook secret configured
      event = JSON.parse(body);
    }

    const db = getDb();

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const { plan, billingPeriod, userId } = session.metadata || {};

        if (userId) {
          // Update user's plan
          db.prepare('UPDATE users SET plan = ? WHERE id = ?').run(plan, userId);

          // Create payment record
          db.prepare(`
            INSERT INTO payments (
              user_id, stripe_session_id, stripe_subscription_id, stripe_customer_id,
              amount, plan, billing_period, status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            userId,
            session.id,
            session.subscription,
            session.customer,
            session.amount_total,
            plan,
            billingPeriod,
            'completed'
          );
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        // Handle subscription updates (upgrades, downgrades)
        db.prepare(`
          UPDATE payments 
          SET status = ?, updated_at = datetime('now')
          WHERE stripe_subscription_id = ?
        `).run(subscription.status, subscription.id);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        // Handle subscription cancellation
        const payment = db
          .prepare('SELECT user_id FROM payments WHERE stripe_subscription_id = ?')
          .get(subscription.id) as { user_id: number } | undefined;

        if (payment) {
          db.prepare('UPDATE users SET plan = ? WHERE id = ?').run(
            'basic',
            payment.user_id
          );
          db.prepare(`
            UPDATE payments 
            SET status = 'canceled', updated_at = datetime('now')
            WHERE stripe_subscription_id = ?
          `).run(subscription.id);
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object;
        // Handle successful recurring payment
        console.log('Invoice payment succeeded:', invoice.id);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        // Handle failed payment
        console.log('Invoice payment failed:', invoice.id);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
