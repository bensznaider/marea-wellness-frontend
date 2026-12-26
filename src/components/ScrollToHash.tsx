import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

// Client-side navigations don't scroll on their own; back/forward and the first load are handled by the browser.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
}
