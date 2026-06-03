/* Firm (About) page */

function FirmAbout(){
  return (
    <section className="section-pad" style={{paddingTop:'clamp(20px,3vw,40px)'}}>
      <div className="wrap about-grid">
        <Reveal className="about-copy">
          <h2 className="h2">
            A boutique built for <span className="serif-em">consequential</span> matters.
          </h2>
          <p className="lede" style={{marginTop:24}}>
            Founded in Jakarta in 1999, we act for founders, boards, banks and the families behind them —
            when the stakes are high and the margin for error is none.
          </p>
          <div className="about-lead-list">
            {[
              {ic:I.scale, b:"Advocacy first.", t:"Courtroom lawyers at heart — every matter is built to withstand a fight."},
              {ic:I.globe, b:"Cross-border fluency.", t:"Indonesian law, international standards, a network reaching Singapore and beyond."},
              {ic:I.shield, b:"Absolute discretion.", t:"Sensitive matters handled quietly, with partner-level confidentiality throughout."},
            ].map((r,i)=>(
              <div className="row" key={i}>
                <span className="ic">{r.ic}</span>
                <p style={{color:'var(--ink-dim)'}}><b style={{color:'var(--ink)'}}>{r.b}</b> {r.t}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={2}>
          <div className="about-figure glass">
            <div className="ph"><span>firm portrait — office / Jakarta skyline</span></div>
            <div className="about-stat-float glass">
              <div className="v">Est. 1999</div>
              <div className="faint" style={{fontSize:'.86rem', marginTop:2}}>Two decades at the Jakarta bar</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Commitments(){
  return (
    <section className="section-pad" style={{paddingTop:0}}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Why Bisara</span>
          <h2 className="h2" style={{marginTop:18}}>Commitments that do not bend.</h2>
        </Reveal>
        <div className="why-grid">
          {WHY.map((w,i)=>(
            <Reveal key={i} delay={(i%2)+1}>
              <div className="why-card glass">
                <div className="num">0{i+1}</div>
                <div>
                  <h3 className="h3">{w.k}</h3>
                  <p>{w.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FirmPage(){
  return (
    <React.Fragment>
      <PageHead eyebrow="The Firm" title={<React.Fragment>Quiet counsel, <span className="serif-em">decisive</span> advocacy.</React.Fragment>}
        lede="A Jakarta advocacy firm representing clients in the matters that define them." />
      <FirmAbout />
      <Commitments />
      <CtaBand />
    </React.Fragment>
  );
}

mountPage(<FirmPage />, { active: 'firm' });
