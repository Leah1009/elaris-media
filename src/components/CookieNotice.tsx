"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const STORAGE_KEY = "elaris-privacy-notice-ack";

export default function CookieNotice() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    window.localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="fixed bottom-24 left-5 right-5 z-50 border border-ink/15 bg-cream-soft px-6 py-6 shadow-lg shadow-ink/10 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm">
      <p className="text-[13px] leading-relaxed text-chocolate/75">
        {t("privacyNotice.text")}{" "}
        <a
          href="/privacy"
          className="text-chocolate underline decoration-gold-deep underline-offset-2 hover:text-chocolate/70"
        >
          {t("privacyNotice.link")}
        </a>
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="mt-4 rounded-full border border-chocolate bg-chocolate px-5 py-2 text-[11px] uppercase tracking-[0.12em] text-cream-soft transition hover:bg-gold hover:text-chocolate"
      >
        {t("privacyNotice.accept")}
      </button>
    </div>
  );
}
