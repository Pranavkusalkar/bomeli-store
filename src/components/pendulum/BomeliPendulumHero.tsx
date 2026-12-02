"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createBomeliPendulum, type BomeliPendulumOptions } from "./BomeliPendulumEngine";
import "./pendulum.css";

interface Props extends BomeliPendulumOptions {
  className?: string;
  children?: ReactNode;
}

const getQText = (q: { text: string } | string) => (typeof q === "string" ? q : q.text);

export function BomeliPendulumHero({ className, children, ...options }: Props) {
  const ref = useRef<HTMLElement>(null);
  const engine = useRef<any>(null);
  const [first] = useState(options);
  const latest = useRef(options);

  useEffect(() => {
    if (!ref.current) return;
    const p = createBomeliPendulum(ref.current, latest.current);
    engine.current = p;
    return () => {
      p.destroy();
      engine.current = null;
    };
  }, []);

  const key = JSON.stringify(options);
  useEffect(() => {
    latest.current = options;
    engine.current?.update(options);
  }, [key]);

  const initialQuestions = first.questions || [{ text: "Ready for a Fresh Start?", link: "#product" }];
  const initialAnswer = first.answer || "Meet BOMELI.";

  return (
    <section
      ref={ref}
      className={`pd-bomeli ${first.wipe ? "pd-bomeli-wipe-on" : ""} ${className || ""}`}
    >
      <div className="pd-bomeli-wipe" aria-hidden="true" />
      <div className="pd-bomeli-glow" aria-hidden="true" />

      {/* Screen reader semantic heading */}
      <h1 className="pd-bomeli-sr" data-sr>
        {`${initialQuestions.map(getQText).join(" ")} ${initialAnswer}`}
      </h1>

      {/* Wiping Text Headlines */}
      <div className="pd-bomeli-lines" aria-hidden="true">
        <p className="pd-bomeli-line pd-bomeli-q">
          <span data-q>{getQText(initialQuestions[0])}</span>
        </p>
        <p className="pd-bomeli-line pd-bomeli-a">
          <span data-a>{initialAnswer}</span>
        </p>
      </div>

      <a className="pd-bomeli-hit" href={first.answerLink || "#product"} aria-label={initialAnswer} />
      
      {/* Dynamic 3D shadow under the swinging bottle */}
      <div className="pd-bomeli-shadow" aria-hidden="true" />
      
      {/* Cord SVG with champagne gold accent knot */}
      <svg className="pd-bomeli-cord" aria-hidden="true">
        <line />
        <circle r="4.0" />
      </svg>
      
      {/* Three.js canvas with 3D BOMELI Face Wash */}
      <canvas className="pd-bomeli-gl" aria-hidden="true" />
      
      {/* Interactive grab hit-target */}
      <span className="pd-bomeli-grab" aria-hidden="true" />
      
      {children ? <div className="pd-bomeli-foot">{children}</div> : null}
    </section>
  );
}
