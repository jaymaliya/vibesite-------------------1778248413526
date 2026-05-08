import Razorpay from 'razorpay';

interface OrderRequestBody {
  amount: number;
  currency: string;
  receipt: string;
}

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as OrderRequestBody;
    const { amount, currency = 'INR', receipt } = body;

    if (!amount || amount <= 0) {
      return Response.json({ error: 'Invalid amount.' }, { status: 400 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json(
        { error: 'Razorpay credentials are not configured.' },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
    });

    return Response.json(order, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error.';
    return Response.json({ error: message }, { status: 500 });
  }
}