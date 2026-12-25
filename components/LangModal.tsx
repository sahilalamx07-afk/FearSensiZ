'use client';

import { useApp } from '@/lib/store';
import { LANG_CODES, LANG_NAMES } from '@/lib/i18n';
import Modal from './Modal';

export default function LangModal() {
  const { langOpen, closeLangModal, lang, setLang, t, unlocked, openGate } = useApp();

  return (
    <Modal open={langOpen} onClose={closeLangModal} labelledBy="langTitle">
      <h3 id="langTitle" className="font-display text-xl">
        {t('lang.title')}
      </h3>
      <p className="mt-2 text-sm text-muted">{t('lang.p')}</p>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {LANG_CODES.map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
            className={`rounded-ctl border px-3 py-2.5 text-sm transition-colors ${
              lang === code
                ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.28)] text-ink'
                : 'border-[rgba(180,160,255,.14)] bg-[rgba(180,160,255,.04)] text-muted hover:text-ink'
            }`}
          >
            {LANG_NAMES[code]}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-primary mt-5 w-full"
        onClick={() => {
          closeLangModal();
          if (!unlocked) setTimeout(openGate, 350);
        }}
      >
        {t('lang.btn')}
      </button>
    </Modal>
  );
}
