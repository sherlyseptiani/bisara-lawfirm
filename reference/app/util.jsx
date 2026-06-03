/* Shared: scroll-reveal, animated counter, hover-tilt
   Robust against offscreen/throttled render contexts (IO suspended, rAF/transitions frozen)
   while preserving real animation in a live browser tab. */
const { useState: useS2, useEffect: useE2, useRef: useR2 } = React;

const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const inViewport = (el, margin = 0.94) => {
  const r = el.getBoundingClientRect();
  return r.top < (window.innerHeight * margin) && r.bottom > -40;
};

function Reveal({ children, className='', delay, as='div', ...rest }){
  const ref = useR2(null);
  useE2(() => {
    const el = ref.current; if (!el) return;
    const show = () => el.classList.add('in');
    const showInstant = () => {
      el.style.transition = 'none';
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.classList.add('in');
      requestAnimationFrame(() => { el.style.transition = ''; });
    };
    if (REDUCED){ showInstant(); return; }

    let settled = false;
    const ensure = () => {
      if (settled || !inViewport(el)) return;
      settled = true;
      show(); // animate (real browser tab)
      // If transitions are frozen (offscreen/throttled render), opacity stays 0 — snap it visible.
      setTimeout(() => { if (parseFloat(getComputedStyle(el).opacity) < 0.05) showInstant(); }, 280);
      cleanup();
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) ensure(); },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    const onMove = () => ensure();
    window.addEventListener('scroll', onMove, { passive:true });
    window.addEventListener('resize', onMove, { passive:true });
    // Poll as a last resort: scroll/IO can be suspended in offscreen render contexts.
    let polls = 0;
    const iv = setInterval(() => { ensure(); if (settled || ++polls > 45) clearInterval(iv); }, 160);

    function cleanup(){
      io.disconnect();
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('resize', onMove);
      clearInterval(iv);
    }
    return cleanup;
  }, []);
  const Tag = as;
  const dCls = delay ? ` d${delay}` : '';
  return <Tag ref={ref} className={`reveal${dCls} ${className}`} {...rest}>{children}</Tag>;
}

function Counter({ value, prefix='', suffix='', dur=1600 }){
  const ref = useR2(null);
  const [n, setN] = useS2(0);
  const started = useR2(false);
  const progressed = useR2(false);
  useE2(() => {
    const el = ref.current; if (!el) return;
    const snap = () => { setN(value); };
    if (REDUCED){ snap(); return; }

    const run = () => {
      if (started.current || !inViewport(el)) return;
      started.current = true;
      const start = performance.now();
      const ease = t => 1 - Math.pow(1 - t, 3);
      const tick = (now) => {
        progressed.current = true;
        const t = Math.min(1, (now - start) / dur);
        setN(value * ease(t));
        if (t < 1) requestAnimationFrame(tick); else setN(value);
      };
      requestAnimationFrame(tick);
      // If rAF is paused (offscreen/throttled), snap to the final value.
      setTimeout(() => { if (!progressed.current) setN(value); }, 450);
      cleanup();
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) run(); }, { threshold: 0.4 });
    io.observe(el);
    const onMove = () => run();
    window.addEventListener('scroll', onMove, { passive:true });
    window.addEventListener('resize', onMove, { passive:true });
    let polls = 0;
    const iv = setInterval(() => { run(); if (started.current || ++polls > 45) clearInterval(iv); }, 160);

    function cleanup(){
      io.disconnect();
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('resize', onMove);
      clearInterval(iv);
    }
    return cleanup;
  }, [value, dur]);
  const display = Number.isInteger(value) ? Math.round(n) : n.toFixed(1);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

function useTilt(max = 7){
  const ref = useR2(null);
  useE2(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia('(hover: none)').matches) return;
    let raf = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateY(${(px-.5)*max*2}deg) rotateX(${-(py-.5)*max*2}deg) translateY(-6px)`;
        const glow = el.querySelector('.glow');
        if (glow){ glow.style.setProperty('--mx', px*100+'%'); glow.style.setProperty('--my', py*100+'%'); }
      });
    };
    const leave = () => { cancelAnimationFrame(raf); el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [max]);
  return ref;
}

Object.assign(window, { Reveal, Counter, useTilt });
