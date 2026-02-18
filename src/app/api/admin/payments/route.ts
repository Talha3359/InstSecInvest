import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const db = getDb();

    // Get all payments with user info
    const payments = db
      .prepare(`
        SELECT 
          p.id,
          p.user_id,
          p.stripe_session_id,
          p.stripe_subscription_id,
          p.stripe_customer_id,
          p.amount,
          p.currency,
          p.plan,
          p.billing_period,
          p.status,
          p.created_at,
          p.updated_at,
          u.email as user_email,
          u.name as user_name
        FROM payments p
        LEFT JOIN users u ON p.user_id = u.id
        ORDER BY p.created_at DESC
      `)
      .all();

    return NextResponse.json({ payments });
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    );
  }
}
