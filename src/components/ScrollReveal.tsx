"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  waitForIntro?: boolean;
};

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 700,
  variant = "up",
  waitForIntro = false,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    element.dataset.revealReady = "true";
    let introFinished =
      !waitForIntro ||
      !document.querySelector('[data-intro-active="true"]');
    let isIntersecting = false;

    const revealWhenReady = () => {
      if (introFinished && isIntersecting) {
        setRevealed(true);
      }
    };

    const onIntroComplete = () => {
      introFinished = true;
      revealWhenReady();
    };

    if (!introFinished) {
      window.addEventListener("portfolio-intro-complete", onIntroComplete);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          revealWhenReady();
        } else {
          setRevealed(false);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio-intro-complete", onIntroComplete);
    };
  }, [waitForIntro]);

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal scroll-reveal--${variant} ${className}`}
      data-revealed={revealed}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}
