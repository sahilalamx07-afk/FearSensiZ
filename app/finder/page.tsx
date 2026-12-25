'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import { BRANDS, PHONES } from '@/lib/phones';
import { matchList, titleCase } from '@/lib/engine';
import PageHead from '@/components/PageHead';

const PAGE_SIZE = 48;

export default function FinderPage() {
  const { t, phone, selectExact, selectByName } = useApp();
  const router = useRouter();

  const [q, setQ] = useState('');
  const [brand, setBrand] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [showSuggest, setShowSuggest] = useState(false);
  const [hl, setHl] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const query = q.trim();

  const list = useMemo(() => {
    if (query) return matchList(query);
    return brand === 'all' ? PHONES : PHONES.filter((p) => p.brand === brand);
  }, [query, brand]);

  const suggestions = useMemo(() => matchList(query).slice(0, 8), [query]);
  const exactExists = suggestions.some((p) => p.name.toLowerCase() === query.toLowerCase());

  const choose = (name: string) => {
    selectExact(PHONES.find((p) => p.name === name)!);
    setShowSuggest(false);
    inputRef.current?.blur();
    router.push('/sens');
  };

  const createFromName = (raw: string) => {
    selectByName(raw);
    setShowSuggest(false);
    inputRef.current?.blur();
    router.push('/sens');
  };

  const submit = () => {
    if (!query) return;
    if (hl >= 0 && suggestions[hl]) {
      choose(suggestions[hl].name);
      return;
    }
    const exact = PHONES.find((p) => p.name.toLowerCase() === query.toLowerCase());
    if (exact) {
      choose(exact.name);
      return;
    }
    const m = matchList(query);
    if (m.length) {
      choose(m[0].name);
      return;
    }
    createFromName(query);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const count = suggestions.length + (exactExists ? 0 : 1);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!count) return;
      setShowSuggest(true);
      setHl((i) => (i + 1) % count);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!count) return;
      setShowSuggest(true);
      setHl((i) => (i - 1 + count) % count);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    } else if (e.key === 'Escape') {
      setShowSuggest(false);
    }
  };

  const selectedName = phone && phone.src === 'exact' ? phone.name : null;

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-[112px] sm:px-6">
      <PageHead kicker={t('nav.find')} title={t('find.head')} desc={t('find.desc')} />

      <div className="relative z-20 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <label htmlFor="searchInput" className="sr-only">
            {t('find.head')}
          </label>
          <input
            ref={inputRef}
            id="searchInput"
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setHl(-1);
              setShowSuggest(true);
            }}
            onFocus={() => query && setShowSuggest(true)}
            onBlur={() => setTimeout(() => setShowSuggest(false), 120)}
            onKeyDown={onKeyDown}
            placeholder={t('find.placeholder')}
            autoComplete="off"
            aria-expanded={showSuggest}
            aria-controls="suggest"
            className="h-12 w-full rounded-ctl border border-[rgba(180,160,255,.18)] bg-panel px-4 text-[15px] text-ink placeholder:text-dim focus:border-[rgba(229,139,255,.55)] focus:outline-none"
          />

          {showSuggest && query && (
            <div
              id="suggest"
              role="listbox"
              className="thin-scroll absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[340px] overflow-auto rounded-panel border border-[rgba(180,160,255,.22)] bg-panel p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]"
            >
              {suggestions.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="option"
                  aria-selected={hl === i}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(p.name)}
                  className={`flex w-full items-center justify-between gap-3 rounded-ctl px-3 py-2 text-left ${
                    hl === i ? 'bg-[rgba(124,77,255,.28)]' : 'hover:bg-[rgba(180,160,255,.07)]'
                  }`}
                >
                  <span className="min-w-0">
                    <b className="block truncate text-[14px] font-medium">{p.name}</b>
                    <small className="text-[11px] text-dim">
                      {p.brand} · {p.screen}&quot; · {p.refresh}Hz
                    </small>
                  </span>
                </button>
              ))}

              {!exactExists && (
                <button
                  type="button"
                  role="option"
                  aria-selected={hl === suggestions.length}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => createFromName(query)}
                  className={`mt-1 flex w-full flex-col rounded-ctl px-3 py-2 text-left ${
                    hl === suggestions.length ? 'bg-[rgba(124,77,255,.28)]' : 'hover:bg-[rgba(180,160,255,.07)]'
                  }`}
                >
                  <b className="text-[14px] font-medium text-orchid">
                    Build a sens for “{titleCase(query)}”
                  </b>
                  <small className="text-[11px] text-dim">specs are estimated from the name</small>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Brand filter">
        {BRANDS.map((b) => (
          <button
            key={b}
            type="button"
            aria-pressed={brand === b}
            onClick={() => {
              setBrand(b);
              setQ('');
              setLimit(PAGE_SIZE);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              brand === b
                ? 'border-[rgba(229,139,255,.6)] bg-[rgba(124,77,255,.28)] text-ink'
                : 'border-[rgba(180,160,255,.14)] text-muted hover:text-ink'
            }`}
          >
            {b === 'all' ? 'All' : b}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, limit).map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={selectedName === p.name}
            onClick={() => choose(p.name)}
            className={`flex items-center justify-between gap-3 rounded-ctl border px-4 py-3 text-left transition-colors ${
              selectedName === p.name
                ? 'border-[rgba(229,139,255,.55)] bg-[rgba(124,77,255,.22)]'
                : 'border-[rgba(180,160,255,.12)] bg-[rgba(17,13,34,.55)] hover:border-[rgba(180,160,255,.38)]'
            }`}
          >
            <span className="min-w-0">
              <b className="block truncate text-[14px] font-medium">{p.name}</b>
              <small className="text-[11px] text-dim">
                {p.screen}&quot; · {p.refresh}Hz · T{p.tier}
              </small>
            </span>
            <span className="text-[11px] text-orchid">→</span>
          </button>
        ))}
      </div>

      {list.length > limit && (
        <div className="mt-6 text-center">
          <button type="button" className="btn" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
            Show more ({list.length - limit} left)
          </button>
        </div>
      )}

      {!list.length && (
        <p className="mt-6 text-sm text-muted">
          “<b className="text-ink">{query}</b>” — {t('find.empty')}
        </p>
      )}
    </div>
  );
}
