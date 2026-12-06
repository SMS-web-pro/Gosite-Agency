"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  privacyText?: string;
  termsText?: string;
};

export function Footer({ privacyText, termsText }: Props) {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Open modal on link click
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // GSAP animation for modal entrance
  useEffect(() => {
    if (open && modalRef.current) {
      gsap.from(modalRef.current, { opacity: 0, scale: 0.9, duration: 0.3 });
    }
  }, [open]);

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="brand" style={{ color: "var(--color-text)" }}>
            GoSite <span style={{ color: "var(--accent)" }}>Digital</span>
          </span>
          <div className="footer-tagline">
            {privacyText || "Agence IA 100 % automatisée"}
          </div>
        </div>

        <nav className="policy-menu">
          <ul>
            <li>
              <a
                href="#"
                data-modal="privacy"
                className="policy-link"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
              >
                Politique de confidentialité
              </a>
            </li>
            <li>
              <a
                href="#"
                data-modal="terms"
                className="policy-link"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
              >
                Conditions d’utilisation
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-contact">
          <p>{privacyText || "Contactez-nous"} • {termsText || "Voir conditions"}</p>
        </div>
      </div>

      {/* Modal overlay */}
      <div
        className="modal-overlay"
        style={{ display: open ? "flex" : "none" }}
        onClick={(e) => {
          if ((e.target as HTMLElement).classList.contains("modal-overlay")) setOpen(false);
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div
          ref={modalRef}
          className="modal-content"
          role="document"
          aria-modal="true"
        >
          <button
            className="modal-close"
            onClick={handleClose}
            aria-label="Fermer"
            style={{
              position: "absolute",
              top: "1rem",
              right: "1.5rem",
              background: "transparent",
              border: "none",
              fontSize: "2rem",
              color: "var(--color-text)",
              cursor: "pointer",
            }}
          >
            ×
          </button>
          <h2 id="modal-title"
            style={{ margin: "0 0 1rem", fontSize: "1.5rem" }}>
            {open
              ? privacyText
                ? "Politique de confidentialité"
                : "Conditions d’utilisation"
              : ""}
          </h2>
          <div
            className="modal-body"
            style={{
              maxHeight: "80vh",
              overflow: "auto",
              fontSize: "0.9rem",
            }}
          >
            {open
              ? privacyText
                ? <p dangerouslySetInnerHTML={{ __html: privacyText }} />
                : (
                    <p>
                      {L
                        ? L.privacyDefault ||
                          "Politique de confidentialité standard."
                        : "Politique de confidentialité standard."}
                    </p>
                  )
              : termsText
                ? <p dangerouslySetInnerHTML={{ __html: termsText }} />
                : (
                    <p>
                      {L
                        ? L.termsDefault ||
                          "Conditions d’utilisation standard."
                        : "Conditions d’utilisation standard."}
                    </p>
                  )}
          </div>
          <button
            className="modal-close"
            onClick={handleClose}
            aria-label="Fermer"
            style={{
              marginTop: "1rem",
              background: "transparent",
              border: "none",
              fontSize: "1rem",
              color: "var(--color-text)",
              cursor: "pointer",
            }}
          >
            Fermer
          </button>
        </div>
      </div>
    </footer>
  );
}

// Helper labels (could be imported from existing labels)
const L = {
  privacyDefault: "Politique de confidentialité standard.",
  termsDefault: "Conditions d’utilisation standard.",
}

export { L };