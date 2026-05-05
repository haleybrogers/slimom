/* global React, StandardPage, SectionTitle, StatTile, GoldTile, NumColumn */

// =============================================================
// OFFERING SUMMARY — overview, snapshot table, key stats, hero photo
// =============================================================
// Tiny line-icon set (24x24) — quiet, gold-stroke
function DealIcon({ kind, size = 22 }) {
  const stroke = 'var(--bca-gold)';
  const sw = 1.4;
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (kind) {
    case 'building':return (
        <svg {...props}><path d="M4 21V7l8-4 8 4v14" /><path d="M4 21h16" /><path d="M9 21v-6h6v6" /><path d="M9 11h.01M12 11h.01M15 11h.01" /></svg>);

    case 'calendar':return (
        <svg {...props}><rect x="3" y="5" width="18" height="16" rx="1.5" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>);

    case 'ruler':return (
        <svg {...props}><rect x="2" y="9" width="20" height="6" rx="1" /><path d="M6 9v3M9 9v4M12 9v3M15 9v4M18 9v3" /></svg>);

    case 'land':return (
        <svg {...props}><path d="M3 18l5-9 4 6 3-4 6 7" /><path d="M3 21h18" /></svg>);

    case 'occupancy':return (
        <svg {...props}><circle cx="9" cy="8" r="3.2" /><path d="M3 19c1-3 4-4.5 6-4.5s5 1.5 6 4.5" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 19c.4-2 1.8-3 3-3s2.6 1 3 3" /></svg>);

    case 'lease':return (
        <svg {...props}><path d="M5 3h10l4 4v14H5z" /><path d="M14 3v5h5" /><path d="M8 13h8M8 17h6" /></svg>);

    case 'tag':return (
        <svg {...props}><path d="M3 12.5V4h8.5l8.5 8.5-8.5 8.5z" /><circle cx="8" cy="8" r="1.4" /></svg>);

    case 'parking':return (
        <svg {...props}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M9 17V7h4a3 3 0 010 6H9" /></svg>);

    case 'traffic':return (
        <svg {...props}><circle cx="6" cy="12" r="2" /><circle cx="18" cy="12" r="2" /><path d="M8 12h8" /><path d="M12 5v3M12 16v3" /></svg>);

    case 'corridor':return (
        <svg {...props}><path d="M5 21V8l7-4 7 4v13" /><path d="M5 21h14" /><path d="M9 21v-5h6v5" /></svg>);

    default:return null;
  }
}

function OfferingSummaryPage({ deal, address, city, total }) {
  const dealPoints = [
  { icon: 'tag', label: 'Asking', value: deal.price, sub: 'Unpriced' },
  { icon: 'occupancy', label: 'Cap Rate', value: deal.capRate, sub: 'In-place' },
  { icon: 'building', label: 'Asset Type', value: 'Multi-Tenant', sub: deal.assetType },
  { icon: 'ruler', label: 'GLA', value: `${(deal.sf / 1000).toFixed(1)}K`, sub: 'square feet' },
  { icon: 'land', label: 'Site', value: `${deal.parcelAcres} ac`, sub: 'parcel size' },
  { icon: 'calendar', label: 'Year', value: deal.year, sub: 'built / reno' },
  { icon: 'lease', label: 'Lease', value: 'NNN', sub: 'full TICAM' },
  { icon: 'traffic', label: 'Traffic', value: '34.5K', sub: 'VPD frontage' }];


  return (
    <StandardPage chapter="01 · Offering Summary" address={address} pageno={4} total={total} label="03 Summary">
      <SectionTitle
        eyebrow="Section 01"
        regular="Offering"
        stress="Summary" />
      

      {/* Two-column: left = overview + stats + map, right = snapshot + FPO + key deal points */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 22, flex: 1, marginTop: 8 }}>
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Asset Overview narrative — expanded */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Asset Overview</div>
            <div className="prose">
              <p>Bryant Capital Advisors is pleased to present the exclusive offering of <strong>{deal.name}</strong>, a {deal.occ} occupied, {deal.sf.toLocaleString()} SF {deal.assetType} situated within one of the {city} MSA's most active retail trade corridors. The property is positioned along S. Tryon Street, one of South Charlotte's most heavily trafficked thoroughfares, with daily traffic counts in excess of 34,500 vehicles per day and direct connectivity to I-485 and I-77.</p>
              <p>The center was comprehensively renovated in 2023, with a new roof, full parking lot reseal and re-stripe, refreshed pylon signage, and select HVAC unit replacement. The 2023 capital reset leaves the next investor with day-one income and minimal near-term capital exposure across the hold period.</p>
              <p>The tenant roster is anchored by a daily-needs mix that has performed through multiple economic cycles, with national and regional credit tenants accounting for approximately 78% of in-place revenue. The leases are structured on a triple-net basis with full TICAM recovery, providing the new owner with a hedge against operating expense inflation. Weighted average lease term sits at 5.8 years with staggered expirations through 2031, mitigating rollover concentration risk.</p>
              <p>An estimated <strong>18% mark-to-market opportunity</strong> exists across the in-place rent roll, supported by recent comparable leasing in the South Charlotte submarket trading at $26–$32 per SF NNN against the subject's blended in-place rent of $21.40 per SF. The opportunity is further enhanced by two soft-corner pad sites that may be activated for additional ground-lease income.</p>
            </div>
          </div>

          {/* Stats grid — no header, just data */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
            border: '1px solid var(--rule-faint)'
          }}>
            {dealPoints.map((p, i) => {
              const col = i % 4;
              const row = Math.floor(i / 4);
              return (
                <div key={i} style={{
                  padding: '12px 10px',
                  borderRight: col === 3 ? 'none' : '1px solid var(--rule-faint)',
                  borderBottom: row === 0 ? '1px solid var(--rule-faint)' : 'none',
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6,
                  background: '#fff'
                }}>
                  <DealIcon kind={p.icon} size={20} />
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', fontWeight: 500 }}>{p.label}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 15, color: 'var(--bca-forest)', fontWeight: 600, lineHeight: 1 }}>{p.value}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, color: 'var(--bca-charcoal)', opacity: 0.75 }}>{p.sub}</div>
                </div>);

            })}
          </div>

          {/* Map placeholder — fills remaining space */}
          <div style={{
            position: 'relative',
            background: 'var(--bca-cream)',
            border: '1px solid var(--rule-faint)',
            borderRadius: 4, overflow: 'hidden',
            marginTop: 'auto',
            flex: 1, minHeight: 280
          }}>
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <pattern id="map-fpo" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(36,67,42,0.10)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-fpo)" />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
              <svg width="28" height="36" viewBox="0 0 22 28" fill="none">
                <path d="M11 2C5.5 2 2 6 2 10.5c0 5.5 9 15.5 9 15.5s9-10 9-15.5C20 6 16.5 2 11 2z" fill="var(--bca-gold)" stroke="var(--bca-forest)" strokeWidth="1.2" />
                <circle cx="11" cy="10.5" r="3" fill="var(--bca-forest)" />
              </svg>
              <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--bca-forest)' }}>Drop map screenshot here</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', opacity: 0.7 }}>Aerial / Site Plan / Trade Area</div>
            </div>
            <div style={{ position: 'absolute', top: 12, left: 14, fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-forest)', fontWeight: 600 }}>Location</div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ background: 'var(--bca-cream)', borderRadius: 4, padding: '16px 18px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Key Deal Points — bullet list */}
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Key Deal Points</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                'Signalized hard-corner site on S. Tryon Street',
                '94% occupied with 5.8-year WALT',
                'NNN structure with full TICAM recovery',
                '2023 capital reset — roof, lot, HVAC',
                '18% mark-to-market rent upside',
                'Daily-needs tenant mix anchored by national credit'].
                map((t, i) =>
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 9.5, lineHeight: 1.5, color: 'var(--bca-forest)' }}>
                    <span style={{ color: 'var(--bca-gold)', fontFamily: 'var(--font-serif)', fontWeight: 700, lineHeight: 1.4, flexShrink: 0 }}>›</span>
                    <span>{t}</span>
                  </li>
                )}
              </ul>
            </div>

            {/* Two FPO image placeholders side-by-side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
              { tag: 'Hero', caption: 'Drop hero photo' },
              { tag: 'Façade', caption: 'Drop façade photo' }].
              map((p, i) =>
              <div key={i} style={{
                position: 'relative', height: 110,
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: 2, overflow: 'hidden'
              }}>
                  <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                    <defs>
                      <pattern id={`img-fpo-${i}`} patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(36,67,42,0.08)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#img-fpo-${i})`} />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 3 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--bca-forest)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="1.5" />
                      <circle cx="9" cy="11" r="2" />
                      <path d="M21 17l-5-5-9 7" />
                    </svg>
                    <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 9.5, color: 'var(--bca-forest)' }}>{p.caption}</div>
                  </div>
                  <div style={{ position: 'absolute', top: 7, left: 9, fontFamily: 'var(--font-sans)', fontSize: 7.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-forest)', fontWeight: 600 }}>{p.tag}</div>
                </div>
              )}
            </div>

            {/* Wide tenant/storefront placeholder */}
            <div style={{
              position: 'relative', height: 90,
              background: '#fff',
              border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: 2, overflow: 'hidden'
            }}>
              <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                <defs>
                  <pattern id="img-fpo-wide" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(36,67,42,0.08)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#img-fpo-wide)" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 3, height: "109px", fontSize: "10px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--bca-forest)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="1.5" />
                  <circle cx="9" cy="11" r="2" />
                  <path d="M21 17l-5-5-9 7" />
                </svg>
                <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 9.5, color: 'var(--bca-forest)' }}>Drop tenant storefront photo</div>
              </div>
              <div style={{ position: 'absolute', top: 7, left: 9, fontFamily: 'var(--font-sans)', fontSize: 7.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-forest)', fontWeight: 600 }}>Tenants</div>
            </div>

            {/* Snapshot table */}
            <div style={{ marginTop: 'auto' }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Offering Snapshot</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 9.5 }}>
                <tbody>
                  {[
                  ['Address', deal.fullAddress],
                  ['GLA', `${deal.sf.toLocaleString()} SF`],
                  ['Site', `${deal.parcelAcres} acres`],
                  ['Occupancy', deal.occ],
                  ['WALT', '5.8 yrs'],
                  ['Anchors', 'Dollar General, Metro'],
                  ['NOI', deal.noi]].
                  map(([k, v]) =>
                  <tr key={k}>
                      <td style={{ padding: '4px 0', color: 'var(--bca-charcoal)', borderBottom: '1px solid rgba(0,0,0,0.06)', fontWeight: 500, letterSpacing: '0.04em', verticalAlign: 'top' }}>{k}</td>
                      <td style={{ padding: '4px 0 4px 12px', color: 'var(--bca-forest)', borderBottom: '1px solid rgba(0,0,0,0.06)', textAlign: 'right', fontWeight: 600 }}>{v}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </StandardPage>);

}

// =============================================================
// INVESTMENT HIGHLIGHTS — five numbered titles + blurbs only
// =============================================================
function InvestmentHighlightsPage({ deal, address, city, total }) {
  const highlights = [
  {
    n: '01',
    title: 'Durable Cash Flow From a Daily-Needs Tenant Mix',
    body: <>$620,325 of in-place NOI from a roster anchored by <strong>Dollar General</strong>, <strong>Metro by T-Mobile</strong>, and a regional dental group. 92% of GLA committed to necessity-based services that performed through the 2020–2022 cycle and consistently drive repeat foot traffic.</>
  },
  {
    n: '02',
    title: 'Embedded Upside Through Mark-to-Market Rent Growth',
    body: <>In-place rents average <strong>$14.20 PSF NNN</strong>, approximately <strong>18% below</strong> comparable second-generation space leasing in the submarket. Five rollover events between 2026 and 2028 provide a defined path to NOI expansion without requiring re-tenanting risk.</>
  },
  {
    n: '03',
    title: 'Day-One Income With No Near-Term Capital Exposure',
    body: <>WALT of <strong>5.8 years</strong> across the rent roll, with NNN structure and full TICAM reimbursement. Roof and parking lot resealed in 2023; HVAC averages <strong>6 years</strong> remaining useful life. The next investor inherits clean operations and a reset capital plan.</>
  },
  {
    n: '04',
    title: 'Irreplaceable Real Estate in a Supply-Constrained Corridor',
    body: <>4.6 acre site at the signalized intersection of S. Tryon Street and Arrowood Road, with <strong>34,500 VPD</strong>. Only 180,000 SF of competing inline retail under construction within a 5-mile radius. Daytime population of <strong>62,800</strong> within 3 miles supports the daily-needs thesis.</>
  },
  {
    n: '05',
    title: '1031 / Private-Capital Friendly Basis',
    body: <>Sub-$10M check size, assumable financing available at <strong>6.35%</strong> coupon, and an attainable institutional cap rate. Asset is sized for family offices, 1031 buyers, and local operators executing a defensive retail strategy in the Carolinas.</>
  }];


  return (
    <StandardPage chapter="02 · Investment Highlights" address={address} pageno={6} total={total} label="04 Highlights">
      <SectionTitle
        eyebrow="Section 02"
        regular="Investment"
        stress="Highlights" />
      

      {/* 5 numbered highlights — generous spacing & larger type */}
      <div style={{ display: 'flex', flexDirection: 'column', paddingTop: 8 }}>
        {highlights.map((h, i) =>
        <div key={h.n} style={{
          display: 'grid',
          gridTemplateColumns: '64px 1fr',
          gap: 24,
          paddingBottom: i === highlights.length - 1 ? 0 : 18,
          paddingTop: i === 0 ? 0 : 18,
          borderBottom: i === highlights.length - 1 ? 'none' : '1px solid var(--rule-faint)',
          alignItems: 'baseline'
        }}>
            <div style={{
            fontFamily: 'var(--font-serif)', fontStyle: 'italic',
            fontSize: 32, color: 'var(--bca-gold)', fontWeight: 400,
            lineHeight: 1
          }}>{h.n}</div>
            <div>
              <div style={{
              fontFamily: 'var(--font-serif)', fontSize: 17,
              color: 'var(--bca-forest)', fontWeight: 600,
              marginBottom: 6, lineHeight: 1.25
            }}>{h.title}</div>
              <div className="prose" style={{ fontSize: 11, lineHeight: 1.6, maxWidth: 680 }}>{h.body}</div>
            </div>
          </div>
        )}
      </div>

      {/* FPO photo strip at bottom */}
      <div style={{
        marginTop: 28,
        position: 'relative', height: 200,
        border: '1px dashed var(--bca-charcoal)',
        background: 'repeating-linear-gradient(135deg, rgba(0,0,0,0.025) 0 12px, transparent 12px 24px), var(--bca-cream-soft)',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6 }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--bca-forest)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="1.5" />
            <circle cx="9" cy="11" r="2" />
            <path d="M21 17l-5-5-9 7" />
          </svg>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--bca-forest)' }}>Drop tenant or property photo here</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', opacity: 0.7 }}>FPO · Hero / Tenant Storefront</div>
        </div>
        <div style={{ position: 'absolute', top: 12, left: 14, fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-forest)', fontWeight: 600 }}>FPO Image</div>
      </div>
    </StandardPage>);

}

// =============================================================
// MARKET OVERVIEW — narrative + map + stats
// =============================================================
function MarketOverviewPage({ deal, address, city, total }) {
  return (
    <StandardPage chapter="03 · Market Overview" address={address} pageno={8} total={total} label="05 Market">
      <SectionTitle
        eyebrow="Section 03"
        regular="Market"
        stress="Overview"
        sub={<>Charlotte ranks as the <strong>#1 retail market in the U.S.</strong> for projected absorption through 2028. Population growth of 1.6% per year is concentrated within five miles of the subject site.</>} />
      

      {/* Map + Demographic stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 22, marginBottom: 18 }}>
        {/* Map block */}
        <div style={{
          background: 'var(--bca-cream-soft)', borderRadius: 4, padding: 18,
          position: 'relative', minHeight: 240, overflow: 'hidden',
          border: '1px solid var(--rule-faint)'
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, color: 'var(--bca-forest)', fontWeight: 500 }}>
                <em style={{ fontStyle: 'italic', color: 'var(--bca-gold)' }}>Charlotte, </em>North Carolina
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', opacity: 0.65 }}>
              N ↑
            </div>
          </div>

          {/* FPO map placeholder */}
          <div style={{
            position: 'absolute', left: 14, right: 14, bottom: 14, top: 70,
            background: 'var(--bca-cream)',
            border: '1px solid rgba(0,0,0,0.10)',
            borderRadius: 2,
            overflow: 'hidden'
          }}>
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <pattern id="map-fpo-market" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(36,67,42,0.10)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-fpo-market)" />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
              <svg width="28" height="36" viewBox="0 0 22 28" fill="none">
                <path d="M11 2C5.5 2 2 6 2 10.5c0 5.5 9 15.5 9 15.5s9-10 9-15.5C20 6 16.5 2 11 2z" fill="var(--bca-gold)" stroke="var(--bca-forest)" strokeWidth="1.2" />
                <circle cx="11" cy="10.5" r="3" fill="var(--bca-forest)" />
              </svg>
              <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--bca-forest)' }}>Drop map screenshot here</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', opacity: 0.7 }}>Trade Area / Submarket Map</div>
            </div>
          </div>
        </div>

        {/* Demographic stat tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 10 }}>
          <StatTile label="Pop · 5-Mile" value="148,420" sub="2024 estimate" />
          <StatTile label="Med. HH Income" value="$94,300" sub="Within 5 miles" />
          <StatTile label="Daytime Pop" value="62,800" sub="Within 3 miles" />
          <StatTile label="Traffic Count" value="34,500" sub="VPD · S. Tryon St." />
        </div>
      </div>

      {/* Two-column narrative */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, color: 'var(--bca-forest)', fontWeight: 600, marginBottom: 8 }}>
            {city} Retail Fundamentals
          </div>
          <div className="prose">
            <p>The {city} MSA recorded <strong>3.4 MSF</strong> of net retail absorption over the trailing twelve months, with vacancy compressing 60 basis points to <strong>3.9%</strong>. Necessity and daily-needs centers traded at a <strong>32 bps</strong> discount to historical averages, signaling cap rate compression as private capital returns to grocery-adjacent retail.</p>
            <p>Asking rents in the South Charlotte submarket rose 6.1% year over year, outpacing the broader MSA average of 4.8%. New supply remains constrained: only <strong>180,000 SF</strong> of competing inline retail is under construction within five miles of the subject.</p>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, color: 'var(--bca-forest)', fontWeight: 600, marginBottom: 8 }}>
            Submarket & Trade Area
          </div>
          <div className="prose">
            <p>The subject is positioned at the intersection of S. Tryon Street and Arrowood Road, two of the highest-trafficked corridors in South Charlotte. Co-tenants within the trade area include <strong>Harris Teeter</strong>, <strong>Lowe's</strong>, <strong>Target</strong>, and <strong>The Home Depot</strong>.</p>
            <p>Within a five-mile radius, household formation has grown 11.4% since 2019, more than double the national average. The trade area captures both established residential neighborhoods and the SouthPark / Ballantyne employment corridor.</p>
          </div>
        </div>
      </div>

      {/* FPO photo placeholder */}
      <div style={{
        flex: 1, minHeight: 140,
        border: '1px dashed var(--bca-charcoal)',
        background: 'repeating-linear-gradient(135deg, rgba(0,0,0,0.025) 0 12px, transparent 12px 24px), var(--bca-cream-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ fontSize: 9, color: 'var(--bca-charcoal)', marginBottom: 4 }}>FPO · Submarket Imagery</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--bca-forest)' }}>
            Photo to be placed
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, color: 'var(--bca-charcoal)', marginTop: 4, letterSpacing: '0.05em', opacity: 0.7 }}>
            Trade area · S. Tryon Street corridor
          </div>
        </div>
      </div>
    </StandardPage>);

}

Object.assign(window, { OfferingSummaryPage, InvestmentHighlightsPage, MarketOverviewPage });