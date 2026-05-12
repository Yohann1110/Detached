"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  // Raw motion values updated directly — no React re-render on mousemove
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Dot: near-instant (very stiff spring so it looks pixel-perfect)
  const dotX = useSpring(rawX, { stiffness: 2000, damping: 60, mass: 0.1 });
  const dotY = useSpring(rawY, { stiffness: 2000, damping: 60, mass: 0.1 });

  // Ring: slight trailing effect
  const ringX = useSpring(rawX, { stiffness: 600, damping: 35, mass: 0.2 });
  const ringY = useSpring(rawY, { stiffness: 600, damping: 35, mass: 0.2 });

  const hoveredRef = useRef(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        !!target.closest("a") ||
        !!target.closest("button") ||
        !!target.closest("[role='button']");
      if (isClickable !== hoveredRef.current) {
        hoveredRef.current = isClickable;
        setHovered(isClickable);
      }
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [rawX, rawY, visible]);

  const dotSize = hovered ? 40 : 12;
  const dotOffset = dotSize / 2;

  return (
    <>
      {/* Main dot — follows instantly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: -dotOffset,
          translateY: -dotOffset,
          width: dotSize,
          height: dotSize,
          opacity: visible ? 1 : 0,
          backgroundColor: hovered ? "rgba(124,155,126,0.2)" : "#7C9B7E",
          border: hovered ? "1.5px solid #7C9B7E" : "none",
          transition: "width 0.2s, height 0.2s, background-color 0.2s, border 0.2s, translate 0.2s",
        }}
      />

      {/* Ring — subtle trail */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: -20,
          translateY: -20,
          width: 40,
          height: 40,
          opacity: visible ? 0.35 : 0,
          border: "1px solid rgba(124,155,126,0.4)",
        }}
      />
    </>
  );
}
