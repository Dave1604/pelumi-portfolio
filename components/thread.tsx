"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Pt = { x: number; y: number };

// Catmull-Rom through the anchors, written out as cubic Béziers (tension 1/6)
// so the line bends into and out of each node instead of cornering.
function pathFrom(p: Pt[]) {
  let d = `M ${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${
      p2.x - (p3.x - p1.x) / 6
    } ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return d;
}

const SAMPLES = 600;
// Where on the screen the reader's eye sits. The trail is drawn down to this
// line, and a node counts as reached once it has crossed it.
const EYE = 0.62;

// One ember line drawn down the page's gutter as it is read. It leaves the
// hero, threads the case-study and principle nodes, and lands on the message
// box. Nothing in the DOM moves: the page scrolls natively and the drawing is
// the story. Anchors are any [data-thread] element inside <main>; the element
// (or its [data-thread-scope] ancestor) gets .is-reached as the line passes.
export function Thread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    const track = trackRef.current;
    const trail = trailRef.current;
    const host = svg?.parentElement;
    if (!svg || !track || !trail || !host) return;

    let total = 0;
    let sampleY = new Float32Array(0);
    let anchors: { scope: Element; y: number }[] = [];
    let raf = 0;

    const draw = () => {
      raf = 0;
      const eye = window.innerHeight * EYE - host.getBoundingClientRect().top;
      for (const a of anchors) {
        a.scope.classList.toggle("is-reached", reduced || a.y <= eye);
      }
      if (!total) return;
      let i = SAMPLES;
      if (!reduced) {
        i = 0;
        while (i < SAMPLES && sampleY[i + 1] <= eye) i++;
      }
      trail.style.strokeDashoffset = `${total - (total * i) / SAMPLES}`;
    };

    const layout = () => {
      const hostRect = host.getBoundingClientRect();
      const pts: Pt[] = [];
      anchors = [];
      for (const el of host.querySelectorAll<HTMLElement>("[data-thread]")) {
        const r = el.getBoundingClientRect();
        const kind = el.dataset.thread;
        const x =
          (kind === "start" || kind === "end" ? r.left : r.left + r.width / 2) -
          hostRect.left;
        const y =
          (kind === "start"
            ? r.bottom + 8
            : kind === "end"
              ? r.top + 28
              : r.top + r.height / 2) - hostRect.top;
        pts.push({ x, y });
        anchors.push({ scope: el.closest("[data-thread-scope]") ?? el, y });
      }
      if (pts.length < 2) return;
      svg.setAttribute("viewBox", `0 0 ${hostRect.width} ${hostRect.height}`);
      const d = pathFrom(pts);
      track.setAttribute("d", d);
      trail.setAttribute("d", d);
      total = trail.getTotalLength();
      trail.style.strokeDasharray = `${total}`;
      sampleY = new Float32Array(SAMPLES + 1);
      for (let i = 0; i <= SAMPLES; i++) {
        sampleY[i] = trail.getPointAtLength((total * i) / SAMPLES).y;
      }
      draw();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(host);
    document.fonts?.ready.then(layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      preserveAspectRatio="none"
      className="pointer-events-none invisible absolute inset-0 h-full w-full md:visible"
    >
      <path
        ref={trackRef}
        className="stroke-mute"
        fill="none"
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path
        ref={trailRef}
        className="stroke-accent"
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
