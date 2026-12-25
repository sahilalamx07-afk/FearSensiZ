'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppProvider, useApp } from '@/lib/store';
import TopNav from './TopNav';
import Footer from './Footer';
import LangModal from './LangModal';
import GateModal from './GateModal';
import ApplyModal from './ApplyModal';
import Intro from './Intro';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <Shell>{children}</Shell>
    </AppProvider>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { ready, unlocked, langChosen, openGate, openLangModal, gateOpen, langOpen, applyOpen } = useApp();
  const [introDone, setIntroDone] = useState(false);
  const bootRef = useRef(false);
  const stateRef = useRef({ unlocked, langChosen });
  stateRef.current = { unlocked, langChosen };

  const onIntroDone = useCallback(() => setIntroDone(true), []);

  /* first visit: subscribe gate, then the language picker */
  useEffect(() => {
    if (!ready || !introDone || bootRef.current) return;
    bootRef.current = true;
    const id = setTimeout(() => {
      if (!stateRef.current.unlocked) openGate();
      else if (!stateRef.current.langChosen) openLangModal();
    }, 300);
    return () => clearTimeout(id);
  }, [ready, introDone, openGate, openLangModal]);

  /* lock the page behind an open modal */
  const anyModal = gateOpen || langOpen || applyOpen;
  useEffect(() => {
    document.body.style.overflow = anyModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModal]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-ctl focus:bg-panel focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <TopNav />
      <main id="main">{children}</main>
      <Footer />

      <LangModal />
      <GateModal />
      <ApplyModal />
      <Intro onDone={onIntroDone} />
    </>
  );
}
