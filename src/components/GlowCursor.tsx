import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function GlowCursor() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for lag effect to feel natural and modern
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 160); // Halve the aura size (320px width)
      mouseY.set(e.clientY - 160);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Animated Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />

      {/* Interactive mouse follow cursor glow - soft halo */}
      <motion.div
        className="absolute w-[320px] h-[320px] rounded-full filter blur-[90px] opacity-25 bg-radial-glow bg-gradient-to-tr from-brand-accent/20 via-brand-glow/10 to-brand-cyan/20"
        style={{
          x: springX,
          y: springY,
        }}
      />

      {/* Continuous floating ambient atmospheric blobs (Top Right and Bottom Left) */}
      <div 
        className="absolute top-[-10%] right-[5%] w-[45vw] h-[45vw] max-w-[600px] rounded-full filter blur-[140px] opacity-[0.06] bg-gradient-to-br from-brand-accent to-brand-cyan pointer-events-none animate-pulse"
        style={{ animationDuration: "14s" }}
      />
      <div 
        className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[700px] rounded-full filter blur-[150px] opacity-[0.06] bg-gradient-to-tr from-brand-cyan to-brand-glow pointer-events-none animate-pulse"
        style={{ animationDuration: "18s" }}
      />
    </div>
  );
}
