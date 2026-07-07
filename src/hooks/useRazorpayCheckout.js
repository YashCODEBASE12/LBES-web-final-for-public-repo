import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadRazorpay } from '../lib/razorpay';
import { useProfile } from '../contexts/ProfileContext';
import { supabase } from '../lib/supabase';

/**
 * useRazorpayCheckout
 *
 * Encapsulates the entire Razorpay payment flow:
 *   1. Lazily load checkout.js
 *   2. POST /api/payment/create-order  → get orderId from server
 *   3. Open Razorpay Standard Checkout modal
 *   4. On handler callback → POST /api/payment/verify
 *   5. On success → navigate to /performance
 *
 * Usage:
 *   const { startCheckout, isProcessing, error } = useRazorpayCheckout();
 *   <button onClick={() => startCheckout('Founding Pro')} disabled={isProcessing}>
 *     {isProcessing ? 'Processing…' : 'Subscribe'}
 *   </button>
 *   {error && <p>{error}</p>}
 */
export function useRazorpayCheckout() {
  const { user, profile } = useProfile();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [paymentSuccessTier, setPaymentSuccessTier] = useState(null);

  const { updateSubscriptionLocally } = useProfile();

  const startCheckout = useCallback(
    async (tierName) => {
      // Guard: must be logged in
      if (!user) {
        setError('Please sign in to subscribe.');
        return;
      }

      setIsProcessing(true);
      setError(null);

      try {
        // ── Step 1: Get Auth Token ─────────────────────────────────────────
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.access_token) {
          throw new Error('Authentication expired. Please sign in again.');
        }

        // ── Step 2: Load Razorpay SDK (lazy, cached after first load) ──────
        const RazorpayClass = await loadRazorpay();

        // ── Step 3: Create order on server ─────────────────────────────────
        const orderRes = await fetch('/api/payment/create-order', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token}`
          },
          body: JSON.stringify({
            tierName,
            userId: user.id,
          }),
        });

        if (!orderRes.ok) {
          const body = await orderRes.json().catch(() => ({}));
          throw new Error(body.error || `Order creation failed (${orderRes.status})`);
        }

        const { orderId, amount, currency, keyId } = await orderRes.json();

        // ── Step 3 + 4: Open checkout, then verify on handler callback ──────
        await new Promise((resolve, reject) => {
          const options = {
            key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount,
            currency,
            name: 'LBES',
            description: `${tierName} — Monthly Subscription`,
            order_id: orderId,
            prefill: {
              name: profile?.name || '',
              email: user.email || '',
            },
            theme: {
              color: '#06B6D4',   // LBES cyan — matches existing design
            },
            modal: {
              escape: true,
              backdropclose: false,
              ondismiss: () => reject(new Error('PAYMENT_CANCELLED')),
            },
            // handler is called by Razorpay after a successful payment
            handler: async (response) => {
              try {
                // Get fresh token just in case
                const { data: { session: currentSession } } = await supabase.auth.getSession();
                
                const verifyRes = await fetch('/api/payment/verify', {
                  method: 'POST',
                  headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${currentSession?.access_token}`
                  },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    // The server will no longer trust these, but we pass them for backward compatibility
                    userId: user.id,
                    tierName,
                    amount,
                  }),
                });

                if (!verifyRes.ok) {
                  const body = await verifyRes.json().catch(() => ({}));
                  throw new Error(body.error || `Verification failed (${verifyRes.status})`);
                }

                resolve(response);
              } catch (verifyErr) {
                reject(verifyErr);
              }
            },
          };

          const rzp = new RazorpayClass(options);

          // payment.failed fires for declines, bank errors, etc.
          rzp.on('payment.failed', (response) => {
            const desc =
              response?.error?.description ||
              response?.error?.reason ||
              'Payment failed. Please try a different payment method.';
            reject(new Error(desc));
          });

          rzp.open();
        });

        // ── Step 5: Show success modal and delay navigation ──────────────────
        updateSubscriptionLocally(tierName);
        setPaymentSuccessTier(tierName);
        
        setTimeout(() => {
          navigate('/performance');
        }, 3000);
      } catch (err) {
        if (err.message === 'PAYMENT_CANCELLED') {
          // User closed the modal — silent, no error shown
          setError(null);
        } else {
          console.error('[useRazorpayCheckout] Error:', err);
          setError(err.message || 'Something went wrong. Please try again.');
        }
      } finally {
        setIsProcessing(false);
      }
    },
    [user, profile, navigate, updateSubscriptionLocally]
  );

  return { startCheckout, isProcessing, error, paymentSuccessTier };
}
