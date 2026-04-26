"use client";
import { useEffect, useState, useCallback } from "react";

const chars = "!<>-_\\/[]{}—=+*^?#________";

export default function TextScramble({ text, autostart = true }) {
  const [output, setOutput] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const scramble = useCallback(() => {
    if (isScrambling) return;
    setIsScrambling(true);

    let frame = 0;
    const maxFrames = 15; // Durasi acak
    const interval = setInterval(() => {
      const scrambled = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          // Jika frame sudah lewat untuk index ini, tampilkan huruf asli
          if (frame > index * 2 + 5) return text[index];
          // Jika belum, tampilkan karakter acak
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      setOutput(scrambled);
      frame++;

      if (frame > text.length * 2 + maxFrames) {
        clearInterval(interval);
        setIsScrambling(false);
        setOutput(text);
      }
    }, 50); // Kecepatan refresh per milidetik
  }, [text, isScrambling]);

  useEffect(() => {
    if (autostart) {
      const timeout = setTimeout(scramble, 1500); // Mulai setelah loading screen
      return () => clearTimeout(timeout);
    }
  }, [autostart, scramble]);

  return (
    <span 
      onMouseEnter={scramble} 
      className="cursor-default select-none transition-colors"
    >
      {output}
    </span>
  );
}