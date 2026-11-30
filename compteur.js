/* Compteur agrégé du blog : aucune donnée de navigation ni identifiant envoyé. */
(() => {
  if (location.origin !== "https://jodymbuilu.diela.org") return;
  const count = () => fetch("https://blog-jody-compteur.jodymbuilu.workers.dev/v1/views", {
    method: "POST", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", keepalive: true
  }).then(response => {
    if (!response.ok) throw new Error("Counter unavailable");
    return response.json();
  }).then(({ views }) => {
    const label = document.getElementById("blog-pageviews");
    if (!label || !Number.isSafeInteger(views) || views < 0) return;
    label.textContent = "Visiteurs : " + new Intl.NumberFormat("fr-CA").format(views);
    label.title = "Nombre de pages consultées, et non de visiteurs uniques.";
    label.hidden = false;
  }).catch(() => {});
  if (document.prerendering) document.addEventListener("prerenderingchange", count, {once: true});
  else count();
})();
