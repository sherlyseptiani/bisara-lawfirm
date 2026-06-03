/* Nav — cross-page links, active state, theme toggle, frost-on-scroll */
const { useState, useEffect, useRef } = React;

function useScrolled(threshold = 40){
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > threshold);
    on(); window.addEventListener('scroll', on, { passive:true });
    return () => window.removeEventListener('scroll', on);
  }, [threshold]);
  return s;
}

function Nav({ active, theme, toggleTheme, overHero }){
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const frosted = scrolled || !overHero;       // inner pages are frosted from the top
  const light = overHero && !scrolled;          // sitting over the dark video
  return (
    <React.Fragment>
      <nav className={"nav" + (frosted ? " scrolled" : "") + (light ? " over-hero" : "")}>
        <div className="nav-inner">
          <a href={HOME_HREF} className="brand" aria-label="Bisara and Co. Advocates — home">
            Bisara<span className="amp">&amp;</span>Co.<small>Advocates</small>
          </a>
          <div className="nav-links">
            {NAV.map(n => (
              <a key={n.id} href={n.href} className={active === n.id ? "is-active" : ""}>{n.label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle colour theme">
              {theme === 'dark' ? I.sun : I.moon}
            </button>
            <a href="contact.html" className="btn btn-primary nav-cta">Request counsel</a>
            <button className="burger" onClick={() => setOpen(o=>!o)} aria-label="Menu">{open ? I.close : I.menu}</button>
          </div>
        </div>
      </nav>
      <div className={"m-menu" + (open ? " open" : "")} onClick={()=>setOpen(false)}>
        <div className="m-menu-panel glass" onClick={e=>e.stopPropagation()}>
          {NAV.map(n => <a key={n.id} href={n.href} className={active === n.id ? "is-active" : ""}>{n.label}</a>)}
          <a href="contact.html" className="btn btn-primary" style={{marginTop:8}}>Request counsel</a>
        </div>
      </div>
    </React.Fragment>
  );
}

window.Nav = Nav;
window.useScrolled = useScrolled;
