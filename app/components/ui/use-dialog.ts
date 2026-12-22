import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

const dialogs: HTMLElement[] = [];

export function useDialog(open: boolean, close: () => void) {
  const lenis = useLenis();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close);
  useEffect(() => { closeRef.current = close; });

  useEffect(() => {
    const node = ref.current;
    if (!open || !node) return;
    const previous = document.activeElement;
    dialogs.push(node);
    lenis?.stop();
    document.documentElement.classList.add('scroll-locked');
    node.querySelector('button')?.focus({ preventScroll: true });

    function onKey(event: KeyboardEvent) {
      if (!node || dialogs.at(-1) !== node || event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      }
      if (event.key !== 'Tab') return;
      const controls = Array.from(node.querySelectorAll<HTMLElement>(
        'button:enabled, a[href], input:enabled, textarea:enabled, select:enabled, [tabindex="0"]'
      )).filter(el => el.getClientRects().length);
      const first = controls[0];
      const last = controls.at(-1);
      if (!node.contains(document.activeElement) ||
          document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      dialogs.splice(dialogs.indexOf(node), 1);
      if (!dialogs.length) {
        document.documentElement.classList.remove('scroll-locked');
        lenis?.start();
      }
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  return ref;
}
