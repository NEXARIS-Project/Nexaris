"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const introKey = "nexaris-brand-intro-seen";
const introDuration = 820;

function wasSeen() {
  try {
    return window.sessionStorage.getItem(introKey) === "true";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(introKey, "true");
  } catch {
    // The intro remains dismissible and only lives for this mounted page.
  }
}

export function BrandPreloader() {
  const [visible, setVisible] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markSeen();
      return;
    }
    if (wasSeen()) return;

    const shell = document.getElementById("site-shell");
    const wasInert = shell?.inert ?? false;
    const previousFocus = document.activeElement;
    const restoreShell = () => {
      if (shell) shell.inert = wasInert;
      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    };

    setVisible(true);
    if (shell) shell.inert = true;
    const timer = window.setTimeout(() => {
      markSeen();
      setVisible(false);
      restoreShell();
    }, introDuration);

    return () => {
      window.clearTimeout(timer);
      restoreShell();
    };
  }, []);

  useEffect(() => {
    if (visible) skipRef.current?.focus({ preventScroll: true });
  }, [visible]);

  function skipIntro() {
    markSeen();
    setVisible(false);
    const shell = document.getElementById("site-shell");
    if (shell) shell.inert = false;
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLElement>("#site-shell a[href='/']")?.focus({
        preventScroll: true,
      });
    });
  }

  if (!visible) return null;

  return (
    <div
      className="brand-preloader"
      data-testid="brand-preloader"
      role="group"
      aria-label="Introducción de marca NEXARIS"
    >
      <div className="preloader-center">
        <span className="preloader-index">N / 01</span>
        <div className="preloader-rule" aria-hidden="true">
          <span />
        </div>
        <Image
          className="preloader-lockup"
          src="/brand/lockups/nexaris-horizontal-white-1400w.png"
          alt=""
          width={280}
          height={51}
          sizes="(max-width: 480px) 190px, 230px"
        />
        <p>ESTRATEGIA / DISEÑO / TECNOLOGÍA</p>
      </div>
      <button
        ref={skipRef}
        type="button"
        className="preloader-skip"
        onClick={skipIntro}
      >
        Omitir presentación <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
