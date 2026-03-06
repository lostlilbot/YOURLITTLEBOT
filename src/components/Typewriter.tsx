"use client";

import { useState, useEffect } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
  className?: string;
  cursorClassName?: string;
}

export default function Typewriter({
  text,
  speed = 80,
  className = "",
  cursorClassName = "inline-block w-[2px] h-[1em] bg-[#00BFA5] ml-1 animate-pulse",
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span className={className}>
      <span className="font-mono text-[#00BFA5]">{displayedText}</span>
      {isTyping && <span className={cursorClassName}></span>}
      {!isTyping && <span className={cursorClassName.replace("animate-pulse", "")}></span>}
    </span>
  );
}
