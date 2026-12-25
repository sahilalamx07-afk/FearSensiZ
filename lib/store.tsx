'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  buildSens,
  selectionFromName,
  selectionFromPhone,
  type DpiMode,
  type PhoneSelection,
  type Sens,
} from './engine';
import { DEFAULT_PHONE_NAME, PHONES, type Phone } from './phones';
import { LANG_CODES, tr } from './i18n';

const STORE_KEY = 'fearsensiz_unlocked_v1';
const LAST_KEY = 'fearsensiz_last_phone_v1';
const LANG_KEY = 'fearsensiz_lang_v1';

export interface AppContextValue {
  ready: boolean;
  lang: string;
  langChosen: boolean;
  setLang: (code: string) => void;
  t: (key: string) => string;

  phone: PhoneSelection | null;
  sens: Sens | null;
  dpiMode: DpiMode;
  setDpiMode: (m: DpiMode) => void;
  selectExact: (p: Phone) => void;
  selectByName: (raw: string) => void;
  patchPhone: (patch: Partial<PhoneSelection>) => void;

  unlocked: boolean;
  unlock: () => void;

  fpsHz: number;
  setFpsHz: (n: number) => void;
  fpsGfx: string;
  setFpsGfx: (g: string) => void;
  checks: boolean[];
  setCheck: (i: number, v: boolean) => void;

  gateOpen: boolean;
  openGate: () => void;
  closeGate: () => void;
  langOpen: boolean;
  openLangModal: () => void;
  closeLangModal: () => void;
  applyOpen: boolean;
  openApply: () => void;
  closeApply: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState('en');
  const [langChosen, setLangChosen] = useState(false);
  const [phone, setPhone] = useState<PhoneSelection | null>(null);
  const [dpiMode, setDpiMode] = useState<DpiMode>('with');
  const [unlocked, setUnlocked] = useState(false);
  const [fpsHz, setFpsHz] = useState(120);
  const [fpsGfx, setFpsGfx] = useState('Smooth');
  const [checks, setChecks] = useState<boolean[]>(() => Array(6).fill(false));
  const [gateOpen, setGateOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const booted = useRef(false);

  /* ---------- hydrate from localStorage once ---------- */
  useEffect(() => {
    if (booted.current) return;
    booted.current = true;

    let storedLang: string | null = null;
    try {
      storedLang = localStorage.getItem(LANG_KEY);
      if (storedLang && LANG_CODES.includes(storedLang)) {
        setLangState(storedLang);
        setLangChosen(true);
      }
      setUnlocked(localStorage.getItem(STORE_KEY) === '1');
    } catch {
      /* private mode — stay with defaults */
    }

    /* restore last phone, else default */
    let restored = false;
    try {
      const last = JSON.parse(localStorage.getItem(LAST_KEY) || 'null') as { name?: string } | null;
      if (last && last.name) {
        const exact = PHONES.find((p) => p.name === last.name);
        if (exact) {
          setPhone(selectionFromPhone(exact));
          restored = true;
        } else {
          const sel = selectionFromName(last.name);
          if (sel) {
            setPhone(sel);
            restored = true;
          }
        }
      }
    } catch {
      restored = false;
    }

    if (!restored) {
      const def = PHONES.find((p) => p.name === DEFAULT_PHONE_NAME) || PHONES[0];
      setPhone(selectionFromPhone(def));
    }

    setReady(true);
  }, []);

  const persistLast = useCallback((sel: PhoneSelection) => {
    try {
      localStorage.setItem(LAST_KEY, JSON.stringify({ name: sel.name, src: sel.src }));
    } catch {
      /* ignore */
    }
  }, []);

  const selectExact = useCallback(
    (p: Phone) => {
      const sel = selectionFromPhone(p);
      setPhone(sel);
      persistLast(sel);
    },
    [persistLast],
  );

  const selectByName = useCallback(
    (raw: string) => {
      const sel = selectionFromName(raw);
      if (!sel) return;
      setPhone(sel);
      persistLast(sel);
    },
    [persistLast],
  );

  const patchPhone = useCallback(
    (patch: Partial<PhoneSelection>) => {
      setPhone((prev) => (prev ? { ...prev, ...patch, src: 'custom' } : prev));
    },
    [],
  );

  const setLang = useCallback((code: string) => {
    if (!LANG_CODES.includes(code)) code = 'en';
    setLangState(code);
    setLangChosen(true);
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  const unlock = useCallback(() => {
    setUnlocked(true);
    try {
      localStorage.setItem(STORE_KEY, '1');
    } catch {
      /* ignore */
    }
  }, []);

  const setCheck = useCallback((i: number, v: boolean) => {
    setChecks((prev) => prev.map((c, idx) => (idx === i ? v : c)));
  }, []);

  const openGate = useCallback(() => setGateOpen(true), []);
  const closeGate = useCallback(() => setGateOpen(false), []);
  const openLangModal = useCallback(() => setLangOpen(true), []);
  const closeLangModal = useCallback(() => setLangOpen(false), []);
  const openApply = useCallback(() => setApplyOpen(true), []);
  const closeApply = useCallback(() => setApplyOpen(false), []);

  /* html lang / dir follows the chosen language */
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const sens = useMemo(() => (phone ? buildSens(phone, dpiMode) : null), [phone, dpiMode]);

  const t = useCallback((key: string) => tr(lang, key), [lang]);

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      lang,
      langChosen,
      setLang,
      t,
      phone,
      sens,
      dpiMode,
      setDpiMode,
      selectExact,
      selectByName,
      patchPhone,
      unlocked,
      unlock,
      fpsHz,
      setFpsHz,
      fpsGfx,
      setFpsGfx,
      checks,
      setCheck,
      gateOpen,
      openGate,
      closeGate,
      langOpen,
      openLangModal,
      closeLangModal,
      applyOpen,
      openApply,
      closeApply,
    }),
    [ready, lang, langChosen, setLang, t, phone, sens, dpiMode, setDpiMode, selectExact, selectByName, patchPhone, unlocked, unlock, fpsHz, fpsGfx, checks, setCheck, gateOpen, openGate, closeGate, langOpen, openLangModal, closeLangModal, applyOpen, openApply, closeApply],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
