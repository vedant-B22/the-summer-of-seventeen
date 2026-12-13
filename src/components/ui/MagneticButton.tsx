"use client";

import React, { useRef, useState } from "react";
import { useSite } from "@/components/providers/SiteContext";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  variant?: "primary" | "ghost";
  target?: string;
  rel?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  target,
  rel,
  ariaLabel,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const { setCursorMode, reducedMotion } = useSite();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState<{
    x: number;
    y: number;
    key: number;
  } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseEnter = () => setCursorMode("pointer");
  const handleMouseLeave = () => {
    setCursorMode("default");
    setOffset({ x: 0, y: 0 });
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (ref.current && !reducedMotion) {
      const rect = ref.current.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        key: Date.now(),
      });
    }
    onClick?.(e);
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#A65A0A] text-[#FFF4D9] border border-[#E8A33D]/60 shadow-[0_0_28px_rgba(232,163,61,0.32)] hover:shadow-[0_0_40px_rgba(232,163,61,0.55)] hover:bg-[#b8650c]"
      : "bg-transparent border border-current/40 hover:border-[#E8A33D] hover:bg-[#E8A33D]/10";

  const sharedProps = {
    ref: ref as React.RefObject<HTMLAnchorElement & HTMLButtonElement>,
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onClick: handleClick,
    "aria-label": ariaLabel,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    },
    className: `relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out ${baseStyles} ${className}`,
  };

  const rippleEl = ripple ? (
    <span
      key={ripple.key}
      aria-hidden="true"
      style={{ left: ripple.x, top: ripple.y }}
      className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[#FFF4D9]/45"
    />
  ) : null;

  if (href) {
    return (
      <a {...sharedProps} href={href} target={target} rel={rel}>
        {rippleEl}
        <span className="relative z-10 flex items-center gap-2.5">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type}>
      {rippleEl}
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </button>
  );
}
