import { useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../Button/Button.jsx';
import { Icon } from '../icons.jsx';
import './CoachMark.css';

const GAP = 16;
const EDGE = 12;

/**
 * CoachMark: the tooltip that explains each walkthrough step.
 * The user moves forward by clicking the highlighted element, not a "Next" button.
 * anchorRect: where the highlighted element is; omit to render in place (Storybook).
 * placement: "right" | "bottom" | "left" | "top" (on screens under 600px it becomes a bottom sheet)
 */
export function CoachMark({ title, body, step, total, placement = 'right', anchorRect, skipLabel = 'Skip ahead', onSkip, onClose }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 280, h: 160 });
  useLayoutEffect(() => {
    if (ref.current) setSize({ w: ref.current.offsetWidth, h: ref.current.offsetHeight });
  }, [title, body, step]);

  let style;
  let arrowOffset;
  if (anchorRect) {
    const r = anchorRect;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clampTop = (t) => Math.min(Math.max(t, EDGE), vh - size.h - EDGE);
    const clampLeft = (l) => Math.min(Math.max(l, EDGE), vw - size.w - EDGE);
    const centerY = r.top + r.height / 2;
    const centerX = r.left + r.width / 2;
    if (placement === 'right' || placement === 'left') {
      const top = clampTop(centerY - size.h / 2);
      const left = placement === 'right' ? r.left + r.width + GAP : r.left - GAP - size.w;
      style = { top, left };
      arrowOffset = Math.min(Math.max(centerY - top, 20), size.h - 20);
    } else {
      const left = clampLeft(r.left);
      const top = placement === 'bottom' ? r.top + r.height + GAP : r.top - GAP - size.h;
      style = { top, left };
      arrowOffset = Math.min(Math.max(centerX - left, 20), size.w - 20);
    }
    style['--arrow-offset'] = `${arrowOffset}px`;
    // Small screens: a full-width card at the top or bottom, away from the highlighted element.
    if (vw < 600) {
      style = centerY > vh / 2
        ? { top: EDGE, left: EDGE, right: EDGE, width: 'auto' }
        : { bottom: EDGE, left: EDGE, right: EDGE, width: 'auto' };
    }
  }
  return (
    <div
      ref={ref}
      className={`rio-coach rio-coach--${placement} ${anchorRect ? 'is-anchored' : ''} ${anchorRect && window.innerWidth < 600 ? 'is-sheet' : ''} ${!(step && total) && onClose ? 'has-corner-close' : ''}`}
      style={style}
      role="dialog"
      aria-live="polite"
      aria-label={title}
    >
      {(() => {
        const close = onClose && (
          <button type="button" className="rio-coach__close" aria-label="Close walkthrough" onClick={onClose}>
            <Icon.Close width={16} height={16} />
          </button>
        );
        // With a step counter: counter on the left, ✕ on the right.
        // Without one: ✕ sits in the corner next to the title, so there's no empty row.
        return step && total ? (
          <div className="rio-coach__top">
            <span className="rio-coach__step">Step {step} of {total}</span>
            {close}
          </div>
        ) : close;
      })()}
      <p className="rio-coach__title">{title}</p>
      {body && <p className="rio-coach__body">{body}</p>}
      {(step && total) || onSkip ? (
        <div className="rio-coach__foot">
          {step && total ? (
            <div className="rio-coach__dots" aria-hidden="true">
              {Array.from({ length: total }, (_, i) => <span key={i} className={i < step ? 'is-on' : ''} />)}
            </div>
          ) : <span />}
          {onSkip && <Button variant="ghost" size="sm" onClick={onSkip}>{skipLabel}</Button>}
        </div>
      ) : null}
    </div>
  );
}
