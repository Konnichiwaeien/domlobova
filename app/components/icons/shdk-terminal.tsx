'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './credit.module.css';

const signature = 'shdk_';

export function ShdkTerminal() {
  const link = useRef<HTMLAnchorElement>(null);
  const [name, setName] = useState(signature);

  useEffect(() => {
    const element = link.current;
    if (!element) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    function type(first: boolean) {
      if (timer !== undefined || reduced.matches) return;
      let length = 0;
      setName('');
      function step() {
        setName(signature.slice(0, ++length));
        if (length < signature.length) {
          timer = window.setTimeout(step, first ? 110 : 75);
        } else {
          timer = first ? undefined : window.setTimeout(() => { timer = undefined; }, 500);
        }
      }
      timer = window.setTimeout(step, first ? 450 : 140);
    }

    let introduced = false;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-visible', entry.isIntersecting);
      if (entry.isIntersecting && !introduced) {
        introduced = true;
        type(true);
      }
    }, { rootMargin: '0px 0px -40px 0px' });
    observer.observe(element);
    const replay = () => type(false);
    element.addEventListener('pointerenter', replay);
    element.addEventListener('focus', replay);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      element.removeEventListener('pointerenter', replay);
      element.removeEventListener('focus', replay);
    };
  }, []);

  return (
    <a
      ref={link}
      className={styles.link}
      href="https://www.shdk.dev/ru?utm_source=dobro.domlobova.ru&utm_medium=referral&utm_campaign=copyright"
      target="_blank"
      rel="noopener"
      aria-label="Разработано с любовью и кофе: сайт разработчика shdk.dev"
    >
      <span className={styles.text}>
        Разработано с
        <svg aria-hidden="true" className={`${styles.icon} ${styles.heart}`} viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 21.2 4.6 13.9C3 12.3 2 10.6 2 8.5A5.5 5.5 0 0 1 7.5 3c1.8 0 3 .5 4.5 2 1.5-1.5 2.7-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.1-1 3.8-2.6 5.4z"/></svg>
        и
        <span className={styles.cup}>
          <svg aria-hidden="true" className={`${styles.icon} ${styles.coffee}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.8.9-.8 2.1 0 3M12 3.5c-.8.9-.8 2.1 0 3"/></svg>
          <span className={styles.steam} aria-hidden="true"><i /><i /><i /></span>
        </span>
      </span>
      <span className={styles.term} aria-hidden="true">
        <span>&gt;&nbsp;</span>
        <span className={styles.box}>
          <span>{name}</span>
          <i className={styles.caret} />
        </span>
      </span>
    </a>
  );
}
