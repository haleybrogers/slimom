/* global React, StandardPage, SectionTitle, StatTile, GoldTile, NumColumn */

// =============================================================
// FINANCIAL ANALYSIS
// =============================================================
function FinancialAnalysisPage({ deal, address, total }) {
  // 5-year NOI projection (in $K)
  const noi = [620, 638, 676, 696, 729];
  const labels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];

  // Excel-style column chart geometry
  const W = 720, H = 360;
  const padL = 70, padR = 24, padT = 20, padB = 56;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMin = 0, yMax = 800;
  const yScale = (v) => padT + plotH * (1 - (v - yMin) / (yMax - yMin));
  const slot = plotW / noi.length;
  const barW = slot * 0.55;
  const xCenter = (i) => padL + slot * i + slot / 2;
  const xBar = (i) => xCenter(i) - barW / 2;

  // Y-axis ticks every 100
  const yTicks = [0, 100, 200, 300, 400, 500, 600, 700, 800];

  return (
    <StandardPage chapter="04 · Financial Analysis" address={address} pageno={10} total={total} label="06 Financials">
      <SectionTitle
        eyebrow="Section 04"
        regular="Financial"
        stress="Analysis"
      />

      {/* Returns row — kept */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, background: 'var(--bca-cream-soft)', padding: '18px 22px', borderTop: '2px solid var(--bca-gold)', marginBottom: 24 }}>
        <NumColumn label="Yr 1 Cap Rate" value={deal.capRate} />
        <NumColumn label="Yr 5 Cap Rate" value="7.62%" accent />
        <NumColumn label="Cash-on-Cash" value="9.4%" />
        <NumColumn label="Levered IRR · 5-Yr" value="13.8%" accent />
      </div>

      {/* Financial table */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Excel mock — placeholder for screenshot drop-in */}
        <ExcelMock />
      </div>
    </StandardPage>
  );
}

// Clean editorial financial table — generic line items
function ExcelMock() {
  const headers = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', '5-Yr Total'];
  const rows = [
    { label: 'Base Rental Income',         vals: ['$595,200', '$613,100', '$649,000', '$668,500', '$700,400'], total: '$3,226,200' },
    { label: 'Contractual Rent Steps',     vals: ['$8,400',   '$14,200',  '$22,100',  '$28,400',  '$34,800'],  total: '$107,900' },
    { label: 'Percentage Rent',            vals: ['$4,200',   '$4,500',   '$4,900',   '$5,200',   '$5,600'],   total: '$24,400' },
    { label: 'Expense Reimbursements',     vals: ['$148,900', '$152,500', '$157,200', '$161,800', '$166,500'], total: '$786,900' },
    { label: 'Other Income',               vals: ['$3,200',   '$3,300',   '$3,400',   '$3,500',   '$3,600'],   total: '$17,000' },
    { label: 'Gross Potential Income',     vals: ['$759,900', '$787,600', '$836,600', '$867,400', '$910,900'], total: '$4,162,400', subtotal: true },
    { label: 'Vacancy & Credit Loss',      vals: ['($29,750)','($30,640)','($32,420)','($33,420)','($35,020)'],total: '($161,250)' },
    { label: 'Effective Gross Income',     vals: ['$730,150', '$756,960', '$804,180', '$833,980', '$875,880'], total: '$4,001,150', subtotal: true },
    { label: 'Property Taxes',             vals: ['($48,200)','($49,650)','($50,140)','($51,650)','($52,680)'],total: '($252,320)' },
    { label: 'Insurance',                  vals: ['($14,800)','($15,250)','($15,400)','($15,860)','($16,180)'],total: '($77,490)' },
    { label: 'Common Area Maintenance',    vals: ['($21,400)','($22,040)','($22,250)','($22,920)','($23,380)'],total: '($111,990)' },
    { label: 'Management Fee (3%)',        vals: ['($21,905)','($22,710)','($24,125)','($25,020)','($26,275)'],total: '($120,035)' },
    { label: 'Replacement Reserves',       vals: ['($5,000)', '($5,150)', '($5,300)', '($5,460)', '($5,625)'], total: '($26,535)' },
    { label: 'Total Operating Expenses',   vals: ['($111,305)','($114,800)','($117,215)','($120,910)','($124,140)'], total: '($588,370)', subtotal: true },
    { label: 'Net Operating Income',       vals: ['$620,325', '$642,160', '$686,965', '$713,070', '$751,740'], total: '$3,414,260', highlight: true },
  ];

  const Cell = ({ children, align = 'right', bold = false, color }) => (
    <td style={{
      padding: '7px 10px',
      fontFamily: 'var(--font-sans)',
      fontSize: 10, color: color || (typeof children === 'string' && children.startsWith('(') ? '#A33B36' : 'var(--bca-forest)'),
      fontWeight: bold ? 700 : 400,
      textAlign: align,
      fontVariantNumeric: 'tabular-nums',
      borderBottom: '1px solid var(--rule-faint)',
      whiteSpace: 'nowrap',
    }}>{children}</td>
  );

  return (
    <div style={{
      flex: 1,
      background: '#FFFFFF',
      border: '1px solid var(--rule-faint)',
      borderRadius: 4,
      overflow: 'hidden',
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'var(--bca-cream)' }}>
            <th style={{
              padding: '10px 14px', textAlign: 'left',
              fontFamily: 'var(--font-sans)', fontSize: 8.5, fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--bca-charcoal)',
              borderBottom: '2px solid var(--bca-gold)',
            }}>Line Item</th>
            {headers.map((h, i) => (
              <th key={h} style={{
                padding: '10px 10px', textAlign: 'right',
                fontFamily: 'var(--font-sans)', fontSize: 8.5, fontWeight: 600,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: i === headers.length - 1 ? 'var(--bca-forest)' : 'var(--bca-charcoal)',
                borderBottom: '2px solid var(--bca-gold)',
                borderLeft: i === headers.length - 1 ? '1px solid var(--rule-faint)' : 'none',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const rowBg = r.highlight ? 'rgba(201,168,118,0.14)' : (r.subtotal ? 'var(--bca-cream-soft)' : 'transparent');
            const labelColor = r.highlight ? 'var(--bca-forest)' : (r.subtotal ? 'var(--bca-forest)' : 'var(--bca-charcoal)');
            return (
              <tr key={r.label} style={{ background: rowBg }}>
                <td style={{
                  padding: '7px 14px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 11, color: labelColor,
                  fontWeight: (r.subtotal || r.highlight) ? 600 : 400,
                  fontStyle: r.highlight ? 'italic' : 'normal',
                  borderBottom: '1px solid var(--rule-faint)',
                }}>{r.label}</td>
                {r.vals.map((v, i) => (
                  <Cell key={i} bold={r.subtotal || r.highlight}>{v}</Cell>
                ))}
                <td style={{
                  padding: '7px 12px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 10.5,
                  color: r.total.startsWith('(') ? '#A33B36' : 'var(--bca-forest)',
                  fontWeight: 700,
                  textAlign: 'right',
                  fontVariantNumeric: 'tabular-nums',
                  borderLeft: '1px solid var(--rule-faint)',
                  borderBottom: '1px solid var(--rule-faint)',
                  whiteSpace: 'nowrap',
                }}>{r.total}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// =============================================================
// COMPARATIVE SUMMARY — map with numbered comp pins + data table
// =============================================================
function ComparativeSummaryPage({ deal, address, total }) {
  // Map pin positions on the NC map (left/top % of the map area)
  const comps = [
    { n: 1,  name: 'Graham Street Crossing',  city: 'Charlotte, NC',   sf: '46,200', price: '$10,950,000', psf: '$237', cap: '6.85%', date: 'Mar 2026', pin: { left: '24%', top: '62%' } },
    { n: 2,  name: 'Burke Drive Plaza',       city: 'Raleigh, NC',     sf: '38,400', price: '$8,400,000',  psf: '$219', cap: '7.10%', date: 'Jan 2026', pin: { left: '52%', top: '50%' } },
    { n: 3,  name: 'Mission Street Center',   city: 'Wilmington, NC',  sf: '52,100', price: '$11,250,000', psf: '$216', cap: '7.05%', date: 'Nov 2025', pin: { left: '74%', top: '74%' } },
    { n: 4,  name: 'Cornerstone Square',      city: 'Greensboro, NC',  sf: '41,300', price: '$8,950,000',  psf: '$217', cap: '6.95%', date: 'Sep 2025', pin: { left: '40%', top: '48%' } },
    { n: 5,  name: 'Brier Creek Pavilion',    city: 'Raleigh, NC',     sf: '49,800', price: '$11,420,000', psf: '$229', cap: '6.90%', date: 'Aug 2025', pin: { left: '54%', top: '46%' } },
    { n: 6,  name: 'Stonecrest Marketplace',  city: 'Charlotte, NC',   sf: '44,500', price: '$9,650,000',  psf: '$217', cap: '7.00%', date: 'Jul 2025', pin: { left: '26%', top: '60%' } },
    { n: 7,  name: 'Northpark Commons',       city: 'Durham, NC',      sf: '39,700', price: '$8,275,000',  psf: '$208', cap: '7.15%', date: 'Jun 2025', pin: { left: '56%', top: '44%' } },
    { n: 8,  name: 'Carolina Forest Plaza',   city: 'Charleston, SC',  sf: '47,600', price: '$10,600,000', psf: '$223', cap: '6.95%', date: 'May 2025', pin: { left: '64%', top: '82%' } },
    { n: 9,  name: 'Summit Point Center',     city: 'Asheville, NC',   sf: '36,900', price: '$7,825,000',  psf: '$212', cap: '7.20%', date: 'Apr 2025', pin: { left: '14%', top: '52%' } },
    { n: 10, name: 'Battleground Station',    city: 'Greensboro, NC',  sf: '50,400', price: '$10,840,000', psf: '$215', cap: '7.05%', date: 'Feb 2025', pin: { left: '42%', top: '46%' } },
  ];

  // SVG-based pin — guaranteed centered numerals
  const Pin = ({ n }) => (
    <svg width="26" height="26" viewBox="0 0 26 26" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.25))', display: 'block' }}>
      <circle cx="13" cy="13" r="11" fill="#C9A876" />
      <text x="13" y="13" textAnchor="middle" dominantBaseline="central"
        fontFamily='Georgia, "Cormorant Garamond", serif' fontWeight="700"
        fontSize="12" fill="#FFFFFF">{n}</text>
    </svg>
  );

  const StarPin = ({ size = 30 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.3))', display: 'block' }}>
      <polygon points="12,1.5 14.9,8.7 22.5,9.4 16.7,14.4 18.5,21.8 12,17.7 5.5,21.8 7.3,14.4 1.5,9.4 9.1,8.7" fill="#C8312B" />
    </svg>
  );

  return (
    <StandardPage chapter="05 · Comparative Summary" address={address} pageno={12} total={total} label="07 Comps">
      <SectionTitle
        eyebrow="Section 05"
        regular="Comparative"
        stress="Summary"
      />

      {/* Map block — FPO placeholder, larger */}
      <div style={{
        position: 'relative', height: 420,
        background: '#F2EEE3',
        border: '1px solid var(--rule-faint)', borderRadius: 4, marginBottom: 16,
        overflow: 'hidden',
      }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <pattern id="map-fpo-comps" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(36,67,42,0.10)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#map-fpo-comps)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
          <svg width="28" height="36" viewBox="0 0 22 28" fill="none">
            <path d="M11 2C5.5 2 2 6 2 10.5c0 5.5 9 15.5 9 15.5s9-10 9-15.5C20 6 16.5 2 11 2z" fill="var(--bca-gold)" stroke="var(--bca-forest)" strokeWidth="1.2"/>
            <circle cx="11" cy="10.5" r="3" fill="var(--bca-forest)"/>
          </svg>
          <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--bca-forest)' }}>Drop map screenshot here</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-charcoal)', opacity: 0.7 }}>Carolinas Sales Comps Map</div>
        </div>
        <div style={{ position: 'absolute', top: 12, left: 14, fontFamily: 'var(--font-sans)', fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--bca-forest)', fontWeight: 600 }}>Recent Trades</div>
      </div>

      {/* Comp data table */}
      <div>
        <div className="eyebrow" style={{ marginBottom: 8 }}>Sales Comps</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 10.5 }}>
          <thead>
            <tr>
              {['#', 'Property', 'Market', 'Date', 'GLA', 'Price', 'Price / SF', 'Cap Rate'].map((h, i) => (
                <th key={h} style={{
                  textAlign: i >= 3 ? 'right' : 'left',
                  padding: '6px 8px 6px 0',
                  borderBottom: '2px solid var(--bca-forest)',
                  textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: 9,
                  color: 'var(--bca-forest)', fontWeight: 700,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Comp rows */}
            {comps.map((c) => (
              <tr key={c.n}>
                <td style={{ padding: '6px 8px 6px 0', borderBottom: '1px solid var(--rule-faint)' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--bca-gold)', color: '#fff', fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 9.5, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, textAlign: 'center' }}>{c.n}</div>
                </td>
                <td style={{ padding: '6px 8px 6px 0', borderBottom: '1px solid var(--rule-faint)', color: 'var(--bca-forest)', fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{c.name}</td>
                <td style={{ padding: '6px 8px 6px 0', borderBottom: '1px solid var(--rule-faint)', color: 'var(--bca-charcoal)' }}>{c.city}</td>
                <td style={{ padding: '6px 8px', borderBottom: '1px solid var(--rule-faint)', textAlign: 'right', color: 'var(--bca-charcoal)' }}>{c.date}</td>
                <td style={{ padding: '6px 8px', borderBottom: '1px solid var(--rule-faint)', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{c.sf}</td>
                <td style={{ padding: '6px 8px', borderBottom: '1px solid var(--rule-faint)', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{c.price}</td>
                <td style={{ padding: '6px 8px', borderBottom: '1px solid var(--rule-faint)', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{c.psf}</td>
                <td style={{ padding: '6px 8px', borderBottom: '1px solid var(--rule-faint)', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 600, fontFamily: 'var(--font-serif)', fontSize: 11.5 }}>{c.cap}</td>
              </tr>
            ))}
            {/* Average row */}
            <tr style={{ background: 'var(--bca-cream)' }}>
              <td style={{ padding: '7px 8px 7px 0' }}></td>
              <td style={{ padding: '7px 8px 7px 0', color: 'var(--bca-charcoal)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: 9 }}>Average</td>
              <td></td><td></td>
              <td style={{ padding: '7px 8px', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>44,690</td>
              <td style={{ padding: '7px 8px', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>$9,816,000</td>
              <td style={{ padding: '7px 8px', textAlign: 'right', color: 'var(--bca-forest)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>$220</td>
              <td style={{ padding: '7px 8px', textAlign: 'right', color: 'var(--bca-gold)', fontWeight: 700, fontFamily: 'var(--font-serif)', fontSize: 11.5 }}>7.02%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </StandardPage>
  );
}

// =============================================================
// CONFIDENTIALITY DISCLOSURE — text-only page
// =============================================================
function ConfidentialityPage({ deal, address, total }) {
  return (
    <StandardPage chapter="Confidentiality Disclosure" address={address} pageno={13} total={total} label="08 Confidentiality">
      <SectionTitle
        eyebrow="Important Notice"
        regular="Confidentiality &"
        stress="Disclosure"
      />

      <div style={{
        flex: 1, paddingTop: 8,
        columnCount: 2, columnGap: 32, columnRule: '1px solid var(--rule-faint)',
      }}>
        <div className="prose" style={{ fontSize: 10, lineHeight: 1.65 }}>
          <p>This Offering Memorandum is being delivered solely for the purpose of evaluating the property described herein. It is not to be reproduced, in whole or in part, and is not to be distributed to any party other than the recipient and its authorized advisors without the prior written consent of Bryant Capital Advisors and the Owner. By receiving this memorandum, the recipient agrees to return it promptly upon request and to keep its contents confidential.</p>

          <p>The information contained herein has been compiled from sources believed to be reliable, including the Owner's records, third-party market research, and publicly available data. While Bryant Capital Advisors has no reason to doubt its accuracy, no representation or warranty, express or implied, is made by Bryant Capital Advisors, the Owner, or their respective affiliates as to the accuracy or completeness of the information.</p>

          <p>Pro forma figures, cash flow projections, and other forward-looking statements are based on assumptions that, while believed to be reasonable, are subject to change without notice. Actual results may differ materially. Prospective purchasers should conduct their own underwriting, including independent verification of all assumptions, and consult their own legal, tax, accounting, and financial advisors.</p>

          <p>The Owner expressly reserves the right, at its sole discretion, to reject any offer to purchase the property, to terminate negotiations with any party at any time, and to withdraw the property from the market without notice. No offer, agreement, or commitment shall be deemed to exist unless and until a definitive purchase agreement is executed by the Owner and a qualified purchaser.</p>

          <p>This memorandum does not constitute an offer to sell or a solicitation of an offer to buy any security. The property is being offered for sale as a real estate transaction. Tax, legal, environmental, and engineering matters are the responsibility of each prospective purchaser to investigate independently.</p>

          <p>By retaining or reviewing this Offering Memorandum, the recipient acknowledges and agrees to the terms set forth herein. All inquiries regarding the property, including requests for additional diligence materials, should be directed exclusively to Bryant Capital Advisors.</p>
        </div>
      </div>

      {/* Bottom acknowledgment strip */}
      <div style={{
        marginTop: 12, paddingTop: 12,
        borderTop: '2px solid var(--bca-gold)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 11, color: 'var(--bca-charcoal)' }}>
          All inquiries should be directed to Bryant Capital Advisors.
        </div>
        <div className="data-label" style={{ fontSize: 9 }}>© Bryant Capital Advisors</div>
      </div>
    </StandardPage>
  );
}

Object.assign(window, { FinancialAnalysisPage, ComparativeSummaryPage, ConfidentialityPage });
