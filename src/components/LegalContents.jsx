"use client";

import { useEffect, useState } from "react";
import styles from "./LegalDocument.module.css";

export function LegalContents({ sections, mobile = false }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (mobile) return;
    let frame = 0;
    function update() {
      frame = 0;
      let current = sections[0]?.id;
      for (const { id } of sections) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= 48) current = id;
        else break;
      }
      if (scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
        current = sections.at(-1)?.id;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [sections, mobile]);

  const links = <nav aria-label="Document sections">
    {sections.map(({ id, label }) => <a key={id} href={`#${id}`}
      aria-current={!mobile && active === id ? "location" : undefined}
      onClick={mobile ? event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        document.getElementById(id)?.focus({ preventScroll: true });
        event.currentTarget.closest("details").open = false;
      } : undefined}>{label}</a>)}
  </nav>;

  return mobile ? <details className={styles.mobileContents}>
    <summary>On this page</summary>{links}
  </details> : <aside className={styles.contents} aria-label="On this page">
    <p>On this page</p>{links}
  </aside>;
}
