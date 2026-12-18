// Events for the Meta Pixel, which the layout's <head> loads on every page.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** The visitor opens a WhatsApp chat: about a property (its title), or from a page's floating button. */
export function trackContact(contentName: string): void {
  window.fbq?.('track', 'Contact', { content_name: contentName });
}

/** The visitor leaves for the booking engine to check dates and book a property. */
export function trackInitiateCheckout(propertyTitle: string): void {
  window.fbq?.('track', 'InitiateCheckout', { content_name: propertyTitle });
}
