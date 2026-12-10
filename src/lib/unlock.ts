/** Appelle `cb` dès que le loader a levé le verrou de défilement (data-scroll-lock sur <html>). */
export function onUnlock(cb: () => void): () => void {
  const html = document.documentElement;
  if (!html.hasAttribute("data-scroll-lock")) {
    cb();
    return () => {};
  }
  const mo = new MutationObserver(() => {
    if (html.hasAttribute("data-scroll-lock")) return;
    mo.disconnect();
    cb();
  });
  mo.observe(html, { attributes: true, attributeFilter: ["data-scroll-lock"] });
  return () => mo.disconnect();
}
