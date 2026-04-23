"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible]   = useState(false);

  const sx = useSpring(x, { damping: 22, stiffness: 400, mass: 0.4 });
  const sy = useSpring(y, { damping: 22, stiffness: 400, mass: 0.4 });
  const dx = useSpring(x, { damping: 38, stiffness: 750, mass: 0.2 });
  const dy = useSpring(y, { damping: 38, stiffness: 750, mass: 0.2 });

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth <= 768) return;
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); if (!visible) setVisible(true); };
    const down = () => setClicking(true);
    const up   = () => setClicking(false);
    const over = (e: Event) => { if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHovering(true); };
    const out  = (e: Event) => { if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHovering(false); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup",   up);
    document.addEventListener("mouseover",  over);
    document.addEventListener("mouseout",   out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup",   up);
      document.removeEventListener("mouseover",  over);
      document.removeEventListener("mouseout",   out);
    };
  }, [x, y, visible]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block rounded-full border"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width:  hovering ? 40 : clicking ? 14 : 24,
          height: hovering ? 40 : clicking ? 14 : 24,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? "#C41E1E" : "rgba(13,13,11,0.5)",
          backgroundColor: hovering ? "rgba(196,30,30,0.06)" : "transparent",
        }}
        transition={{ type: "spring", damping: 18, stiffness: 220 }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block rounded-full"
        style={{ x: dx, y: dy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width:  clicking ? 8 : 4,
          height: clicking ? 8 : 4,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? "#C41E1E" : "#0D0D0B",
        }}
        transition={{ type: "spring", damping: 38, stiffness: 750 }}
      />
    </>
  );
}
