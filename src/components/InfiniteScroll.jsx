import React, { useEffect, useRef } from "react";

export default function InfiniteScroll({ hasMore, onLoadMore, rootMargin = "600px" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!hasMore) return;
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) onLoadMore?.();
    }, { rootMargin });
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMore, onLoadMore, rootMargin]);
  return <div ref={ref} />;
}
