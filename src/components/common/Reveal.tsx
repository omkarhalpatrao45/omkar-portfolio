import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  immediate?: boolean;
  variant?: 'slide' | 'pop';
};

let scrollTriggerRegistered = false;

/**
 * Coordinates scroll-triggered entrances for the marked elements in a section.
 * Targets remain in normal document flow and are only hidden by GSAP after mount,
 * so a failed animation setup or reduced-motion preference leaves the page readable.
 */
export function Reveal({ children, className = '', direction, immediate = false, variant = 'slide' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = direction
      ? [root]
      : Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-side]'))
        .filter((target) => target.closest('.reveal') === root);
    if (targets.length === 0) return;

    if (!window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isMobile = window.matchMedia('(max-width: 700px)').matches;
    const distance = isMobile ? 44 : 150;
    let animationContext: gsap.Context | undefined;

    try {
      if (!immediate && !scrollTriggerRegistered) {
        gsap.registerPlugin(ScrollTrigger);
        scrollTriggerRegistered = true;
      }
      animationContext = gsap.context(() => {
        const groups = new Map<HTMLElement, HTMLElement[]>();
        targets.forEach((target) => {
          const group = target.closest<HTMLElement>('[data-reveal-group]');
          const triggerTarget = group && root.contains(group) ? group : target;
          groups.set(triggerTarget, [...(groups.get(triggerTarget) ?? []), target]);
        });

        groups.forEach((groupTargets, triggerTarget) => {
          const timeline = immediate
            ? gsap.timeline()
            : gsap.timeline({ scrollTrigger: {
              trigger: triggerTarget,
              start: 'top 80%',
              once: true,
              fastScrollEnd: true,
              invalidateOnRefresh: true,
            } });

          groupTargets.forEach((target, index) => {
            const side = direction ?? (target.dataset.revealSide === 'right' ? 'right' : 'left');
            const offset = side === 'left' ? -distance : distance;
            const position = index * 0.12;
            const from = variant === 'pop'
              ? { y: isMobile ? 22 : 36, scale: 0.975, autoAlpha: 0 }
              : { x: offset, autoAlpha: 0 };
            const to = variant === 'pop'
              ? { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power3.out', clearProps: 'transform,opacity,visibility' as const }
              : { x: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', clearProps: 'transform,opacity,visibility' as const };
            timeline.fromTo(target,
              from,
              to,
              position);

            const staggeredItems = target.querySelectorAll<HTMLElement>('[data-reveal-stagger] > *');
            if (staggeredItems.length > 0) {
              timeline.fromTo(staggeredItems,
                { x: isMobile ? 16 : 28, autoAlpha: 0 },
                {
                  x: 0,
                  autoAlpha: 1,
                  duration: 0.7,
                  stagger: 0.12,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity,visibility',
                }, position);
            }
          });
        });
      }, root);
    } catch {
      // If a browser blocks animation setup, make any partially prepared targets visible.
      const nestedTargets = targets.flatMap((target) => Array.from(target.querySelectorAll<HTMLElement>('[data-reveal-stagger] > *')));
      [...targets, ...nestedTargets].forEach((target) => {
        target.style.removeProperty('transform');
        target.style.removeProperty('opacity');
        target.style.removeProperty('visibility');
      });
      animationContext?.revert();
    }

    return () => animationContext?.revert();
  }, [direction, immediate]);

  return <div ref={ref} className={`reveal ${className}`} data-reveal-side={direction} data-reveal-immediate={immediate || undefined} data-reveal-variant={variant}>{children}</div>;
}
