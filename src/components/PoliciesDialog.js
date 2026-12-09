'use client';
import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import Blocks from './Blocks';
import Tabs from './Tabs';
import { POLICIES } from '@/data';

export default function PoliciesDialog() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('privacy');
  useEffect(() => {
    const onOpen = (e) => { setActive(e.detail || 'privacy'); setOpen(true); };
    window.addEventListener('policy:open', onOpen);
    const q = new URLSearchParams(window.location.search).get('policy');
    if (q && POLICIES.some((p) => p.key === q)) { setActive(q); setOpen(true); }
    return () => window.removeEventListener('policy:open', onOpen);
  }, []);
  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Policies" className="dlg-wide">
      <h2 className="dlg-title">Policies</h2>
      <Tabs
        id="policy"
        tabs={POLICIES.map((p) => ({ key: p.key, label: p.label }))}
        active={active}
        onChange={setActive}
        className="tabs-small"
      />
      {POLICIES.filter((p) => p.key === active).map((p) => (
        <div key={p.key} id={`policy-panel-${p.key}`} role="tabpanel" aria-labelledby={`policy-tab-${p.key}`} className="policy-text">
          <Blocks blocks={p.blocks} />
        </div>
      ))}
    </Dialog>
  );
}
