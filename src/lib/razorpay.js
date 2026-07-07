/**
 * Lazily loads the Razorpay Standard Checkout script from the CDN.
 * The script is injected into the DOM only when a payment is about to start —
 * never on initial page load — keeping the bundle clean.
 *
 * Usage:
 *   const RazorpayClass = await loadRazorpay();
 *   const rzp = new RazorpayClass(options);
 */
export function loadRazorpay() {
  return new Promise((resolve, reject) => {
    // Already loaded by a previous call in this session
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(window.Razorpay);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;

    script.onload = () => {
      if (window.Razorpay) {
        resolve(window.Razorpay);
      } else {
        reject(new Error('Razorpay script loaded but window.Razorpay is undefined'));
      }
    };

    script.onerror = () =>
      reject(new Error('Failed to load Razorpay SDK. Check your network connection.'));

    document.body.appendChild(script);
  });
}
