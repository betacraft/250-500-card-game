import { useState } from 'react';
import { Link } from 'react-router-dom';
import { isAnalyticsEnabled, setAnalyticsChoice } from '../analytics/flag';
import { startAnalyticsSession } from '../analytics/session';

/**
 * One preference: local-only analytics. The choice is stored on this device.
 */
export function SettingsPage(): JSX.Element {
  const [on, setOn] = useState(() => isAnalyticsEnabled());

  const toggle = (): void => {
    const next = !on;
    setAnalyticsChoice(next);
    if (next) startAnalyticsSession();
    setOn(isAnalyticsEnabled());
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-4 py-6">
      <Link to="/" className="inline-flex min-h-11 items-center text-sm text-stone-600 underline">
        Home
      </Link>
      <h1 className="mt-2 text-2xl font-medium text-suit-black">Settings</h1>
      <button
        type="button"
        data-testid="analytics-toggle"
        aria-pressed={on}
        onClick={toggle}
        className="mt-6 flex min-h-11 items-center justify-between gap-3 rounded-xl border border-stone-300 bg-white px-4 py-3 text-left"
      >
        <span>
          <span className="block text-base font-medium">Local-only analytics</span>
          <span className="mt-1 block text-sm text-stone-600">
            On this phone only. No account, no cookies, and nothing is sent.
          </span>
        </span>
        <span className="shrink-0 text-base font-medium text-felt">{on ? 'On' : 'Off'}</span>
      </button>
    </main>
  );
}
