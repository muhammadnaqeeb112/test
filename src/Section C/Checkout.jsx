import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe("your_publishable_key");
export async function handleCheckout() {
  const session = await createCheckoutSession();  //session creation is async
  const stripe = await stripePromise;
  stripe.redirectToCheckout({
    sessionId: session.id
  });
}