// Renders verbatim source blocks ({p}|{h}|{li}) as paragraphs, subheads and lists.
export default function Blocks({ blocks, className = 'stack' }) {
  const out = [];
  let list = null;
  blocks.forEach((b, i) => {
    if (b.li) {
      if (!list) { list = []; out.push({ list, key: i }); }
      list.push(b.li);
      return;
    }
    list = null;
    out.push({ b, key: i });
  });
  return (
    <div className={className}>
      {out.map(({ b, list: l, key }) =>
        l ? (
          <ul key={key} className="dot-list">{l.map((t, j) => <li key={j}>{t}</li>)}</ul>
        ) : b.h ? (
          <h4 key={key}>{b.h}</h4>
        ) : (
          <p key={key} style={{ whiteSpace: 'pre-line' }}>{b.p}</p>
        )
      )}
    </div>
  );
}
