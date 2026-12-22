"use client";
import { useEffect } from "react";

export default function ScrollRevealInit() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    import("scrollreveal").then(({ default: ScrollReveal }) => {
      const sr = ScrollReveal();
      sr.reveal(".srup", { duration: 2000, delay: 200, distance: "80px", easing: "ease-out", origin: "top", reset: true });
      sr.reveal(".srbottom", { duration: 2000, delay: 200, distance: "80px", easing: "ease-out", origin: "bottom", reset: true });
      sr.reveal(".srup p", { duration: 2000, delay: 200, distance: "80px", easing: "ease-out", origin: "right", reset: true });
      sr.reveal(".srup h1, .about img", { duration: 2000, delay: 200, distance: "80px", easing: "ease-out", origin: "left", reset: true });
    });
  }, []);
  return null;
}
