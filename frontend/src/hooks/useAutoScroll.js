import { useEffect, useRef } from "react";

export function useAutoScroll(dependencies) {
  const targetRef = useRef(null);

  useEffect(() => {
    targetRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [dependencies]);

  return targetRef;
}
