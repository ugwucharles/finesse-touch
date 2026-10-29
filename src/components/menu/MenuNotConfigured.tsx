/**
 * MenuNotConfigured — shown in development when Square credentials are absent.
 */
import React from "react";
import { Alert } from "@/components/ui/Alert";

export function MenuNotConfigured() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Alert variant="warning">
        <strong>Square integration not configured.</strong>{" "}
        Add <code>SQUARE_APPLICATION_ID</code>, <code>SQUARE_ACCESS_TOKEN</code>, and{" "}
        <code>SQUARE_LOCATION_ID</code> to your <code>.env.local</code> file to display
        live menu items from your Square account.
      </Alert>

      <div className="rounded-xl border border-border bg-surface/60 p-6 text-sm text-stone-600 space-y-3">
        <p className="font-semibold text-stone-800">Setup Instructions:</p>
        <ol className="list-decimal pl-5 space-y-1.5 text-stone-600">
          <li>
            Log in to your{" "}
            <a
              href="https://developer.squareup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange underline underline-offset-2"
            >
              Square Developer Dashboard
            </a>
          </li>
          <li>
            Open your application → <strong>Credentials</strong> → copy your{" "}
            <strong>Production Access Token</strong>
          </li>
          <li>
            Copy your <strong>Location ID</strong> from{" "}
            <strong>Locations</strong> in your Square seller dashboard
          </li>
          <li>
            Create a <code>.env.local</code> file at the project root (see{" "}
            <code>.env.example</code>)
          </li>
          <li>
            Set <code>SQUARE_ENVIRONMENT=production</code> for your live menu
          </li>
          <li>Restart the development server</li>
        </ol>
      </div>
    </div>
  );
}
