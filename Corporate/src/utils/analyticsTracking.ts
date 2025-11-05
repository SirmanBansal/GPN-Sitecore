// Updated GA Tracking Utils based on GATracking class functionality

interface DataLayerEvent {
  [key: string]: string | number | boolean | undefined;
}

export const addGAAttributes = (element: Element | null): void => {
  if (!element) return;

  // Check if manually overridden
  const hasManualOverride =
    element.hasAttribute('data-ea-zone') ||
    element.hasAttribute('data-ea-type') ||
    element.hasAttribute('data-ea-link');

  if (hasManualOverride) return;

  // Determine location
  let location = 'Body';
  if (document.querySelector('header')?.contains(element)) location = 'Header';
  if (document.querySelector('footer')?.contains(element)) location = 'Footer';

  // Generate link text
  const text = element.textContent?.replace(/\s+/g, ' ').trim() || 'Unnamed';
  const linkText = `${window.location.pathname}|${fixForCloudflare(text)}`;

  // Apply attributes
  element.setAttribute('data-ea-zone', location);
  element.setAttribute('data-ea-type', 'click');
  element.setAttribute('data-ea-link', linkText);
  element.setAttribute('data-ea-title', document.title);
};

export const observeCTAs = (): void => {
  // 1. Initial tagging of existing CTAs (same as eaTracking)
  document
    .querySelectorAll(
      "a:not([data-ea-link]), a.btn:not([data-ea-link]), a[class*='link']:not([data-ea-link])"
    )
    .forEach((el) => addGAAttributes(el));

  // 2. Set up MutationObserver for dynamically added CTAs
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;

        if (
          node.matches(
            "a:not([data-ea-link]), a.btn:not([data-ea-link]), a[class*='link']:not([data-ea-link])"
          )
        ) {
          addGAAttributes(node);
        }

        node
          .querySelectorAll(
            "a:not([data-ea-link]), a.btn:not([data-ea-link]), a[class*='link']:not([data-ea-link])"
          )
          .forEach(addGAAttributes);
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
};

const fixForCloudflare = (original: string): string => {
  let linkText = original.trim();
  const words = ['select', 'start', 'more'];
  const replacementWordOnly = '~$1~';
  const replacementMultipleWords = '~$1~ $2';

  words.forEach((element) => {
    const regexWordOnly = new RegExp(`^(${element})$`, 'i');
    const regexMultipleWords = new RegExp(`^(${element})[\\s]+(.*)$`, 'i');

    linkText = linkText.replace(regexWordOnly, replacementWordOnly);
    linkText = linkText.replace(regexMultipleWords, replacementMultipleWords);
  });

  return linkText;
};

export const trackUserInteractions = (): void => {
  document.addEventListener('click', (event) => {
    const element = (event.target as Element).closest("a.btn, a[class^='link-']");
    if (!element) return;

    const dataLayer: DataLayerEvent[] =
      (window as { dataLayer?: DataLayerEvent[] }).dataLayer || [];

    dataLayer.push({
      event: 'cta_click',
      eventCategory: 'User Engagement',
      eventAction: 'Click',
      eventLabel:
        (element as HTMLElement)?.innerText || element.getAttribute('aria-label') || 'Unnamed CTA',
      pagePath: window.location.pathname,
      pageTitle: document.title,
      eaZone: element.getAttribute('data-ea-zone') || 'Body',
      eaType: element.getAttribute('data-ea-type') || 'click',
      eaLink: element.getAttribute('data-ea-link') || window.location.pathname,
    });
  });
};

export const initializeAnalyticsTracking = (): void => {
  observeCTAs();
  trackUserInteractions();
};
