/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakText, TweakColor, TweakRadio,
   CoverPage, TOCPage, BackCoverPage, OfferingSummaryPage, InvestmentHighlightsPage, MarketOverviewPage,
   FinancialAnalysisPage, ComparativeSummaryPage, ConfidentialityPage */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dealRegular": "Lochmere",
  "dealStress": "Pavilion",
  "tagline": "A daily-needs retail asset on Charlotte's most active trade corridor.",
  "assetClass": "Multi-Tenant Retail",
  "address": "8420 S. Tryon Street",
  "city": "Charlotte, NC",
  "year": "2026",
  "showTOC": true,
  "coverStyle": "photo"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const deal = {
    name: `${tweaks.dealRegular} ${tweaks.dealStress}`,
    regular: tweaks.dealRegular,
    stress: tweaks.dealStress,
    fullAddress: `${tweaks.address}, ${tweaks.city}`,
    assetType: 'Multi-Tenant Daily-Needs Retail Center',
    sf: 41850,
    parcelAcres: 4.6,
    year: '2008 / Reno 2023',
    occ: '94.2%',
    price: '$8.95M',
    capRate: '6.93%',
    noi: '$620,325',
    psf: '$214',
  };

  const address = tweaks.address.toUpperCase();
  const city = tweaks.city;
  const total = tweaks.showTOC ? 9 : 8;

  const contacts = [
    { name: 'Andrew Bryant', role: 'Managing Principal', email: 'andrew@bryantca.com', phone: '(919) 555-0181' },
    { name: 'Carolyn Hayes', role: 'Director, Capital Markets', email: 'carolyn@bryantca.com', phone: '(704) 555-0144' },
  ];

  return (
    <React.Fragment>
      <div className="workspace">
        <CoverPage deal={deal} address={tweaks.address} city={city} year={tweaks.year} total={total} tagline={tweaks.tagline} assetClass={tweaks.assetClass} />
        {tweaks.showTOC && <TOCPage address={address} total={total} />}
        <OfferingSummaryPage deal={deal} address={address} city={city} total={total} />
        <InvestmentHighlightsPage deal={deal} address={address} city={city} total={total} />
        <MarketOverviewPage deal={deal} address={address} city={city} total={total} />
        <FinancialAnalysisPage deal={deal} address={address} total={total} />
        <ComparativeSummaryPage deal={deal} address={address} total={total} />
        <ConfidentialityPage deal={deal} address={address} total={total} />
        <BackCoverPage deal={deal} address={address} city={city} year={tweaks.year} total={total} contacts={contacts} />
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Deal">
          <TweakText label="Headline · regular" value={tweaks.dealRegular} onChange={(v) => setTweak('dealRegular', v)} />
          <TweakText label="Headline · stress (italic gold)" value={tweaks.dealStress} onChange={(v) => setTweak('dealStress', v)} />
          <TweakText label="Tagline" value={tweaks.tagline} onChange={(v) => setTweak('tagline', v)} />
          <TweakText label="Asset Class" value={tweaks.assetClass} onChange={(v) => setTweak('assetClass', v)} />
          <TweakText label="Address" value={tweaks.address} onChange={(v) => setTweak('address', v)} />
          <TweakText label="City, State" value={tweaks.city} onChange={(v) => setTweak('city', v)} />
          <TweakText label="Year" value={tweaks.year} onChange={(v) => setTweak('year', v)} />
        </TweakSection>
        <TweakSection title="Document">
          <TweakRadio
            label="Include Table of Contents"
            value={tweaks.showTOC ? 'yes' : 'no'}
            onChange={(v) => setTweak('showTOC', v === 'yes')}
            options={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]}
          />
        </TweakSection>
        <TweakSection title="Print">
          <div style={{ fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.7)' }}>
            Use your browser's <strong>Print → Save as PDF</strong> to export. Page size is 8.5 × 11 portrait; margins are baked into each page.
          </div>
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
