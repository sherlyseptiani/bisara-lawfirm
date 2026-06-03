'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Icons } from './Icons';
import content from '@/content.json';

const MUX_HLS = `https://stream.mux.com/${content.hero.video.muxId}.m3u8`;
const MUX_POSTER = `https://image.mux.com/${content.hero.video.muxId}/thumbnail.jpg?time=${content.hero.video.posterTime}&width=1920&height=1080&fit_mode=smartcrop`;

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let hls: any;

    const initHls = async () => {
      if (v.canPlayType('application/vnd.apple.mpegurl')) {
        v.src = MUX_HLS;
      } else {
        const Hls = (await import('hls.js')).default;
        if (Hls.isSupported()) {
          hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
            startLevel: 2,
            capLevelToPlayerSize: false,
            maxMaxBufferLength: 60,
            maxBufferLength: 30,
            maxBufferSize: 60 * 1000 * 1000,
          });
          hls.loadSource(MUX_HLS);
          hls.attachMedia(v);
        } else {
          v.src = MUX_HLS;
        }
      }
    };

    initHls();

    const onCanPlay = () => {
      setReady(true);
      v.play().catch(() => {});
    };

    v.addEventListener('loadeddata', onCanPlay);
    v.addEventListener('canplay', onCanPlay);

    return () => {
      v.removeEventListener('loadeddata', onCanPlay);
      v.removeEventListener('canplay', onCanPlay);
      if (hls) hls.destroy();
    };
  }, []);

  const titleParts = content.hero.title.split(content.hero.emphasizedWord);

  return (
    <header className="hero" id="top">
      <div className="hero-media">
        <div
          className="poster"
          style={{
            backgroundImage: `url(${MUX_POSTER})`,
            opacity: ready ? 0 : 1,
            transition: 'opacity .8s ease',
          }}
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={MUX_POSTER}
          aria-hidden="true"
        />
      </div>
      <div className="hero-veil" />
      <div className="hero-veil tint" />

      <div className="hero-content">
        <div className="hero-grid">
          <div className="reveal in" style={{ maxWidth: 'min(960px, 100%)' }}>
            <span className="eyebrow" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
              {content.hero.eyebrow}
            </span>
            <h1 className="display hero-title">
              {titleParts[0]}
              <em>{content.hero.emphasizedWord}</em>
              {titleParts[1]}
            </h1>
            <p className="hero-sub">{content.hero.subtitle}</p>
            <div className="hero-actions">
              <Link href="/contact/" className="btn btn-primary">
                {content.hero.primaryCta} <span className="arr">{Icons.arrow}</span>
              </Link>
              <Link href="/practice/" className="btn btn-ghost">
                {content.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>

    </header>
  );
}
