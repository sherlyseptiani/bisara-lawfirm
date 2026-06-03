/* Hero with Mux HLS video background */
const { useEffect: useHE, useRef: useHR, useState: useHS } = React;

function Hero(){
  const videoRef = useHR(null);
  const [muted, setMuted] = useHS(true);
  const [ready, setReady] = useHS(false);

  useEffect(() => {
    const v = videoRef.current; if (!v) return;
    let hls;
    const startNative = () => { v.src = MUX_HLS; };
    if (v.canPlayType('application/vnd.apple.mpegurl')){
      startNative();
    } else if (window.Hls && window.Hls.isSupported()){
      hls = new window.Hls({ enableWorker:true, lowLatencyMode:false });
      hls.loadSource(MUX_HLS);
      hls.attachMedia(v);
    } else {
      startNative();
    }
    const onCanPlay = () => { setReady(true); v.play().catch(()=>{}); };
    v.addEventListener('loadeddata', onCanPlay);
    v.addEventListener('canplay', onCanPlay);
    return () => {
      v.removeEventListener('loadeddata', onCanPlay);
      v.removeEventListener('canplay', onCanPlay);
      if (hls) hls.destroy();
    };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current; if (!v) return;
    v.muted = !v.muted; setMuted(v.muted);
    if (!v.muted) v.play().catch(()=>{});
  };

  const go = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior:'smooth' });
  };

  return (
    <header className="hero" id="top">
      <div className="hero-media">
        <div className="poster" style={{ backgroundImage:`url(${MUX_POSTER})`, opacity: ready ? 0 : 1, transition:'opacity .8s ease' }} />
        <video ref={videoRef} muted={muted} loop playsInline autoPlay preload="auto" poster={MUX_POSTER} aria-hidden="true" />
      </div>
      <div className="hero-veil" />
      <div className="hero-veil tint" />

      <div className="hero-content">
        <div className="hero-grid">
          <div className="reveal in" style={{maxWidth:'min(960px, 100%)'}}>
            <span className="eyebrow" style={{marginBottom:'1.5rem', display:'inline-flex'}}>Advocates &amp; Counsel · {FIRM.city.split(',')[0]}</span>
            <h1 className="display hero-title">
              Counsel that <em>commands</em> the room.
            </h1>
            <p className="hero-sub">
              A Jakarta advocacy firm for the matters that cannot be lost.
            </p>
            <div className="hero-actions">
              <a href="contact.html" className="btn btn-primary">Request counsel <span className="arr">{I.arrow}</span></a>
              <a href="practice.html" className="btn btn-ghost">Our practice</a>
            </div>
          </div>
        </div>
      </div>

      <button className="mute-btn" onClick={toggleMute} aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}>
        {muted ? I.volOff : I.volOn}
      </button>
      <a href="#intro" onClick={go('intro')} className="scroll-cue" aria-label="Scroll down">
        <span className="dot" />
        Scroll
      </a>
    </header>
  );
}

window.Hero = Hero;
