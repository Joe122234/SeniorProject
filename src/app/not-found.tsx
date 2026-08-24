import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-[family-name:var(--font-display)] text-6xl font-bold text-ink">
        404
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="bg-ink px-5 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-ink/90"
        >
          Go Home
        </Link>
        <Link
          href="/explore"
          className="border border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bg"
        >
          Explore ASEAN
        </Link>
      </div>
    </div>
  );
}
