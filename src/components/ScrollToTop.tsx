import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a tick for the target route's content to mount before scrolling to it.
      const id = hash.replace("#", "");
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };
      // Lazy-loaded pages can take a moment to mount, so retry for up to ~2s.
      if (!scrollToHash()) {
        let attempts = 0;
        const interval = setInterval(() => {
          if (scrollToHash() || ++attempts >= 20) clearInterval(interval);
        }, 100);
        return () => clearInterval(interval);
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
