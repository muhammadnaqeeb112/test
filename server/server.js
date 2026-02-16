// This is your test secret API key.
const stripe = require('stripe')('sk_test_51T0cg8Aa29g6B24pi573NvGlW96WGlG3LHylyjOtTmTnBiDaiNxY0JM8ONGaP0tdck6S7KYJWcILRZ5THasUj1GP00aUpcsQUp');
const express = require('express');
const app = express();
app.use(express.static('public'));

const YOUR_DOMAIN = 'http://localhost:5173';

app.post('/localhost:4242/create-checkout-session', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
       
        price: 'price_1T0gBmAa29g6B24pmoF6Re2L',
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${YOUR_DOMAIN}?success=true`,
  });

  res.redirect(303, session.url);
});

app.listen(4242, () => console.log('Running on port 4242'));



 