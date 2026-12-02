"use client";

import { useEffect, useRef, type PointerEvent } from "react";

const AXIS_SLOP = 8; // px before a touch counts as sideways or up-and-down
const MIN_DISTANCE = 0.22; // of the stage width
const MIN_SPEED = 0.35; // px per ms: a quick flick counts at any distance
const EXIT_MS = 160;

type Drag = { id: number; x: number; y: number; at: number; sideways: boolean };

/**
 * Sideways swipes on a touch screen. The stage follows the finger, then either
 * leaves in that direction and calls `onSwipe`, or settles back.
 *
 * It steps aside for a second finger (pinch), for a page that is already
 * zoomed in (the finger is panning), for vertical movement, and for a video
 * (its seek bar needs the same gesture). A mouse is ignored.
 *
 * Spread `handlers` on the touch area, put `stageRef` on its direct child that
 * should move, and give the area `touch-action: pan-y pinch-zoom`.
 */
export function useSwipe(onSwipe: (direction: 1 | -1) => void) {
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const leaving = useRef(false);

  // Once someone has pinched in, give sideways panning back to the browser.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const onResize = () => {
      const area = stageRef.current?.parentElement;
      if (area) area.style.touchAction = viewport.scale > 1.01 ? "auto" : "";
    };
    viewport.addEventListener("resize", onResize);
    return () => viewport.removeEventListener("resize", onResize);
  }, []);

  const move = (x: number, ms = 0) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.transition = ms
      ? `transform ${ms}ms cubic-bezier(0.23, 1, 0.32, 1)`
      : "none";
    stage.style.transform = x ? `translate3d(${x}px, 0, 0)` : "";
  };

  const settle = () => {
    if (drag.current?.sideways) move(0, 220);
    drag.current = null;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" || leaving.current) return;
    if (drag.current) return settle(); // a second finger: this is a pinch
    if (e.target instanceof HTMLVideoElement) return;
    if ((window.visualViewport?.scale ?? 1) > 1.01) return;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      at: e.timeStamp,
      sideways: false,
    };
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.sideways) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < AXIS_SLOP) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      d.sideways = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    move(dx);
  };

  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const width = stageRef.current?.offsetWidth ?? window.innerWidth;
    const speed = Math.abs(dx) / Math.max(1, e.timeStamp - d.at);
    if (!d.sideways || (Math.abs(dx) < width * MIN_DISTANCE && speed < MIN_SPEED)) {
      return settle();
    }

    drag.current = null;
    const direction = dx < 0 ? 1 : -1;
    const finish = () => {
      leaving.current = false;
      move(0);
      onSwipe(direction);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return finish();
    }
    leaving.current = true;
    move(-direction * width, EXIT_MS);
    window.setTimeout(finish, EXIT_MS);
  };

  return {
    stageRef,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: settle },
  };
}
