"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "cookie_notice_ack";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const acknowledged = window.localStorage.getItem(STORAGE_KEY) === "1";
      setVisible(!acknowledged);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage failures.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="status" aria-live="polite">
      <div className="cookie-notice-copy">
        <strong>Cookie Notice</strong>
        <p>
          האתר משתמש בעוגיות חיוניות ובלוקל סטורג' לצורכי הקצאת וריאנט, מדידה והפעלת
          הפאנל.
        </p>
      </div>
      <div className="cookie-notice-actions">
        <Link href="/privacy" className="btn btn-secondary">
          מדיניות פרטיות
        </Link>
        <button type="button" className="btn btn-primary" onClick={accept}>
          הבנתי
        </button>
      </div>
    </div>
  );
}

