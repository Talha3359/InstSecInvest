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

    // Get total users count
    const totalUsers = db
      .prepare('SELECT COUNT(*) as count FROM users WHERE role = ?')
      .get('user') as { count: number };

    // Get users by plan
    const usersByPlan = db
      .prepare(`
        SELECT plan, COUNT(*) as count 
        FROM users 
        WHERE role = 'user'
        GROUP BY plan
      `)
      .all() as { plan: string; count: number }[];

    // Get total revenue
    const totalRevenue = db
      .prepare(`
        SELECT COALESCE(SUM(amount), 0) as total 
        FROM payments 
        WHERE status = 'completed'
      `)
      .get() as { total: number };

    // Get total payments count
    const totalPayments = db
      .prepare('SELECT COUNT(*) as count FROM payments')
      .get() as { count: number };

    // Get completed payments count
    const completedPayments = db
      .prepare(`SELECT COUNT(*) as count FROM payments WHERE status = 'completed'`)
      .get() as { count: number };

    // Get recent users (last 7 days)
    const recentUsers = db
      .prepare(`
        SELECT COUNT(*) as count 
        FROM users 
        WHERE role = 'user' 
        AND created_at >= datetime('now', '-7 days')
      `)
      .get() as { count: number };

    // Get monthly revenue (current month)
    const monthlyRevenue = db
      .prepare(`
        SELECT COALESCE(SUM(amount), 0) as total 
        FROM payments 
        WHERE status = 'completed'
        AND strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')
      `)
      .get() as { total: number };

    return NextResponse.json({
      stats: {
        totalUsers: totalUsers.count,
        usersByPlan,
        totalRevenue: totalRevenue.total,
        totalPayments: totalPayments.count,
        completedPayments: completedPayments.count,
        recentUsers: recentUsers.count,
        monthlyRevenue: monthlyRevenue.total,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
