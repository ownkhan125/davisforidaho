"use client";

import { useRef } from "react";
import { gsap, registerGsapPlugins } from "@/animations/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

/**
 * Scoped GSAP context hook.
 *
 * Runs `callback(scope)` inside a `gsap.context()` keyed to a returned ref.
 * All tweens created inside the callback are automatically cleaned up when
 * the component unmounts or `deps` change — preventing leaks during HMR
 * and route transitions.
 *
 * @param {(scope: HTMLElement) => void} callback
 *   Receives the DOM node attached to the returned ref. Use it as the root
 *   for `scope.querySelectorAll(...)` calls.
 * @param {Array} [deps=[]] Dependency list that re-runs the GSAP context.
 * @returns {React.RefObject<HTMLElement>}
 *   Attach to the element you want to scope animations within.
 */
export function useGsap(callback, deps = []) {
  const scopeRef = useRef(null);

  useIsomorphicLayoutEffect(() => {
    registerGsapPlugins();
    const ctx = gsap.context(() => callback?.(scopeRef.current), scopeRef);
    return () => ctx.revert();
  }, deps);

  return scopeRef;
}
