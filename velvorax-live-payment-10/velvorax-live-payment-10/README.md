# VELVORAX Live ₹10 Razorpay Payment

This is a standalone live Razorpay payment page with the supplied VELVORAX logo. It creates a server-controlled INR 10.00 order and confirms the payment signature plus the captured payment details directly from Razorpay.

## Important scope
- This package is standalone. It does **not** connect to the existing Marketplace order database or mark Marketplace orders as paid.
- To use it inside the Marketplace, a developer must integrate these routes into the Marketplace backend and connect verified payments to its existing order records.
- The page is configured for LIVE credentials only. It rejects a Key ID that does not start with `rzp_live_`.
- A real live transaction will charge ₹10.00. This is not a sandbox or test-payment page.

## Configure live credentials
1. In `backend/`, copy `.env.example` to `.env`.
2. Open `backend/.env` and replace only the two marked placeholders:

   `RAZORPAY_KEY_ID=<<< rzp_live_TWkV16vxpnUrBO >>>`

   `RAZORPAY_KEY_SECRET=<<< TLsdM6QVa6qs8fpHj3KiN4dt >>>`

3. Keep `.env` private. Never send the Secret Key in chat, email, source control, or frontend code. Do not upload `.env` to Git.

## Install and run
From the `backend/` directory:

```bash
npm install
npm start
```

The app listens on `127.0.0.1:5000`. Put it behind Nginx/Apache with HTTPS and proxy requests to this port. The browser page is served by the same Node app.

## Payment flow
- The server always creates an INR 10.00 order (1000 paise); it ignores browser-supplied amount/currency.
- Razorpay Checkout opens using the public Key ID.
- The server verifies the HMAC signature using the Secret Key.
- The server then fetches the payment from Razorpay and requires matching order ID, INR 10.00, and `captured` status before reporting success.

## Production checklist
- Use only your own Razorpay LIVE API credentials and ensure the Razorpay account is activated for live payments.
- Configure HTTPS before accepting payments.
- Keep `.env` readable only by the service account.
- Configure process supervision (for example PM2 or systemd) and reverse proxy.
- For Marketplace integration, persist the verified payment ID/order ID against the correct Marketplace order and add idempotent webhook handling before fulfilling orders.
- Do not treat the standalone success page as proof that a Marketplace order has been updated.
