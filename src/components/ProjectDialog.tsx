import { useCallback, useEffect, useRef } from "react";
import type { Project } from "../data/profile";

const CLOSE_MS = 320;

/**
 * Project details in a native <dialog>: focus trap, Esc and the top layer come for free.
 * Opening and closing are animated; the dialog is only really closed after the fade-out.
 */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return;
    closing.current = false;
    dialog.showModal();
    dialog.scrollTop = 0;
    // next frame, so the start state is painted and the transition runs
    const raf = requestAnimationFrame(() => dialog.classList.add("is-open"));
    return () => cancelAnimationFrame(raf);
  }, [project]);

  const close = useCallback(() => {
    const dialog = ref.current;
    if (!dialog || closing.current) return;
    closing.current = true;
    dialog.classList.remove("is-open");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => dialog.close(), reduce ? 0 : CLOSE_MS); // fires onClose below
  }, []);

  const d = project?.details;

  return (
    <dialog
      ref={ref}
      className="pd"
      aria-labelledby="pd-title"
      onClose={() => {
        // also covers the browser closing the dialog itself (e.g. a quick second Esc)
        closing.current = false;
        ref.current?.classList.remove("is-open");
        onClose();
      }}
      onCancel={(e) => {
        e.preventDefault(); // Esc: animate out instead of vanishing
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // click on the backdrop
      }}
    >
      {project && d && (
        <div className="pd-panel">
          <header className="pd-head">
            <div>
              <div className="project-meta">
                <span>{project.year}</span>
                <span className="sep">/</span>
                <span>{project.kicker}</span>
              </div>
              <h3 id="pd-title">{project.name}</h3>
            </div>
            <button type="button" className="pd-close" onClick={close} aria-label="Close details">
              <span aria-hidden="true">×</span>
            </button>
          </header>

          <div className="pd-body">
            <p className="pd-summary">{d.summary}</p>
            {d.sections.map((s) => (
              <section key={s.title} className="pd-section">
                <h4>{s.title}</h4>
                <ul className="project-points">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </section>
            ))}
            <ul className="chips chips--small">
              {project.tags.map((t) => (
                <li className="chip" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}
