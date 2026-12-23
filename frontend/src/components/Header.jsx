export default function Header({ pendingCount }) {
  return (
    <header className="bg-pine text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6 sm:px-6">
        <h1 className="text-xl font-bold tracking-tight sm:text-3xl">Student Task Tracker</h1>
        <p className="flex shrink-0 items-center gap-3" aria-live="polite">
          <span className="text-4xl font-bold text-sun tabular-nums sm:text-5xl">
            {pendingCount ?? "–"}
          </span>
          <span className="text-sm leading-tight">
            Total pending
            <br />
            tasks
          </span>
        </p>
      </div>
    </header>
  );
}
