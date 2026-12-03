require('dotenv').config();

const express = require('express');
const path = require('path');
const paymentRoutes = require('./routes/payment');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use('/api/payment', paymentRoutes);
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'VELVORAX live payment' });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, '127.0.0.1', () => {
  console.log(`VELVORAX live payment server listening on 127.0.0.1:${port}`);
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.error('WARNING: Razorpay live credentials are missing. Payment creation will be unavailable.');
  } else if (!process.env.RAZORPAY_KEY_ID.startsWith('rzp_live_')) {
    console.error('WARNING: This application requires an rzp_live_ Key ID.');
  }
});
