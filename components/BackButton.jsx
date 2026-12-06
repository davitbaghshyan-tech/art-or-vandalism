"use client";

export default function BackButton({ fallbackHref, className, children }) {
  function handleBack() {
    const cameFromThisSite = document.referrer.startsWith(window.location.origin);

    if (cameFromThisSite && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = fallbackHref;
    }
  }

  return (
    <button type="button" onClick={handleBack} className={className}>
      {children}
    </button>
  );
}
