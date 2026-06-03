/* PageShell — theme management + Nav + Footer for every page.
   Usage at the end of a page script:
     mountPage(<Home/>, { active: null, overHero: true });
     mountPage(<FirmPage/>, { active: 'firm' });
*/
const { useState: useShS, useEffect: useShE } = React;

function PageShell({ active = null, overHero = false, children }){
  const [theme, setTheme] = useShS(() => document.documentElement.getAttribute('data-theme') || 'dark');
  useShE(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('bisara-theme', theme); } catch(e){}
  }, [theme]);
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  return (
    <React.Fragment>
      <Nav active={active} theme={theme} toggleTheme={toggleTheme} overHero={overHero} />
      <main className={"app" + (overHero ? "" : " has-pagetop")}>
        {children}
        <Footer />
      </main>
    </React.Fragment>
  );
}

function mountPage(node, opts = {}){
  ReactDOM.createRoot(document.getElementById('root')).render(
    <PageShell {...opts}>{node}</PageShell>
  );
}

Object.assign(window, { PageShell, mountPage });
