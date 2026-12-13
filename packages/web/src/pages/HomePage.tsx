import { Link } from 'react-router-dom';

/**
 * Landing page. Two big mode buttons: Scorekeeper (live) and Online (Phase 2).
 */
export function HomePage(): JSX.Element {
  return (
    <main className="flex min-h-screen flex-col px-6 py-8">
      <header className="mb-12 mt-8">
        <h1 className="text-3xl font-medium text-suit-black">250 &amp; 500</h1>
        <p className="mt-2 text-sm text-stone-600">
          Play a hand against bots, or keep score at the table.
        </p>
      </header>

      <section className="flex flex-1 flex-col gap-4">
        <Link
          to="/scorekeeper/setup"
          className="block rounded-xl bg-felt p-6 text-white shadow-sm active:scale-95 active:bg-felt-dark transition-transform"
        >
          <div className="text-lg font-medium">Score in-person game</div>
          <div className="mt-1 text-sm opacity-90">
            Track bids, partners, and points while friends play with physical cards.
          </div>
        </Link>

        <Link
          to="/play"
          className="block rounded-xl border-2 border-felt bg-white p-6 text-stone-900 active:scale-95 transition-transform"
        >
          <div className="text-lg font-medium">Play vs bots</div>
          <div className="mt-1 text-sm text-stone-600">
            Free to play. You against 5 or 7 bots. No coins or stakes.
          </div>
        </Link>

        <Link
          to="/online"
          className="block rounded-xl border-2 border-stone-200 bg-white p-6 text-stone-900 active:scale-95 transition-transform"
        >
          <div className="text-lg font-medium">Play online</div>
          <div className="mt-1 text-sm text-stone-600">
            Multiplayer with friends from any phone.
          </div>
        </Link>
      </section>

      <Link to="/settings" className="mx-auto mt-6 inline-flex min-h-11 items-center justify-center text-sm text-stone-700 underline">
        Settings
      </Link>

      <footer className="mt-8 text-center text-xs text-stone-500">
        v0.1.0 · Free to play · Works offline
      </footer>
    </main>
  );
}
