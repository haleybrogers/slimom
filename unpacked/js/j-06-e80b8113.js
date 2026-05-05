/* global React, Page, PageFooter */
// Cover, Table of Contents, Back Cover for the OM.

// =============================================================
// COVER PAGE — photo top, forest band bottom, editorial title
// =============================================================
function CoverPage({ deal, address, city, year, total, tagline, assetClass }) {
  return (
    <Page label="01 Cover">
      {/* Photo fills upper 58% */}
      <div style={{
        position: 'absolute', inset: 0, height: '58%',
        backgroundImage: `url(${window.__resources.propertyHero})`,
        backgroundSize: 'cover', backgroundPosition: 'center'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 35%, rgba(30,58,43,0.45) 100%)'
        }} />
        {/* Top-right meta tag — removed per spec */}
      </div>

      {/* Lower 42%: charcoal band */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%',
        background: 'var(--bca-charcoal)',
        color: '#fff',
        padding: '44px 56px 36px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
      }}>
        {/* Gold rule at top of band */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--bca-gold)' }} />

        {/* Title block */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 16 }}>
            <div style={{ width: 36, height: 1, background: 'var(--bca-gold)' }} />
            <div className="eyebrow" style={{ color: 'var(--bca-gold)', fontSize: 10 }}>Offering Memorandum</div>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontWeight: 300,
            color: '#fff', fontSize: 68, lineHeight: 0.98, margin: 0,
            letterSpacing: '-0.018em'
          }}>
            {deal.regular} <em style={{ color: 'var(--bca-gold)', fontStyle: 'italic', fontWeight: 300 }}>{deal.stress}</em>
          </h1>
          <div style={{
            fontFamily: 'var(--font-serif)', fontStyle: 'italic',
            fontSize: 18, color: 'rgba(255,255,255,0.92)', letterSpacing: '0',
            marginTop: 22, fontWeight: 300, maxWidth: 620, lineHeight: 1.35
          }}>
            {tagline}
          </div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600,
            color: 'var(--bca-gold)', letterSpacing: '0.32em', textTransform: 'uppercase',
            marginTop: 14
          }}>
            {assetClass}
          </div>
        </div>

        {/* Bottom row: tagline left, logo right */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32 }}>
          <div style={{
            fontFamily: 'var(--font-serif)', fontWeight: 300,
            fontSize: 18, color: '#fff', maxWidth: 380, lineHeight: 1.35
          }}>
            Independent by Design.<br />
            <em style={{ color: 'var(--bca-gold)', fontStyle: 'italic', fontWeight: 300 }}>Institutional</em> in Execution.
          </div>
          <img src={window.__resources.logoSvg} style={{ filter: 'brightness(0) invert(1)', display: 'block', height: "74px" }} alt="Bryant Capital Advisors" />
        </div>
      </div>
    </Page>);

}

// =============================================================
// TABLE OF CONTENTS
// =============================================================
function TOCPage({ address, total }) {
  const sections = [
  { no: '01', title: 'Offering Summary', start: 3 },
  { no: '02', title: 'Investment Highlights', start: 4 },
  { no: '03', title: 'Market Overview', start: 5 },
  { no: '04', title: 'Financial Analysis', start: 6 },
  { no: '05', title: 'Comparative Summary', start: 7 }];


  const teamGroups = [
  {
    label: 'Leadership',
    members: [
    { name: 'Broker Name', title: 'Managing Principal', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Managing Principal', phone: '704.000.0000', email: 'name@bryantca.com' }]

  },
  {
    label: 'Advisors',
    members: [
    { name: 'Broker Name', title: 'Senior Advisor', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Senior Advisor', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Advisor', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Advisor', phone: '704.000.0000', email: 'name@bryantca.com' }]

  },
  {
    label: 'Production',
    members: [
    { name: 'Broker Name', title: 'Production Lead', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Production', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Production', phone: '704.000.0000', email: 'name@bryantca.com' },
    { name: 'Broker Name', title: 'Production', phone: '704.000.0000', email: 'name@bryantca.com' }]

  }];


  const Member = ({ b }) =>
  <div>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, color: 'var(--bca-forest)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.005em' }}>{b.name}</div>
      <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 12, color: 'var(--bca-gold)', marginBottom: 5, fontWeight: 500 }}>{b.title}</div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, color: 'var(--bca-charcoal)', letterSpacing: '0.03em', lineHeight: 1.55 }}>
        {b.phone}<br />{b.email}
      </div>
    </div>;


  return (
    <Page label="02 Contents">
      <div className="page-frame">
        <div style={{ flex: 1, paddingTop: 18, display: 'flex', flexDirection: 'column' }}>
          {/* TOP: TOC heading on a single line — matches lockup scale */}
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24, paddingBottom: 18, borderBottom: '2px solid var(--bca-gold)' }}>
            <div className="eyebrow" style={{ flexShrink: 0 }}>What's Inside</div>
            <h1 className="lockup" style={{ fontSize: 44, margin: 0, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
              Table of <em style={{ color: 'var(--bca-gold)', fontStyle: 'italic', fontWeight: 600 }}>Contents</em>
            </h1>
          </div>

          {/* MIDDLE: TOC list */}
          <div style={{ paddingTop: 22, display: 'flex', flexDirection: 'column' }}>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
              {sections.map((s) =>
              <li key={s.no} style={{
                display: 'flex', alignItems: 'baseline', gap: 16,
                padding: '15px 0',
                borderBottom: '1px solid rgba(0,0,0,0.06)'
              }}>
                  <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 10, color: 'var(--bca-gold)', fontWeight: 600,
                  letterSpacing: '0.16em', width: 28
                }}>{s.no}</div>
                  <div style={{ flex: 1, fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--bca-forest)', fontWeight: 400 }}>{s.title}</div>
                  <div className="data-label" style={{ color: 'var(--bca-charcoal)', fontSize: 10, opacity: 0.7 }}>
                    {String(s.start).padStart(2, '0')}
                  </div>
                </li>
              )}
            </ol>
          </div>

          {/* BOTTOM: The Firm + team */}
          <div style={{ marginTop: 32, paddingTop: 22, borderTop: '1px solid var(--rule-faint)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 24, paddingBottom: 18, borderBottom: '2px solid var(--bca-gold)', marginBottom: 22 }}>
              <div className="eyebrow" style={{ flexShrink: 0 }}>The Firm</div>
              <h2 className="lockup" style={{ fontSize: 44, margin: 0, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                Bryant <em style={{ color: 'var(--bca-gold)', fontStyle: 'italic', fontWeight: 600 }}>Capital Advisors</em>
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {teamGroups.map((g) =>
              <div key={g.label}>
                  <div className="eyebrow" style={{ fontSize: 9, marginBottom: 12, color: 'var(--bca-charcoal)' }}>{g.label}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px 18px' }}>
                    {g.members.map((b, i) =>
                  <Member key={i} b={b} />
                  )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <PageFooter address={address} pageno={2} total={total} />
    </Page>);

}

// =============================================================
// BACK COVER — disclaimer + contact, dark
// =============================================================
function BackCoverPage({ deal, address, city, year, total, contacts }) {
  return (
    <Page label="07 Back Cover">
      {/* full-bleed charcoal */}
      <div style={{ position: 'absolute', inset: 0, background: 'var(--bca-charcoal)', color: '#fff' }}>
        {/* Top gold rule */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--bca-gold)' }} />

        <div style={{ position: 'absolute', inset: '72px 64px 56px 64px', display: 'flex', flexDirection: 'column' }}>
          {/* Slogan — large italic gold serif, generous */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 620 }}>
            <div className="eyebrow" style={{ color: 'var(--bca-gold)', marginBottom: 22 }}>Bryant Capital Advisors</div>
            <h2 style={{
              fontFamily: 'var(--font-serif)', fontWeight: 300,
              color: '#fff', fontSize: 54, margin: 0, lineHeight: 1.05,
              letterSpacing: '-0.012em'
            }}>
              Independent by Design.<br />
              <em style={{ color: 'var(--bca-gold)', fontStyle: 'italic', fontWeight: 300 }}>Institutional</em> in Execution.
            </h2>
            <div style={{ width: 64, height: 2, background: 'var(--bca-gold)', marginTop: 32 }} />
          </div>

          {/* Bottom row: logo (left) + contacts (right) */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48,
            paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.16)',
            alignItems: 'start'
          }}>
            <div>
              <img src={window.__resources.logoSvg} style={{ height: 70, filter: 'brightness(0) invert(1)' }} alt="Bryant Capital Advisors" />
            </div>

            <div>
              <div className="eyebrow" style={{ color: 'var(--bca-gold)', marginBottom: 14, fontSize: 9 }}>Exclusively Listed By</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 28px' }}>
                {contacts.map((c, i) =>
                <div key={i}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, color: '#fff', fontWeight: 500 }}>{c.name}</div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 11, color: 'var(--bca-gold)', marginTop: 1 }}>{c.role}</div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9.5, color: 'rgba(255,255,255,0.78)', fontWeight: 300, marginTop: 6, lineHeight: 1.6 }}>
                      {c.email}<br />
                      {c.phone}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom meta strip */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingTop: 16, marginTop: 24, borderTop: '1px solid rgba(255,255,255,0.16)',
            fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.3em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 600
          }}>
            <div>{address} <span style={{ color: 'var(--bca-gold)', margin: '0 8px' }}>|</span> Offering Memorandum</div>
            <div>© Bryant Capital Advisors {year}</div>
          </div>
        </div>
      </div>
    </Page>);

}

Object.assign(window, { CoverPage, TOCPage, BackCoverPage });