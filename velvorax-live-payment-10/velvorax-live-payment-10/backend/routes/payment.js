const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');

const router = express.Router();
const AMOUNT_PAISE = 1000; // Fixed server-side amount: INR 10.00
const CURRENCY = 'INR';

function getRazorpay() {
  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) return null;
  if (!RAZORPAY_KEY_ID.startsWith('rzp_live_')) {
    throw new Error('Live Razorpay Key ID is required for this live-payment application.');
  }
  return new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET
  });
}

router.post('/create-order', async (_req, res) => {
  try {
    const razorpay = getRazorpay();
    if (!razorpay) {
      return res.status(503).json({ success: false, message: 'Razorpay live credentials are not configured.' });
    }

    // Never accept amount or currency from the browser.
    const order = await razorpay.orders.create({
      amount: AMOUNT_PAISE,
      currency: CURRENCY,
      receipt: `velvorax_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
      notes: { purpose: 'VELVORAX secure INR 10 payment' }
    });

    return res.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Razorpay create-order error:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to create payment order.' });
  }
});

router.post('/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!secret) {
      return res.status(503).json({ success: false, message: 'Razorpay live credentials are not configured.' });
    }
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Required payment verification details are missing.' });
    }

    const expected = crypto.createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest();
    let received;
    try {
      received = Buffer.from(String(razorpay_signature), 'hex');
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }
    if (received.length !== expected.length || !crypto.timingSafeEqual(expected, received)) {
      return res.status(400).json({ success: false, message: 'Payment signature verification failed.' });
    }

    // Verify the actual payment with Razorpay, not only the browser callback.
    const razorpay = getRazorpay();
    if (!razorpay) {
      return res.status(503).json({ success: false, message: 'Razorpay live credentials are not configured.' });
    }
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (payment.order_id !== razorpay_order_id ||
        payment.amount !== AMOUNT_PAISE ||
        payment.currency !== CURRENCY ||
        payment.status !== 'captured') {
      return res.status(400).json({
        success: false,
        message: 'Payment is not confirmed as captured for the required INR 10 amount.'
      });
    }

    return res.json({
      success: true,
      message: 'Payment successfully confirmed.',
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      amount: AMOUNT_PAISE,
      currency: CURRENCY,
      status: payment.status
    });
  } catch (error) {
    console.error('Razorpay verification error:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to verify payment at this time.' });
  }
});

module.exports = router;
