import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    let mouse = { x: -200, y: -200 };
    let ring  = { x: -200, y: -200 };
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    const onDown = () => setClicked(true);
    const onUp   = () => setClicked(false);

    const loop = () => {
      ring.x += (mouse.x - ring.x) * 0.1;
      ring.y += (mouse.y - ring.y) * 0.1;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x - 20}px, ${ring.y - 20}px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    // Grow ring on hover over interactive elements
    const onEnter = (e: Event) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, [data-cursor-grow]") && ringRef.current) {
        ringRef.current.style.width  = "50px";
        ringRef.current.style.height = "50px";
        ringRef.current.style.borderColor = "rgba(220,80,50,0.9)";
        ringRef.current.style.marginLeft = "-25px";
        ringRef.current.style.marginTop  = "-25px";
      }
    };
    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width  = "40px";
        ringRef.current.style.height = "40px";
        ringRef.current.style.borderColor = "rgba(220,80,50,0.5)";
        ringRef.current.style.marginLeft = "-20px";
        ringRef.current.style.marginTop  = "-20px";
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);
    document.addEventListener("mouseover",  onEnter);
    document.addEventListener("mouseout",   onLeave);
    loop();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
      document.removeEventListener("mouseover",  onEnter);
      document.removeEventListener("mouseout",   onLeave);
      cancelAnimationFrame(raf);
    };
  }, [visible]);

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: 8, height: 8,
          background: "hsl(11 90% 55%)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transition: "transform 0.05s linear",
          opacity: visible ? 1 : 0,
          transform: clicked ? "scale(0.6)" : "scale(1)",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: 40, height: 40,
          border: "1.5px solid rgba(220,80,50,0.5)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          transition: "width 0.3s, height 0.3s, border-color 0.3s",
          opacity: visible ? 1 : 0,
          marginLeft: -20,
          marginTop: -20,
        }}
      />
    </>
  );
}
