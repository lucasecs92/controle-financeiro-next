"use client";

import Link from "next/link";
import { useState } from "react";
import LegalModal from "@/components/common/LegalModal/LegalModal";
import styles from "./Footer.module.scss";

type OpenLegalModal = "privacy" | "cookies" | null;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openLegalModal, setOpenLegalModal] = useState<OpenLegalModal>(null);

  return (
    <>
      <footer className={styles.footerContainer}>
        <section className={styles.footerWrapper}>
          <p>&copy; {currentYear} Controle Financeiro.</p>

          <ul className={styles.footerLinks}>
            <li>
              <Link href="/terms">Termos de Uso</Link>
            </li>
            <li>
              <button type="button" onClick={() => setOpenLegalModal("privacy")}>
                Política de Privacidade
              </button>
            </li>
            <li>
              <button type="button" onClick={() => setOpenLegalModal("cookies")}>
                Política de Cookies
              </button>
            </li>
          </ul>
        </section>
      </footer>

      {openLegalModal === "privacy" && (
        <LegalModal
          title="Política de Privacidade"
          url="https://www.iubenda.com/privacy-policy/32595477"
          onClose={() => setOpenLegalModal(null)}
        />
      )}

      {openLegalModal === "cookies" && (
        <LegalModal
          title="Política de Cookies"
          url="https://www.iubenda.com/privacy-policy/32595477/cookie-policy"
          onClose={() => setOpenLegalModal(null)}
        />
      )}
    </>
  );
}
