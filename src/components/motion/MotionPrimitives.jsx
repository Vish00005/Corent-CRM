import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const EASE_CUSTOM = [0.645, 0.045, 0.355, 1];
export const EASE_OUT = [0.22, 1, 0.36, 1]; // Entering / leaving: ease-out, never ease-in
export const EASE_IN_OUT = [0.645, 0.045, 0.355, 1]; // Moving on screen: ease-in-out

export const DURATION_FAST = 0.16;
export const DURATION_SELECT = 0.18; // 180ms select feels faster than 400ms
export const DURATION_VIEW = 0.22; // Under 300ms
export const DURATION_ARC = 0.28; // Under 300ms

// ─── 1. Odometer Number ──────────────────────────────────────────────────────
// Rolls digits vertically like an odometer instead of swapping them.
function OdometerDigit({ digit }) {
  const isNum = /^[0-9]$/.test(digit);
  if (!isNum) {
    return <span className="inline-block">{digit}</span>;
  }
  const num = parseInt(digit, 10);
  return (
    <span
      className="relative inline-block overflow-hidden align-top tabular-nums"
      style={{ height: '1.15em', lineHeight: '1.15em', width: '0.62em' }}
    >
      <motion.span
        className="flex flex-col items-center"
        initial={false}
        animate={{ y: `-${num * 10}%` }}
        transition={{ duration: 0.24, ease: EASE_IN_OUT }}
        style={{ willChange: 'transform', height: '1000%' }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span
            key={n}
            className="flex items-center justify-center"
            style={{ height: '10%', lineHeight: '1.15em' }}
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function OdometerNumber({ value, prefix = '', suffix = '', className = '' }) {
  const formatted = String(value);
  return (
    <span className={`inline-flex items-baseline tabular-nums ${className}`}>
      {prefix && <span>{prefix}</span>}
      {formatted.split('').map((ch, idx) => (
        <OdometerDigit key={`${idx}-${formatted.length}`} digit={ch} />
      ))}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

// ─── 2. Tooltip Group (Zero-delay subsequent tooltips) ───────────────────────
const TooltipContext = createContext({
  isAnyOpen: false,
  notifyOpen: () => {},
  notifyClose: () => {},
});

export function TooltipProvider({ children }) {
  const [isAnyOpen, setIsAnyOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const notifyOpen = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsAnyOpen(true);
  }, []);

  const notifyClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    // Short grace period so moving between adjacent icon buttons shows next tooltip with 0ms delay & no animation
    closeTimerRef.current = setTimeout(() => {
      setIsAnyOpen(false);
    }, 350);
  }, []);

  return (
    <TooltipContext.Provider value={{ isAnyOpen, notifyOpen, notifyClose }}>
      {children}
    </TooltipContext.Provider>
  );
}

export function Tooltip({ label, children, side = 'bottom' }) {
  const { isAnyOpen, notifyOpen, notifyClose } = useContext(TooltipContext);
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const hoverTimerRef = useRef(null);

  const handleEnter = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (isAnyOpen) {
      // Once one is open, show the next with NO delay and NO animation
      setInstant(true);
      setOpen(true);
      notifyOpen();
    } else {
      setInstant(false);
      hoverTimerRef.current = setTimeout(() => {
        setOpen(true);
        notifyOpen();
      }, 220);
    }
  };

  const handleLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setOpen(false);
    notifyClose();
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const posClass =
    side === 'top'
      ? 'bottom-full left-1/2 -translate-x-1/2 mb-1.5'
      : 'top-full left-1/2 -translate-x-1/2 mt-1.5';

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      {children}
      {open && (
        <div
          role="tooltip"
          className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium shadow-md ${posClass}`}
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-surface)',
            transition: instant ? 'none' : 'opacity 140ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform, opacity',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

// ─── 3. Anchored Popover (transform-origin set to trigger button) ────────────
export function AnchoredPopover({ open, onClose, triggerRef, children, align = 'right', className = '' }) {
  const popoverRef = useRef(null);
  const [origin, setOrigin] = useState('top right');

  useEffect(() => {
    if (!open || !triggerRef?.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const horiz = align === 'left' ? 'left' : `${Math.round(rect.width / 2)}px`;
    setOrigin(`top ${horiz === 'left' ? 'left' : 'right'}`);
  }, [open, triggerRef, align]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target) &&
        triggerRef?.current &&
        !triggerRef.current.contains(e.target)
      ) {
        onClose();
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={popoverRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: DURATION_SELECT, ease: EASE_OUT }}
          style={{
            transformOrigin: origin,
            willChange: 'transform, opacity',
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-lg)',
          }}
          className={`absolute z-50 mt-1.5 border ${align === 'left' ? 'left-0' : 'right-0'} ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── 4. Stagger Group & Item (stagger(0.07), start at scale 0.95) ────────────
export function StaggerGroup({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.95, y: 4 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: DURATION_VIEW, ease: EASE_OUT },
        },
      }}
      style={{ willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── 5. Crossfade with 2px blur + AnimatePresence mode="popLayout" ───────────
export function CrossfadeView({ viewKey, children, className = '' }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={viewKey}
        initial={{ opacity: 0, scale: 0.985, filter: 'blur(2px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.985, filter: 'blur(2px)' }}
        transition={{ duration: DURATION_VIEW, ease: EASE_OUT }}
        style={{ willChange: 'transform, opacity, filter' }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── 6. Arc Travel Overlay (travels on an arc, peaks at scale 1.3 + shadow) ──
export function ArcFlightOverlay({ flight }) {
  if (!flight) return null;
  const { id, label, fromRect, toRect } = flight;
  const startX = fromRect.left + fromRect.width / 2;
  const startY = fromRect.top + fromRect.height / 2;
  const endX = toRect.left + toRect.width / 2;
  const endY = toRect.top + toRect.height / 2;
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 64; // Arc peak above midpoint

  return (
    <AnimatePresence>
      <motion.div
        key={id}
        initial={{
          x: startX,
          y: startY,
          scale: 0.95,
          opacity: 0.95,
          boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
        }}
        animate={{
          x: [startX, midX, endX],
          y: [startY, midY, endY],
          scale: [1, 1.3, 0.95],
          opacity: [1, 1, 0],
          boxShadow: [
            '0 4px 12px rgba(0,0,0,0.14)',
            '0 22px 44px rgba(13,148,136,0.32)',
            '0 2px 6px rgba(0,0,0,0.08)',
          ],
        }}
        transition={{
          duration: DURATION_ARC,
          ease: EASE_IN_OUT,
          times: [0, 0.5, 1],
        }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          translateX: '-50%',
          translateY: '-50%',
          zIndex: 100,
          pointerEvents: 'none',
          willChange: 'transform, opacity',
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--accent)',
          color: 'var(--text-primary)',
        }}
        className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
      >
        {label}
      </motion.div>
    </AnimatePresence>
  );
}
