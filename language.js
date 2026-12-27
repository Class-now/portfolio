const translations = [...document.querySelectorAll("[data-en]")].map(element => {
  const attribute = ["alt", "aria-label", "content"].find(name => element.hasAttribute(name));
  return {
    element,
    attribute,
    japanese: attribute ? element.getAttribute(attribute) : element.textContent,
    english: element.dataset.en
  };
});

const links = [...document.querySelectorAll("[data-language]")];
// 英語で見ている人は、移った先でも英語にする。入口に英語版は無いので動画のページへ送る
const pages = [...document.querySelectorAll("a[href$='/']:not([data-language])")]
  .filter(link => link.origin === location.origin)
  .map(link => ({ link, href: link.getAttribute("href") }));

function showLanguage() {
  const language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ja";
  document.documentElement.lang = language;

  for (const { element, attribute, japanese, english } of translations) {
    const value = language === "en" ? english : japanese;
    if (attribute) {
      element.setAttribute(attribute, value);
    } else {
      element.textContent = value;
    }
  }

  for (const { link, href } of pages) {
    link.setAttribute("href", language === "en" ? (href === "/" ? "/portfolio/" : href) + "?lang=en" : href);
  }

  for (const link of links) {
    if (link.dataset.language === language) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

for (const link of links) {
  link.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (document.documentElement.lang === link.dataset.language) return;

    const url = new URL(location.href);
    url.searchParams.set("lang", link.dataset.language);
    history.pushState(null, "", url);
    showLanguage();
  });
}

window.addEventListener("popstate", showLanguage);
showLanguage();
