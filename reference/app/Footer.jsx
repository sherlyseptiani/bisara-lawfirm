/* Shared footer */
function Footer(){
  return (
    <footer className="footer">
      <div className="wrap">
        <hr className="rule" style={{marginBottom:'clamp(48px,6vw,80px)'}} />
        <div className="footer-top">
          <div className="footer-col lead">
            <a href={HOME_HREF} className="brand" style={{fontSize:'1.7rem'}}>Bisara<span className="amp">&amp;</span>Co.<small>Advocates</small></a>
            <p className="footer-blurb">Advocates &amp; legal counsel. Partner-led representation for consequential matters across Indonesia and the region.</p>
          </div>
          <div className="footer-col">
            <h4>Navigate</h4>
            {NAV.map(n => <a key={n.id} href={n.href}>{n.label}</a>)}
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={"tel:"+FIRM.phone.replace(/\s/g,'')}>{FIRM.phone}</a>
            <a href={"mailto:"+FIRM.email}>{FIRM.email}</a>
            <p>{FIRM.city}</p>
            <p>{FIRM.hours}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {FIRM.full}. All rights reserved.</span>
          <span className="dot-sep">
            <a href="#" onClick={e=>e.preventDefault()}>Privacy</a>
            <a href="#" onClick={e=>e.preventDefault()}>Terms</a>
            <a href="#" onClick={e=>e.preventDefault()}>Disclaimer</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
