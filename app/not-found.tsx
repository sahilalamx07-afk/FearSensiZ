import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1000px] flex-col justify-center px-4 pt-[112px] sm:px-6">
      <div className="kicker">404</div>
      <h1 className="mt-4 font-display text-[clamp(32px,6vw,56px)] font-semibold">
        This page fell into the black hole
      </h1>
      <p className="mt-4 max-w-lg text-muted">
        The link is broken or the page moved. Pick your phone and get your sensitivity instead.
      </p>
      <div className="mt-7 flex flex-wrap gap-2">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/finder" className="btn btn-ghost">
          Find my phone
        </Link>
      </div>
    </div>
  );
}
