'use client';

import { useApp } from '@/lib/store';
import { LANG_CODES, LANG_NAMES } from '@/lib/i18n';
import PageHead from '@/components/PageHead';

export default function SettingsPage() {
  const { t, lang, setLang } = useApp();

  return (
    <div className="mx-auto max-w-[1000px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.settings')} title={t('lang.title')} desc={t('lang.p')} />

      <div className="grid gap-4">
        <section className="panel p-5 sm:p-6">
          <div className="text-[15px] font-semibold">{t('ui.language')}</div>
          <div className="mt-1 text-[13px] text-muted">{t('lang.p')}</div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {LANG_CODES.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`rounded-ctl border px-3 py-2.5 text-[14px] transition-colors ${
                  lang === code
                    ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.28)] text-ink'
                    : 'border-[rgba(180,160,255,.14)] bg-[rgba(180,160,255,.04)] text-muted hover:text-ink'
                }`}
              >
                {LANG_NAMES[code]}
              </button>
            ))}
          </div>
        </section>

        <section className="panel p-5 sm:p-6">
          <div className="text-[15px] font-semibold">{t('nav.sub')}</div>
          <div className="mt-1 text-[13px] text-muted">{t('gate.p')}</div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              className="btn"
              href="https://www.youtube.com/@Crownxv2"
              target="_blank"
              rel="noopener noreferrer"
            >
              @Crownxv2
            </a>
            <a
              className="btn"
              href="https://www.youtube.com/@Crownxff07"
              target="_blank"
              rel="noopener noreferrer"
            >
              @Crownxff07
            </a>
          </div>
        </section>

        <section className="panel p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[15px] font-semibold">{t('settings.about')}</div>
              <div className="mt-1 text-[13px] text-muted">FearSensiZ · FF India + FF MAX · engine v3</div>
            </div>
            <span className="badge">{t('badge.3')}</span>
          </div>
        </section>
      </div>
    </div>
  );
}
