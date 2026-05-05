/* global React */
// Shared chrome + primitives for the Bryant Capital Advisors OM template.

const { useEffect, useState } = React;

// --- Page chrome ---------------------------------------------------

function PageHeader({ chapter, dealName }) {
  return (
    <div className="page-header">
      <img className="mark" src={window.__resources.logoSvg} alt="Bryant Capital Advisors" style={{ height: 22, display: 'block' }} />
      <div className="chapter">{chapter}</div>
    </div>
  );
}

function PageFooter({ address, pageno, total = 14 }) {
  return (
    <div className="page-footer">
      <div>
        {address}
        <span className="pipe">|</span>
        Offering Memorandum
      </div>
      <div className="pageno">Page {String(pageno).padStart(2, '0')} / {String(total).padStart(2, '0')}</div>
    </div>
  );
}

function Page({ children, label, dataValidate, style }) {
  return (
    <section className="page" data-screen-label={label} data-om-validate={dataValidate} style={style}>
      {children}
    </section>
  );
}

// Standard "interior" page wrapper — header + footer + content
function StandardPage({ chapter, address, pageno, total, label, children }) {
  return (
    <Page label={label}>
      <div className="page-frame">
        <div style={{ flex: 1, paddingTop: 8, display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </div>
      <PageFooter address={address} pageno={pageno} total={total} />
    </Page>
  );
}

// --- Section title (vertical-gold-rule + eyebrow + lockup) --------
function SectionTitle({ eyebrow, regular, stress, after, sub }) {
  return (
    <div style={{ display: 'flex', gap: 18, marginBottom: 22 }}>
      <div className="gold-rule-v" />
      <div style={{ flex: 1 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>{eyebrow}</div>
        <h1 className="lockup" style={{ fontSize: 38, margin: 0 }}>
          {regular} <strong>{stress}</strong>{after ? <span> {after}</span> : null}
        </h1>
        {sub && <div className="lead" style={{ marginTop: 12, maxWidth: 520 }}>{sub}</div>}
      </div>
    </div>
  );
}

// --- Stat tile (cream card, flat, optional gold hairline) ---------
function StatTile({ label, value, sub, dark = false }) {
  return (
    <div style={{
      background: dark ? 'var(--bca-charcoal)' : 'var(--bca-cream)',
      color: dark ? '#fff' : 'inherit',
      borderRadius: 4,
      padding: '18px 16px 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 92,
    }}>
      <div className="data-label" style={{ color: dark ? 'rgba(255,255,255,0.7)' : 'var(--bca-charcoal)' }}>{label}</div>
      <div style={{ marginTop: 6 }}>
        <div className="data-big" style={{ fontSize: 28, color: dark ? '#fff' : 'var(--bca-forest)' }}>{value}</div>
        {sub && <div style={{ fontSize: 9.5, color: dark ? 'rgba(255,255,255,0.65)' : 'var(--text-gray)', marginTop: 4, lineHeight: 1.4 }}>{sub}</div>}
      </div>
    </div>
  );
}

// Gold-bg call-out tile — used sparingly (per brand: when gold fills, copy goes white)
function GoldTile({ label, value, sub }) {
  return (
    <div style={{
      background: 'var(--bca-gold)',
      color: '#fff',
      borderRadius: 4,
      padding: '18px 16px 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 92,
    }}>
      <div className="data-label" style={{ color: 'rgba(255,255,255,0.85)' }}>{label}</div>
      <div style={{ marginTop: 6 }}>
        <div className="data-big" style={{ fontSize: 30, color: '#fff' }}>{value}</div>
        {sub && <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.85)', marginTop: 4, lineHeight: 1.4 }}>{sub}</div>}
      </div>
    </div>
  );
}

// --- Number + label column (used in financial tables) -------------
function NumColumn({ label, value, accent }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 22, color: accent ? 'var(--bca-gold)' : 'var(--bca-forest)', lineHeight: 1 }}>{value}</div>
      <div className="data-label" style={{ marginTop: 4 }}>{label}</div>
    </div>
  );
}

// Export to window so other Babel scripts can use them
Object.assign(window, {
  PageHeader, PageFooter, Page, StandardPage,
  SectionTitle, StatTile, GoldTile, NumColumn,
});
