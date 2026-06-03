/* Counsel (Team) page */

function CounselPage(){
  return (
    <React.Fragment>
      <PageHead eyebrow="Counsel" title={<React.Fragment>Senior lawyers, <span className="serif-em">on every matter.</span></React.Fragment>}
        lede="You retain partners, not just a name on the door. Meet the people who will argue your case." />
      <section className="section-pad" style={{paddingTop:'clamp(8px,2vw,28px)'}}>
        <div className="wrap">
          <div className="team-grid roomy">
            {TEAM.map((t,i)=>(
              <Reveal key={i} delay={(i%2)+1}>
                <article className="t-card glass">
                  <div className="t-avatar">{t.initials}</div>
                  <h3>{t.name}</h3>
                  <div className="role">{t.role}</div>
                  <div className="focus">{t.focus}</div>
                  <div className="bar">{t.bar}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </React.Fragment>
  );
}

mountPage(<CounselPage />, { active: 'counsel' });
