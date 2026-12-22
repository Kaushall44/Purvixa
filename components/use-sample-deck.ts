"use client";

import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from "react";

type Drag = { id: number; x: number; y: number; width: number; still: boolean };
const desktopQuery = "(min-width: 1024px)";
const reducedMotion = "(prefers-reduced-motion: reduce)";

type Shuffle = ReturnType<typeof shuffle>;
const duration = 410;
const swap = .43;
const easeOut = "cubic-bezier(.2,.75,.28,1)";

function pose(x: number, scale: number, angle = 0, y = 0) {
  return `translate3d(${x}%, ${y}%, 0) rotate(${angle}deg) scale(${scale})`;
}

// The browser can interpolate these transforms without recalculating the
// styles of every label and illustration inside the deck on each frame.
function shuffle(track: HTMLElement, from: number, to: number) {
  const cards = Array.from(track.querySelectorAll<HTMLElement>(".sample-card"));
  const wide = window.matchMedia(desktopQuery).matches;
  const forward = to > from;
  const animations: Animation[] = [];
  const timing = { duration, fill: "both" as const };
  const depth = (index: number, front: number) => (index - front + cards.length) % cards.length;
  const resting = (position: number) => {
    const layer = Math.min(2, position);
    return pose(wide ? layer * 26 : 0, 1 - layer * (wide ? .125 : .06));
  };

  function animate(el: Element, frames: Keyframe[]) {
    animations.push(el.animate(frames, timing));
  }

  cards.forEach((card, index) => {
    const before = depth(index, from);
    const after = depth(index, to);
    const incoming = index === to;
    const outgoing = index === from;

    if (!incoming && !outgoing) {
      if (wide) {
        animate(card, [
          { transform: resting(before), opacity: before > 2 ? 0 : 1, easing: "ease-in-out" },
          { transform: resting(after), opacity: after > 2 ? 0 : 1 },
        ]);
      }
      return;
    }

    // A previous card emerges from underneath. The next card is already
    // visible on the right in the desktop stack.
    const underneath = incoming && (!wide || before > 2);
    const left = outgoing === forward;
    const x = wide ? (left ? -15 : 53) : (outgoing ? 76 : 19) * (left ? -1 : 1);
    const peak = pose(x, wide ? .72 : .93, (left ? -1 : 1) * (outgoing ? 9 : 6), outgoing ? -5 : -2);

    animate(card, [
      { transform: underneath ? pose(0, .92) : resting(before), opacity: 1, easing: "cubic-bezier(.25,.55,.4,1)" },
      { transform: peak, opacity: 1, offset: swap, easing: easeOut },
      { transform: resting(after), opacity: after > 2 ? 0 : 1 },
    ]);
    // Only swap the stacking order at the widest point of the fan.
    animate(card, [
      { zIndex: outgoing ? 6 : 5, easing: "steps(1, end)" },
      { zIndex: outgoing ? 4 : 5, offset: swap, easing: "steps(1, end)" },
      { zIndex: 4 - after },
    ]);

    if (!wide) return;
    // A hidden card can keep its full face while passing behind the deck.
    // Only morph the details when the card stays visible in the fan.
    if (underneath || after > 2) {
      card.classList.add("sample-full");
      return;
    }
    const start = outgoing ? swap : 0;
    const end = outgoing ? .92 : swap;
    const back = Number(outgoing);
    function changeFace(selector: string, initial: Keyframe, final: Keyframe) {
      animate(card.querySelector(selector)!, [
        { ...initial, offset: 0 },
        { ...initial, offset: start, easing: easeOut },
        { ...final, offset: end },
        { ...final, offset: 1 },
      ]);
    }
    changeFace(".sample-paper", { opacity: 1 - back }, { opacity: back });
    for (const selector of [".sample-caption", ".sample-notes", ".sample-print"]) {
      changeFace(selector, { opacity: back }, { opacity: 1 - back });
    }
    changeFace(".sample-illustration",
      { transform: `translateX(${(1 - back) * 29}%)` },
      { transform: `translateX(${back * 29}%)` },
    );
  });

  return {
    from, to,
    scrub(fraction: number) {
      animations[0].onfinish = null;
      const time = Math.min(swap - .01, fraction * .64) * duration;
      for (const animation of animations) {
        if (animation.playState !== "paused") animation.pause();
        animation.currentTime = time;
      }
    },
    play(rate: number, done: () => void) {
      animations[0].onfinish = done;
      for (const animation of animations) {
        if (animation.playbackRate !== rate) animation.playbackRate = rate;
        if (animation.playState !== "running") animation.play();
      }
    },
    cancel() {
      animations[0].onfinish = null;
      for (const animation of animations) animation.cancel();
      for (const card of cards) card.classList.remove("sample-full");
    },
  };
}

export function useSampleDeck(count: number) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const motion = useRef<Shuffle | null>(null);
  const swiped = useRef(false);
  const wheel = useRef({ time: 0, distance: 0, handled: false });

  // React owns the resting positions once the animation lets go.
  function reset() {
    motion.current?.cancel();
    motion.current = null;
  }

  useEffect(() => {
    const deck = track.current!;
    const media = window.matchMedia(reducedMotion);
    const desktop = window.matchMedia(desktopQuery);
    let firstVisit = true;
    const prepare = new IntersectionObserver(([entry]) => {
      const near = entry.isIntersecting && !media.matches;
      deck.toggleAttribute("data-ready", near);
      if (!near) {
        if (!drag.current) reset();
        return;
      }
      for (const image of deck.querySelectorAll<HTMLImageElement>(".sample-illustration")) {
        image.loading = "eager";
        void image.decode().catch(() => {});
      }
      // Settle a slightly fanned deck during the one-time reveal so the browser
      // draws the rotating artwork before the first drag.
      if (firstVisit && !motion.current && !drag.current && count > 1 &&
          deck.querySelector(".sample-card")?.getAttribute("data-depth") === "0") {
        motion.current = shuffle(deck, 0, 1);
        motion.current.scrub(.08);
        motion.current.play(-.09, reset);
      }
      firstVisit = false;
    });
    prepare.observe(deck);
    const cancel = () => {
      drag.current = null;
      reset();
    };
    media.addEventListener("change", cancel);
    desktop.addEventListener("change", cancel);
    return () => {
      prepare.disconnect();
      deck.removeAttribute("data-ready");
      media.removeEventListener("change", cancel);
      desktop.removeEventListener("change", cancel);
      cancel();
    };
  }, [count]);

  function transition(to: number) {
    if (motion.current?.from !== active || motion.current.to !== to) {
      reset();
      motion.current = shuffle(track.current!, active, to);
    }
    return motion.current;
  }

  function select(to: number) {
    if (to === active || to < 0 || to >= count || !track.current) return;
    if (!window.matchMedia(reducedMotion).matches) {
      transition(to).play(1, reset);
    }
    setActive(to);
    drag.current = null;
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    swiped.current = false;
    if (!(event.target as Element).closest("button")) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      still: window.matchMedia(reducedMotion).matches,
      width: event.currentTarget.querySelector(".sample-card")!.clientWidth,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!swiped.current) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      swiped.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
    const to = active + (dx < 0 ? 1 : -1);
    if (to < 0 || to >= count || start.still) {
      reset();
      return;
    }
    // Keep both cards on the correct side of the hand-off until release.
    transition(to).scrub(Math.abs(dx) / start.width);
  }

  function cancelDrag() {
    drag.current = null;
    if (!swiped.current || !motion.current) return;
    const current = motion.current;
    current.play(-1.6, () => { if (motion.current === current) reset(); });
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const to = active + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.4 && to >= 0 && to < count) {
      swiped.current = true;
      select(to);
    } else {
      cancelDrag();
    }
  }

  // Trackpads send a stream of horizontal wheel events, including momentum.
  // Count one shuffle per gesture and leave vertical scrolling and zoom alone.
  function onWheel(event: WheelEvent<HTMLDivElement>) {
    if (event.ctrlKey || drag.current || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.4) return;
    const gesture = wheel.current;
    if (event.timeStamp - gesture.time > 160) {
      gesture.distance = 0;
      gesture.handled = false;
    }
    gesture.time = event.timeStamp;
    if (gesture.handled) return;
    gesture.distance += event.deltaX;
    if (Math.abs(gesture.distance) >= 45) {
      gesture.handled = true;
      select(active + Math.sign(gesture.distance));
    }
  }

  return {
    active, select, swiped,
    trackProps: { ref: track, onWheel, onPointerDown, onPointerMove, onPointerUp, onPointerCancel: cancelDrag },
  };
}
