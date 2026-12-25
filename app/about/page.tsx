import Link from 'next/link';
import PageHead from '@/components/PageHead';

export const metadata = { title: 'About us' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead
        kicker="About us"
        title="Built for Free Fire players"
        desc="FearSensiZ turns your phone's real specs into a sensitivity setup you can actually play with."
      />

      <div className="panel p-6 sm:p-8">
        <div className="grid gap-4 text-[15px] leading-relaxed text-muted">
          <p>
            Every value on this site comes from your phone&apos;s screen size, refresh rate, power tier and
            RAM, kept inside the 0-200 range used by competitive players. Nothing here is random: change a
            spec and the numbers move with it.
          </p>
          <p>
            The site is free, works offline after the first load, and is not affiliated with Garena.{' '}
            <span className="g-badge ff">FF</span>Free Fire, <span className="g-badge max">MAX</span>Free
            Fire MAX and <span className="g-badge in">IN</span>Free Fire India are trademarks of their owners.
          </p>
          <p>
            <b className="text-ink">Author:</b> Crown X FF ·{' '}
            <a
              href="https://www.youtube.com/@Crownxv2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orchid hover:underline"
            >
              @Crownxv2
            </a>{' '}
            ·{' '}
            <a
              href="https://www.youtube.com/@Crownxff07"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orchid hover:underline"
            >
              @Crownxff07
            </a>
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/finder" className="btn btn-primary">
            Get my sens
          </Link>
          <Link href="/how" className="btn btn-ghost">
            How it works
          </Link>
        </div>
      </div>
    </div>
  );
}
