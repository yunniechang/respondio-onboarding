import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './Spotlight.css';

/** useTargetRect: tracks where an element is on screen, so Spotlight and CoachMark can follow it. */
export function useTargetRect(ref, active = true) {
  const [rect, setRect] = useState(null);
  useLayoutEffect(() => {
    if (!active || !ref?.current) { setRect(null); return undefined; }
    const update = () => {
      const r = ref.current.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(ref.current);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => { ro.disconnect(); window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true); };
  }, [ref, active]);
  return rect;
}

/**
 * Spotlight: dims the screen and cuts a hole around one element.
 * Only the highlighted area can be clicked; clicking elsewhere makes the highlight pulse.
 * rect: { top, left, width, height } of the target (from useTargetRect)
 * passThrough: false = the hole is one button (onTargetClick fires);
 *              true = clicks reach the real controls inside the hole (e.g. several Connect buttons).
 */
export function Spotlight({ rect, padding = 6, shape = 'rounded', onTargetClick, label = 'Highlighted element', inline = false, passThrough = false }) {
  const [nudge, setNudge] = useState(0);
  if (!rect) return null;
  const hole = {
    top: rect.top - padding, left: rect.left - padding,
    width: rect.width + padding * 2, height: rect.height + padding * 2,
  };
  const nudgeIt = () => setNudge((n) => n + 1);
  if (passThrough) {
    const b = { top: hole.top, left: hole.left, right: hole.left + hole.width, bottom: hole.top + hole.height };
    const node = (
      <div className={`rio-spot is-pass ${inline ? 'is-inline' : ''}`}>
        <div className="rio-spot__block" style={{ top: 0, left: 0, right: 0, height: Math.max(b.top, 0) }} onClick={nudgeIt} />
        <div className="rio-spot__block" style={{ top: b.bottom, left: 0, right: 0, bottom: 0 }} onClick={nudgeIt} />
        <div className="rio-spot__block" style={{ top: b.top, left: 0, width: Math.max(b.left, 0), height: hole.height }} onClick={nudgeIt} />
        <div className="rio-spot__block" style={{ top: b.top, left: b.right, right: 0, height: hole.height }} onClick={nudgeIt} />
        <div key={nudge} className={`rio-spot__hole rio-spot__hole--${shape} is-visual ${nudge ? 'is-nudged' : ''}`} style={hole} aria-hidden="true" />
      </div>
    );
    return inline ? node : createPortal(node, document.body);
  }
  const node = (
    <div className={`rio-spot ${inline ? 'is-inline' : ''}`}>
      <div className="rio-spot__backdrop" onClick={nudgeIt} />
      <button
        type="button"
        key={nudge}
        className={`rio-spot__hole rio-spot__hole--${shape} ${nudge ? 'is-nudged' : ''}`}
        style={hole}
        aria-label={label}
        onClick={onTargetClick}
      />
    </div>
  );
  return inline ? node : createPortal(node, document.body);
}
