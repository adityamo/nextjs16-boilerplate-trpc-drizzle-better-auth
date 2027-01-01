"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ClickOutsideProps = {
  children: ReactNode;
  onClick: () => void;
  className?: string;
};

const ClickOutside = ({ children, onClick, className }: ClickOutsideProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        onClick();
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [onClick]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};

export default ClickOutside;
