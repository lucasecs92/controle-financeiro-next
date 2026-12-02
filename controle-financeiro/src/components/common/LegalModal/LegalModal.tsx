"use client";

import { useEffect } from "react";
import styles from "./LegalModal.module.scss";

type LegalModalProps = {
  readonly title: string;
  readonly url: string;
  readonly onClose: () => void;
};

export default function LegalModal({ title, url, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const expressPreference = (selector: string) => {
    const button = document.querySelector<HTMLButtonElement>(selector);
    button?.click();
  };

  return (
    <div className={styles.overlay}>
      <dialog
        open
        className={styles.modal}
        aria-modal="true"
        aria-label={title}
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <header className={styles.header}>
          <h2>{title}</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Fechar"
          >
            ×
          </button>
        </header>

        <div className={styles.content}>
          <iframe
            src={url}
            title={title}
            loading="lazy"
          />
        </div>

        {title.includes("Cookies") && (
          <footer className={styles.actions}>
            <button
              type="button"
              className={styles.rejectButton}
              onClick={() => {
                expressPreference(".iubenda-cs-reject-btn");
                onClose();
              }}
            >
              Recusar
            </button>
            <button
              type="button"
              className={styles.acceptButton}
              onClick={() => {
                expressPreference(".iubenda-cs-accept-btn");
                onClose();
              }}
            >
              Aceitar
            </button>
          </footer>
        )}
      </dialog>
    </div>
  );
}
