import { Button } from '../Button/Button.jsx';
import { Icon } from '../icons.jsx';
import './OnboardingChecklist.css';

/**
 * OnboardingChecklist: the floating "Get started" guide. It stays in the corner on every page,
 * so users never lose their place, and shrinks to a small progress pill.
 *
 * steps: [{ id, title, description, status: "todo" | "done", actionLabel, onAction,
 *           videoLabel, onVideo }]
 * activeId: the step shown open (usually the first one not done)
 * minimised: show only the pill
 * message: optional success line at the top (e.g. after a step is completed)
 * position: "fixed" (bottom-right of the screen) | "static" (in place, for Storybook)
 */
export function OnboardingChecklist({
  title = 'Get started',
  steps = [],
  activeId,
  onSelectStep,
  minimised = false,
  onToggle,
  message,
  position = 'fixed',
}) {
  const done = steps.filter((s) => s.status === 'done').length;
  const total = steps.length;
  const pct = total ? (done / total) * 100 : 0;
  const ring = 2 * Math.PI * 14;

  if (minimised) {
    return (
      <button type="button" className={`rio-check-pill is-${position}`} onClick={onToggle} aria-label={`${title}: ${done} of ${total} done. Open checklist`}>
        <svg width="24" height="24" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="none" className="rio-check-pill__track" strokeWidth="4" />
          <circle cx="18" cy="18" r="14" fill="none" className="rio-check-pill__fill" strokeWidth="4"
            strokeDasharray={`${(pct / 100) * ring} ${ring}`} transform="rotate(-90 18 18)" />
        </svg>
        <span>{title} · {done} of {total}</span>
      </button>
    );
  }

  return (
    <section className={`rio-check is-${position}`} aria-label={title}>
      <header className="rio-check__head">
        <div className="rio-check__titlerow">
          <h2 className="rio-check__title">{title}</h2>
          <button type="button" className="rio-check__min" aria-label="Minimise checklist" onClick={onToggle}>
            <Icon.Chevron width={16} height={16} />
          </button>
        </div>
        <div className="rio-check__progress">
          <div className="rio-check__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
          <span className="rio-check__count">{done} of {total}</span>
        </div>
        {message && <p className="rio-check__msg" role="status"><Icon.Check width={14} height={14} /> {message}</p>}
      </header>
      <ol className="rio-check__list">
        {steps.map((s) => {
          const isDone = s.status === 'done';
          const open = s.id === activeId && !isDone;
          return (
            <li key={s.id} className={`rio-check__item ${isDone ? 'is-done' : ''} ${open ? 'is-open' : ''}`}>
              <button type="button" className="rio-check__row" aria-expanded={open} onClick={() => onSelectStep?.(s.id)}>
                <span className="rio-check__mark" aria-hidden="true">{isDone && <Icon.Check width={12} height={12} />}</span>
                <span className="rio-check__label">
                  {s.title}
                  <span className="visually-hidden">{isDone ? ' (done)' : ' (to do)'}</span>
                </span>
              </button>
              {open && (
                <div className="rio-check__body">
                  {s.description && <p className="rio-check__desc">{s.description}</p>}
                  <div className="rio-check__actions">
                    {s.actionLabel && <Button size="sm" onClick={s.onAction}>{s.actionLabel}</Button>}
                    {s.videoLabel && (
                      <Button size="sm" variant="ghost" icon={<Icon.Play />} onClick={s.onVideo}>{s.videoLabel}</Button>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
