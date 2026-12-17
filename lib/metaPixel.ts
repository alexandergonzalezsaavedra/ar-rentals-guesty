// Meta (Facebook / Instagram) Pixel. Same as Meta's snippet, but loaded only
// once the visitor accepts advertising cookies; see MetaPixel.tsx.

const META_PIXEL_ID = '29535145232805079';
const SCRIPT_URL = 'https://connect.facebook.net/en_US/fbevents.js';
/** Cookies the pixel sets on this site. */
const PIXEL_COOKIES = ['_fbp', '_fbc'];

interface Fbq {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
}

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Loads the pixel the first time; after a revoked consent, turns it back on. */
export function enableMetaPixel(): void {
  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }

  // Calls wait in the queue until Meta's script has loaded.
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = SCRIPT_URL;
  document.head.appendChild(script);

  fbq('init', META_PIXEL_ID);
  // Only the first page: Meta's script reports by itself each later page opened without a reload.
  fbq('track', 'PageView');
}

/** Stops the pixel, if it was loaded, and deletes its cookies. */
export function disableMetaPixel(): void {
  window.fbq?.('consent', 'revoke');

  // The pixel sets them on the widest domain it can (".vaivencol.com"), so each level is tried.
  const labels = window.location.hostname.split('.');
  const domains = ['', ...labels.map((_, index) => `; domain=.${labels.slice(index).join('.')}`)];

  for (const name of PIXEL_COOKIES) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
