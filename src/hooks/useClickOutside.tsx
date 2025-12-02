import { useEffect, useRef } from "react";

export function useClickOutside(onOutsideClick: () => void) {
    const ref = useRef<HTMLDivElement>(null);
     const triggerRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
    const handler = (e: MouseEvent) => {
        const isTarget = triggerRef.current?.contains(e?.target as Node) || ref.current?.contains(e.target as Node);
        if (!isTarget) {
          onOutsideClick();
        }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [ref, onOutsideClick]);

  return{
    ref,
    triggerRef
  }
}
