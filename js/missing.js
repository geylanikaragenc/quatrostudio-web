// GitHub Pages serves this same document for every missing route. Never redirect it.
{
  const languages = new Set(["tr", "en", "de"]);
  const names = {tr:"Dil", en:"Language", de:"Sprache"};
  const langNav = document.querySelector(".qs-missing-langs");
  const choices = [...langNav.querySelectorAll("a[data-locale]")];
  const panels = [...document.querySelectorAll(".qs-missing section[lang]")];
  const routeLocale = () => {
    const route = location.pathname.split("/").filter(Boolean);
    const candidate = route[0] === "demo" && route[1] === "berber" ? route[2] : route[0];
    return languages.has(candidate) ? candidate : "tr";
  };
  function apply(focus = false) {
    const fragment = location.hash.slice(1);
    const lang = languages.has(fragment) ? fragment : routeLocale();
    document.documentElement.lang = lang;
    langNav.setAttribute("aria-label", names[lang]);
    panels.forEach(section => { section.hidden = section.lang !== lang; });
    choices.forEach(a => {
      if (a.dataset.locale === lang) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    const heading = document.getElementById(lang);
    document.title = heading.textContent + " · QuaTro Studios";
    if (focus) heading.focus({ preventScroll: true });
  }
  try {
    const theme = localStorage.getItem("qs-tema");
    if (theme === "koyu" || theme === "acik") document.documentElement.dataset.theme = theme === "koyu" ? "dark" : "light";
  } catch {}
  apply();
  addEventListener("hashchange", () => apply(true));
  langNav.addEventListener("click", event => {
    const choice = event.target.closest("a[data-locale]");
    if (choice && location.hash === "#" + choice.dataset.locale && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) apply(true);
  });
}
