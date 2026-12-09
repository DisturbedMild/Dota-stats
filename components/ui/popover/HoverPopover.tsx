"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/common/utils/cn";

/** Space kept between the popup and the viewport edges, in px. */
const VIEWPORT_MARGIN = 8;
/** Gap between the trigger and the popup, in px. */
const GAP = 8;
/** Delay before closing, so the pointer can travel from trigger to popup. */
const CLOSE_DELAY = 120;

type Position = { top: number; left: number; maxHeight: number };

type HoverPopoverProps = {
  /** The element that opens the popup on hover or focus. */
  children: ReactNode;
  /** Popup body. Rendered in a portal on document.body, so no parent can clip it. */
  content: ReactNode;
  /** Classes for the trigger wrapper. */
  className?: string;
  /** Classes for the popup panel (width, padding, colors). */
  popupClassName?: string;
  /** Upper bound for the popup height; longer content scrolls. */
  maxHeight?: number;
};

const HoverPopover = ({
  children,
  content,
  className,
  popupClassName,
  maxHeight = 420,
}: HoverPopoverProps) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const show = useCallback(() => {
    cancelClose();
    setOpen(true);
  }, [cancelClose]);

  const hide = useCallback(() => {
    setOpen(false);
    setPosition(null);
  }, []);

  const scheduleHide = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(hide, CLOSE_DELAY);
  }, [cancelClose, hide]);

  useEffect(() => cancelClose, [cancelClose]);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const popup = popupRef.current;
    if (!trigger || !popup) return;

    const anchor = trigger.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;

    // Natural size of the content, ignoring any max-height applied earlier.
    const width = popup.offsetWidth;
    const naturalHeight = Math.min(popup.scrollHeight, maxHeight);

    const spaceBelow = vh - anchor.bottom - GAP - VIEWPORT_MARGIN;
    const spaceAbove = anchor.top - GAP - VIEWPORT_MARGIN;
    const placeBelow = naturalHeight <= spaceBelow || spaceBelow >= spaceAbove;
    const available = Math.max(placeBelow ? spaceBelow : spaceAbove, 120);
    const height = Math.min(naturalHeight, available);

    const top = placeBelow ? anchor.bottom + GAP : anchor.top - GAP - height;

    // Center on the trigger, then clamp inside the viewport.
    const centered = anchor.left + anchor.width / 2 - width / 2;
    const left = Math.min(
      Math.max(centered, VIEWPORT_MARGIN),
      Math.max(vw - width - VIEWPORT_MARGIN, VIEWPORT_MARGIN),
    );

    setPosition({ top, left, maxHeight: Math.min(maxHeight, available) });
  }, [maxHeight]);

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, updatePosition, hide]);

  return (
    <div
      ref={triggerRef}
      className={className}
      onMouseEnter={show}
      onMouseLeave={scheduleHide}
      onFocus={show}
      onBlur={scheduleHide}
    >
      {children}
      {open &&
        content &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popupRef}
            role="tooltip"
            onMouseEnter={show}
            onMouseLeave={scheduleHide}
            style={{
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              maxHeight: position?.maxHeight ?? maxHeight,
              visibility: position ? "visible" : "hidden",
            }}
            className={cn(
              "fixed z-[100] max-w-[calc(100vw-16px)] overflow-y-auto overflow-x-hidden overscroll-contain break-words rounded-lg border border-line bg-surface shadow-card",
              popupClassName,
            )}
          >
            {content}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default HoverPopover;
