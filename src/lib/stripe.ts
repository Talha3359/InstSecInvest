import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  typescript: true,
});

// Price IDs - In production, create these in Stripe Dashboard
// For now, we'll create prices dynamically during checkout
export const PRICE_CONFIG = {
  basic: {
    monthly: 0,
    yearly: 0,
  },
  professional: {
    monthly: 49900, // $499.00 in cents
    yearly: 499000, // $4,990.00 in cents
  },
  institutional: {
    monthly: 249900, // $2,499.00 in cents
    yearly: 2499000, // $24,990.00 in cents
  },
};
