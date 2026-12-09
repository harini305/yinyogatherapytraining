'use client';
import { useEffect, useRef } from 'react';

// ARIA tablist with arrow-key navigation and a sliding indicator (transform only).
export default function Tabs({ id, tabs, active, onChange, className = '', label }) {
  const listRef = useRef(null);
  const indRef = useRef(null);
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.querySelector('[aria-selected="true"]');
    if (!btn || !indRef.current) return;
    indRef.current.style.transform = `translateX(${btn.offsetLeft}px) scaleX(${btn.offsetWidth / 100})`;
    if (list.scrollWidth > list.clientWidth + 2) list.scrollTo({ left: Math.max(0, btn.offsetLeft - 16), behavior: 'smooth' });
  }, [active]);
  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.key === active);
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    onChange(tabs[n].key);
    listRef.current.querySelectorAll('[role="tab"]')[n]?.focus();
  };
  return (
    <div className={`tabs ${className}`} role="tablist" aria-label={label} ref={listRef} onKeyDown={onKey}>
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          id={`${id}-tab-${t.key}`}
          aria-selected={t.key === active}
          aria-controls={`${id}-panel-${t.key}`}
          tabIndex={t.key === active ? 0 : -1}
          onClick={() => onChange(t.key)}
        >
          {t.label}
        </button>
      ))}
      <span className="tabs-ind" ref={indRef} aria-hidden="true" />
    </div>
  );
}
