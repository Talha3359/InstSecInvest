import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { stripe, PRICE_CONFIG } from '@/lib/stripe';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const body = await request.json();
    const { plan, billingPeriod } = body;

    // Validate plan
    const validPlans = ['basic', 'professional', 'institutional'];
    if (!validPlans.includes(plan)) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      );
    }

    // Basic plan is free - redirect to signup
    if (plan === 'basic') {
      return NextResponse.json({ url: '/signup?plan=basic' });
    }

    // Institutional plan - redirect to contact
    if (plan === 'institutional') {
      return NextResponse.json({ url: '/contact?plan=institutional' });
    }

    const priceConfig = PRICE_CONFIG[plan as keyof typeof PRICE_CONFIG];
    const amount = priceConfig[billingPeriod as 'monthly' | 'yearly'];

    // Create Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: session?.user?.email || undefined,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `InstSecInvest ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan`,
              description: `${billingPeriod === 'monthly' ? 'Monthly' : 'Yearly'} subscription to InstSecInvest ${plan} plan`,
              images: ['https://instsecinvest.com/logo.png'],
            },
            unit_amount: amount,
            recurring: {
              interval: billingPeriod === 'monthly' ? 'month' : 'year',
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}&success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      metadata: {
        plan,
        billingPeriod,
        userId: session?.user?.id || '',
      },
    });

    // Create pending payment record if user is logged in
    if (session?.user?.id) {
      const db = getDb();
      db.prepare(`
        INSERT INTO payments (
          user_id, stripe_session_id, amount, plan, billing_period, status
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        parseInt(session.user.id),
        checkoutSession.id,
        amount,
        plan,
        billingPeriod,
        'pending'
      );
    }

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
