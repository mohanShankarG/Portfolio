import React, { useState, useRef, useEffect, useLayoutEffect, useId, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { getTechnologyDescription } from '../data/technologyDescriptions';

// Shared singleton closer so only one tooltip is visible at a time
let activeCloseFn = null;

const HOVER_DELAY_MS = 150;
const HIDE_GRACE_MS = 100;
const VIEWPORT_MARGIN = 12;
const GAP = 10;

export default function TechnologyTooltip({ name, className = '' }) {
  const description = getTechnologyDescription(name);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, placement: 'top', arrowLeft: 24 });

  const badgeRef = useRef(null);
  const tooltipRef = useRef(null);
  const showTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const tooltipId = useId();

  const clearTimers = useCallback(() => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const closeTooltip = useCallback(() => {
    clearTimers();
    setOpen(false);
    if (activeCloseFn === closeTooltip) {
      activeCloseFn = null;
    }
  }, [clearTimers]);

  const openTooltip = useCallback(() => {
    clearTimers();
    if (activeCloseFn && activeCloseFn !== closeTooltip) {
      activeCloseFn();
    }
    activeCloseFn = closeTooltip;
    setOpen(true);
  }, [clearTimers, closeTooltip]);

  const scheduleOpen = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (open) return;
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    showTimerRef.current = setTimeout(() => {
      openTooltip();
    }, HOVER_DELAY_MS);
  }, [open, openTooltip]);

  const scheduleClose = useCallback(() => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      closeTooltip();
    }, HIDE_GRACE_MS);
  }, [closeTooltip]);

  const updatePosition = useCallback(() => {
    const badge = badgeRef.current;
    const tip = tooltipRef.current;
    if (!badge || !tip) return;

    const bRect = badge.getBoundingClientRect();
    const tRect = tip.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Prefer above; flip below if space above is insufficient
    const spaceAbove = bRect.top - VIEWPORT_MARGIN;
    const spaceBelow = vh - bRect.bottom - VIEWPORT_MARGIN;
    let placement = 'top';
    let top = bRect.top - tRect.height - GAP;

    if (spaceAbove < tRect.height + GAP && spaceBelow > spaceAbove) {
      placement = 'bottom';
      top = bRect.bottom + GAP;
    }

    // Center horizontally, clamped within viewport margins
    const badgeCenterX = bRect.left + bRect.width / 2;
    let left = badgeCenterX - tRect.width / 2;
    const maxLeft = vw - tRect.width - VIEWPORT_MARGIN;
    if (left < VIEWPORT_MARGIN) left = VIEWPORT_MARGIN;
    if (left > maxLeft) left = Math.max(VIEWPORT_MARGIN, maxLeft);

    // Clamp top if viewport is extremely short
    const maxTop = vh - tRect.height - VIEWPORT_MARGIN;
    if (top < VIEWPORT_MARGIN) top = VIEWPORT_MARGIN;
    if (top > maxTop) top = Math.max(VIEWPORT_MARGIN, maxTop);

    // Directional arrow tracks badge center inside tooltip bounds
    const rawArrowLeft = badgeCenterX - left;
    const arrowLeft = Math.min(Math.max(rawArrowLeft, 16), Math.max(16, tRect.width - 16));

    setCoords({ top, left, placement, arrowLeft });
  }, []);

  useLayoutEffect(() => {
    if (open) {
      updatePosition();
    }
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      const target = e.target;
      if (
        badgeRef.current &&
        !badgeRef.current.contains(target) &&
        tooltipRef.current &&
        !tooltipRef.current.contains(target)
      ) {
        closeTooltip();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeTooltip();
      }
    };

    const handleScrollOrResize = () => {
      updatePosition();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, closeTooltip, updatePosition]);

  useEffect(() => {
    return () => {
      clearTimers();
      if (activeCloseFn === closeTooltip) {
        activeCloseFn = null;
      }
    };
  }, [clearTimers, closeTooltip]);

  // If no description exists for this badge, render a plain static badge
  if (!description) {
    return <span className={className}>{name}</span>;
  }

  const handleClick = (e) => {
    // Support single-tap toggle on touch devices without interfering with desktop mouse hover
    if (e.nativeEvent?.pointerType === 'touch' || window.matchMedia('(hover: none)').matches) {
      e.preventDefault();
      if (open) {
        closeTooltip();
      } else {
        openTooltip();
      }
    }
  };

  const tooltipNode = open
    ? createPortal(
        <div
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          style={{
            position: 'fixed',
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            zIndex: 60,
            maxWidth: '260px',
            borderRadius: '8px',
            padding: '12px 16px',
          }}
          onMouseEnter={clearTimers}
          onMouseLeave={scheduleClose}
          className={`tech-tooltip tech-tooltip-${coords.placement} bg-[#1E293B] border border-sky-500/35 text-[#F1F5F9] shadow-xl light:bg-[#0F172A] light:border-[#0F172A] light:text-[#FFFFFF] light:shadow-lg`}
        >
          <div className="text-[14px] font-semibold leading-snug text-[#38BDF8] mb-1">
            {name}
          </div>
          <div className="text-[13px] font-normal leading-[1.5]">
            {description}
          </div>
          <span
            aria-hidden="true"
            style={{ left: `${coords.arrowLeft}px` }}
            className={`tech-tooltip-arrow ${
              coords.placement === 'top' ? 'tech-tooltip-arrow-top' : 'tech-tooltip-arrow-bottom'
            }`}
          />
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <span
        ref={badgeRef}
        tabIndex={0}
        aria-describedby={open ? tooltipId : undefined}
        onMouseEnter={scheduleOpen}
        onMouseLeave={scheduleClose}
        onFocus={openTooltip}
        onBlur={scheduleClose}
        onClick={handleClick}
        className={`${className} cursor-help transition-colors duration-150 hover:border-sky-500 hover:bg-sky-500/10 light:hover:border-sky-600 light:hover:bg-sky-50 focus-visible:border-sky-500 focus-visible:bg-sky-500/10 light:focus-visible:border-sky-600 light:focus-visible:bg-sky-50 ${
          open
            ? 'border-sky-500 bg-sky-500/10 light:border-sky-600 light:bg-sky-50'
            : ''
        }`}
      >
        {name}
      </span>
      {tooltipNode}
    </>
  );
}
