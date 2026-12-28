// Language menu: close after a click outside or Escape. It opens and works without this script.
const language = document.querySelector<HTMLDetailsElement>('.p-language');
document.addEventListener('click', event => {
  if (language?.open && event.target instanceof Node && !language.contains(event.target)) language.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && language?.open) { language.open = false; language.querySelector('summary')?.focus(); }
});

// GitHub Pages serves one 404 page for every address, so match its language to the address.
type Copy = { title: string; body: string; backTo: string; skip: string; language: string; languageName: string; home: string; navLabel: string; domains: Record<string, string>; footerHeading: string; footerAccent: string; toronto: string; copyright: string };
const notFound = document.querySelector<HTMLElement>('[data-localized-404]');
if (notFound) {
  try {
    const copy = JSON.parse(notFound.dataset['404Copy'] ?? '{}') as Record<string, Copy>;
    const requested = window.location.pathname.split('/').filter(Boolean)[0] ?? 'en';
    const locale = copy[requested] ? requested : 'en';
    const text = copy[locale];
    const root = locale === 'en' ? '/' : `/${locale}/`;
    const set = (selector: string, value: string) => { const element = document.querySelector(selector); if (element) element.textContent = value; };
    const link = (selector: string, href: string) => { const element = document.querySelector<HTMLAnchorElement>(selector); if (element) element.href = href; };
    document.documentElement.lang = locale;
    document.title = `${text.title} — Johnaverse`;
    set('[data-404-title]', text.title);
    set('[data-404-body]', text.body);
    set('[data-404-home]', text.backTo);
    set('[data-skip]', text.skip);
    set('[data-language-label]', `${text.language}: `);
    set('[data-language-name]', text.languageName);
    set('[data-footer-heading]', text.footerHeading);
    set('[data-footer-accent]', text.footerAccent);
    set('[data-footer-location]', `Johnathan L. · ${text.toronto}`);
    set('[data-footer-copyright]', text.copyright.replace('{year}', String(new Date().getFullYear())));
    link('[data-404-home]', root);
    link('[data-header-home]', root);
    link('[data-footer-home]', root);
    document.querySelector('[data-header-home]')?.setAttribute('aria-label', text.home);
    document.querySelector('[data-header-nav]')?.setAttribute('aria-label', text.navLabel);
    document.querySelectorAll<HTMLAnchorElement>('[data-domain-nav]').forEach(item => {
      const domain = item.dataset.domainNav ?? '';
      item.textContent = text.domains[domain] ?? item.textContent;
      item.href = `${root}${domain}/`;
    });
    document.querySelectorAll<HTMLAnchorElement>('.p-language [hreflang]').forEach(item => {
      if (item.hreflang === locale) item.setAttribute('aria-current', 'true'); else item.removeAttribute('aria-current');
    });
  } catch { /* The static English 404 remains usable if localization data cannot be read. */ }
}
