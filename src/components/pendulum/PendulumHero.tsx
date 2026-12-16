"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPendulum, type PendulumOptions } from "@/lib/pendulum/engine";
import "@/lib/pendulum/pendulum.css";

type Props = PendulumOptions & {
  font?: string;
  tracking?: string;
  className?: string;
  children?: ReactNode;
};

const text = (q: PendulumOptions["questions"] extends (infer U)[] ? U : never) =>
  typeof q === "string" ? q : q?.text;

export function PendulumHero({ font, tracking, className, children, ...options }: Props) {
  const ref = useRef<HTMLElement>(null);
  const engine = useRef<any>(null);
  const [first] = useState(options);
  const latest = useRef(options);

  useEffect(() => {
    if (!ref.current) return;
    const p = createPendulum(ref.current, latest.current);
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

  const questions = first.questions || [{ text: "READY FOR A FRESH START?", link: "#product-details" }];
  const answer = first.answer || "WE GOT YOU.";

  return (
    <section
      ref={ref}
      className={`pd pd-upper${first.wipe ? " pd-wipe-on" : ""}${className ? ` ${className}` : ""}`}
      style={
        {
          ...(font ? { "--pd-font": font } : {}),
          ...(tracking ? { "--pd-track": tracking } : {}),
        } as React.CSSProperties
      }
    >
      <div className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />
      
      {/* Screen reader heading */}
      <h1 className="pd-sr" data-sr>{`${questions.map(text).join(" ")} ${answer}`}</h1>
      
      {/* Dynamic wiping lines */}
      <div className="pd-lines" aria-hidden="true">
        <p className="pd-line pd-q">
          <span data-q>{text(questions[0])}</span>
        </p>
        <p className="pd-line pd-a">
          <span data-a>{answer}</span>
        </p>
      </div>

      <a className="pd-hit" href={first.answerLink || "#product-details"} aria-label={answer} />
      <div className="pd-shadow" aria-hidden="true" />
      
      {/* The authentic cord & knot */}
      <svg className="pd-cord" aria-hidden="true">
        <line />
        <circle r="3.4" />
      </svg>
      
      {/* The authentic 3D beveled tile canvas */}
      <canvas className="pd-gl" aria-hidden="true" />
      
      {/* Grab hit-target for throwing the pendulum */}
      <span className="pd-grab" aria-hidden="true" />
      
      {children ? <div className="pd-foot">{children}</div> : null}
    </section>
  );
}
