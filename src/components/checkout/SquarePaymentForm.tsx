"use client";

import React, { useEffect, useRef, useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { LockIcon, AlertTriangleIcon, FlaskIcon } from "@/components/ui/Icons";
import type { SquarePublicConfig } from "@/types";

declare global {
  interface Window {
    Square?: {
      payments: (
        applicationId: string,
        locationId: string
      ) => {
        card: (options?: { style?: Record<string, unknown> }) => Promise<{
          attach: (selectorOrElement: string | HTMLElement) => Promise<void>;
          tokenize: () => Promise<{
            status: "OK" | "Error";
            token?: string;
            errors?: Array<{ message: string }>;
          }>;
          destroy: () => Promise<boolean>;
        }>;
        paymentRequest: (options: {
          countryCode: string;
          currencyCode: string;
          total: { amount: string; label: string };
        }) => unknown;
        applePay: (paymentRequest: unknown) => Promise<{
          attach: (selector: string) => Promise<void>;
          tokenize: () => Promise<{
            status: "OK" | "Error";
            token?: string;
            errors?: Array<{ message: string }>;
          }>;
          destroy: () => Promise<boolean>;
        }>;
        googlePay: (paymentRequest: unknown) => Promise<{
          attach: (selector: string) => Promise<void>;
          tokenize: () => Promise<{
            status: "OK" | "Error";
            token?: string;
            errors?: Array<{ message: string }>;
          }>;
          destroy: () => Promise<boolean>;
        }>;
      };
    };
  }
}

interface SquarePaymentFormProps {
  totalAmount: number; // in cents
  isSubmitting: boolean;
  onPayWithToken: (sourceId: string) => Promise<void>;
  validateCustomerDetails: () => boolean;
}

export function SquarePaymentForm({
  totalAmount,
  isSubmitting,
  onPayWithToken,
  validateCustomerDetails,
}: SquarePaymentFormProps) {
  const [config, setConfig] = useState<SquarePublicConfig | null>(null);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [cardAttached, setCardAttached] = useState(false);
  const [walletAvailable, setWalletAvailable] = useState<"googlePay" | "applePay" | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isTokenizing, setIsTokenizing] = useState(false);

  const cardInstanceRef = useRef<{
    attach: (selectorOrElement: string | HTMLElement) => Promise<void>;
    tokenize: () => Promise<{
      status: "OK" | "Error";
      token?: string;
      errors?: Array<{ message: string }>;
    }>;
    destroy: () => Promise<boolean>;
  } | null>(null);

  const googlePayRef = useRef<{
    attach: (selector: string) => Promise<void>;
    tokenize: () => Promise<{
      status: "OK" | "Error";
      token?: string;
      errors?: Array<{ message: string }>;
    }>;
    destroy: () => Promise<boolean>;
  } | null>(null);

  // 1. Fetch public Square configuration
  useEffect(() => {
    let mounted = true;

    async function loadConfig() {
      try {
        const res = await fetch("/api/checkout/config");
        if (!res.ok) throw new Error("Failed to load Square configuration");
        const data = (await res.json()) as SquarePublicConfig;
        if (mounted) {
          setConfig(data);
        }
      } catch (err) {
        console.warn("[SquarePaymentForm] Could not fetch public config:", err);
        if (mounted) {
          setConfig({ configured: false });
        }
      }
    }

    loadConfig();
    return () => {
      mounted = false;
    };
  }, []);

  // 2. Load Square Web Payments SDK Script
  useEffect(() => {
    if (!config || !config.configured || !config.applicationId || !config.locationId) {
      return;
    }

    const scriptSrc =
      config.environment === "production"
        ? "https://web.squarecdn.com/v1/square.js"
        : "https://sandbox.web.squarecdn.com/v1/square.js";

    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
    if (existingScript && window.Square) {
      setSdkLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;
    script.onload = () => setSdkLoaded(true);
    script.onerror = () => {
      console.error("[SquarePaymentForm] Failed to load Square Web Payments SDK script.");
      setFormError("Could not load secure card payment field. You can proceed using Square Hosted Checkout.");
    };

    document.head.appendChild(script);

    return () => {
      // Keep script in head for performance across renders
    };
  }, [config]);

  // 3. Initialize Card & Digital Wallets
  useEffect(() => {
    if (!sdkLoaded || !config?.applicationId || !config?.locationId || !window.Square) {
      return;
    }

    let isMounted = true;

    async function initializePayments() {
      try {
        if (!window.Square) return;

        const payments = window.Square.payments(
          config!.applicationId!,
          config!.locationId!
        );

        // Custom style matching Finesse Touch Catering aesthetic
        const customStyles = {
          ".input-container": {
            borderColor: "#E7E5E4",
            borderRadius: "8px",
          },
          ".input-container.is-focus": {
            borderColor: "#CC4E00",
          },
          ".input-container.is-error": {
            borderColor: "#DC2626",
          },
          input: {
            color: "#1C1917",
            fontFamily: "inherit",
            fontSize: "15px",
            backgroundColor: "#FFFFFF",
          },
          "input::placeholder": {
            color: "#A8A29E",
          },
        };

        const card = await payments.card({ style: customStyles });
        if (!isMounted) return;

        cardInstanceRef.current = card;
        await card.attach("#square-card-container");
        if (isMounted) {
          setCardAttached(true);
        }

        // Initialize Google Pay if supported
        try {
          const req = payments.paymentRequest({
            countryCode: "US",
            currencyCode: "USD",
            total: {
              amount: (totalAmount / 100).toFixed(2),
              label: "Finesse Touch Catering",
            },
          });

          const gpay = await payments.googlePay(req);
          await gpay.attach("#square-google-pay-container");
          if (isMounted) {
            googlePayRef.current = gpay;
            setWalletAvailable("googlePay");
          }
        } catch {
          // Google Pay not supported on this browser/environment
        }
      } catch (err: unknown) {
        console.error("[SquarePaymentForm] Error initializing Square card payment:", err);
        if (isMounted) {
          setFormError("Unable to load card payment fields. You may use Square Hosted Checkout.");
        }
      }
    }

    initializePayments();

    return () => {
      isMounted = false;
      if (cardInstanceRef.current) {
        cardInstanceRef.current.destroy().catch(() => {});
        cardInstanceRef.current = null;
      }
      if (googlePayRef.current) {
        googlePayRef.current.destroy().catch(() => {});
        googlePayRef.current = null;
      }
    };
  }, [sdkLoaded, config, totalAmount]);

  // Handle Card Payment Submission
  const handleCardPay = async () => {
    if (isBusy) return; // Prevent repeated clicks and multiple simultaneous submissions
    setFormError(null);

    // Validate customer contact fields first
    const isValid = validateCustomerDetails();
    if (!isValid) {
      setFormError("Please complete your contact and pickup details above.");
      return;
    }

    if (!cardInstanceRef.current) {
      setFormError("Card payment field is not initialized. Please refresh the page and try again.");
      return;
    }

    setIsTokenizing(true);
    try {
      const result = await cardInstanceRef.current.tokenize();

      if (result.status === "OK" && result.token) {
        await onPayWithToken(result.token);
      } else {
        const errorMsg =
          result.errors && result.errors.length > 0
            ? result.errors.map((e) => e.message).join(" ")
            : "Please review your card details and try again.";
        setFormError(errorMsg);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected tokenization error occurred.";
      setFormError(msg);
    } finally {
      setIsTokenizing(false);
    }
  };

  const isBusy = isSubmitting || isTokenizing;
  const isUnconfigured = config !== null && !config.configured;

  return (
    <div className="bg-surface rounded-xl border border-border p-6 shadow-subtle space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-stone-900">
            Payment Details
          </h2>
          <p className="text-xs text-stone-500">
            256-bit SSL encrypted &bull; Powered by Square
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
          <LockIcon className="w-3.5 h-3.5" />
          <span>Secure Checkout</span>
        </div>
      </div>

      {formError && (
        <div role="alert" className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 leading-relaxed">
          {formError}
        </div>
      )}

      {isUnconfigured ? (
        <div
          role="status"
          className="p-5 bg-amber-50/90 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900 space-y-3"
        >
          <p className="font-bold text-amber-950 flex items-center gap-2">
            <AlertTriangleIcon className="w-4 h-4 text-amber-700" />
            <span>Online Payment Currently Unavailable</span>
          </p>
          <p className="leading-relaxed text-amber-800">
            Square online payment processing is not yet active for live transactions. Your shopping cart has been preserved. Please call our Dallas storefront directly to complete your pickup order.
          </p>
          <div className="pt-1">
            <a
              href="tel:+14697337701"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover transition-colors shadow-xs"
            >
              Call Storefront: (469) 733-7701
            </a>
          </div>
        </div>
      ) : (
        <>
          {/* Digital Wallets (if available) */}
          <div
            id="square-google-pay-container"
            className={walletAvailable === "googlePay" ? "w-full mb-3" : "hidden"}
          />
          <div id="square-apple-pay-container" className="hidden" />

          {walletAvailable && (
            <div className="relative flex items-center justify-center my-3">
              <div className="border-t border-border-subtle w-full" />
              <span className="bg-surface px-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                or pay with card
              </span>
              <div className="border-t border-border-subtle w-full" />
            </div>
          )}

          {/* Square Sandbox Testing Helper */}
          {config?.environment === "sandbox" && (
            <div className="p-3.5 bg-amber-50/90 border border-amber-200/90 rounded-xl text-xs text-amber-900 space-y-1">
              <p className="font-bold text-amber-950 flex items-center gap-1.5">
                <FlaskIcon className="w-4 h-4 text-amber-800" />
                <span>Square Sandbox Mode</span>
              </p>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Real payment cards are rejected in sandbox. Use Square&apos;s test card number:
              </p>
              <p className="font-mono text-xs bg-white/80 border border-amber-200 px-2 py-1 rounded inline-block font-semibold text-stone-900 select-all">
                4111 1111 1111 1111
              </p>
              <span className="text-[11px] text-amber-700 ml-2">Exp: any future MM/YY &bull; CVV: any 3 digits &bull; Zip: 75247</span>
            </div>
          )}

          {/* Square Hosted Card Container */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Credit or Debit Card
            </label>

            <div className="min-h-[90px] relative">
              <div
                id="square-card-container"
                className={`w-full transition-opacity duration-200 ${
                  cardAttached ? "opacity-100" : "opacity-0"
                }`}
              />

              {!cardAttached && (
                <div className="absolute inset-0 flex items-center justify-center bg-stone-50/80 rounded-lg border border-dashed border-stone-200">
                  <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                    <span className="animate-spin text-brand-orange">⏳</span>
                    <span>Loading secure card field...</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pay Button */}
          <div className="pt-2 space-y-3">
            <Button
              type="button"
              onClick={handleCardPay}
              fullWidth
              size="lg"
              variant="primary"
              isLoading={isBusy}
              disabled={!cardAttached || isBusy}
              className="shadow-warm text-base font-medium"
            >
              {isBusy
                ? "Processing Payment..."
                : `Pay Now • ${formatCurrency(totalAmount)}`}
            </Button>
          </div>
        </>
      )}

      <p className="text-[11px] text-center text-stone-400 leading-relaxed pt-1">
        Your card details are tokenized securely through Square and are never stored on our servers.
      </p>
    </div>
  );
}
