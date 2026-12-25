import PageHead from '@/components/PageHead';

export const metadata = { title: 'Privacy policy' };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead
        kicker="Privacy policy"
        title="Your data stays on your phone"
        desc="No accounts, no tracking scripts, no server of ours."
      />

      <div className="panel p-6 sm:p-8">
        <div className="grid gap-4 text-[15px] leading-relaxed text-muted">
          <p>
            This site stores three things in your browser only: the language you pick, the last phone you
            selected, and whether you unlocked the downloads. They never leave your device.
          </p>
          <p>
            We do not collect names, emails, phone numbers or location. There are no analytics, advertising
            or third-party cookies.
          </p>
          <p>
            Buttons that open YouTube, the Play Store or the game take you to those services, and their own
            privacy policies apply there.
          </p>
          <p>Clearing your browser data removes everything this site saved.</p>
        </div>
      </div>
    </div>
  );
}
