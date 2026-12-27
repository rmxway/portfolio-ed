import { useEffect, type RefObject } from 'react';

interface UseClickOutsideOptions {
    enabled?: boolean;
    excludeRef?: RefObject<HTMLElement | null>;
}

export function useClickOutside(targetRef: RefObject<HTMLElement | null>, onOutside: () => void, { enabled = true, excludeRef }: UseClickOutsideOptions = {}) {
    useEffect(() => {
        if (!enabled) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!(event.target instanceof Node)) return;
            if (targetRef.current?.contains(event.target) || excludeRef?.current?.contains(event.target)) return;

            onOutside();
        };

        document.addEventListener('pointerdown', handlePointerDown);

        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, [enabled, excludeRef, onOutside, targetRef]);
}
