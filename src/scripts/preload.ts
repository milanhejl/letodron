import htmx from 'htmx.org';
import 'htmx-ext-preload';

// The module can load after DOMContentLoaded, so process the new attributes explicitly.
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
  if (link.origin === location.origin && link.pathname !== location.pathname &&
      link.pathname.endsWith('/') && !link.hasAttribute('download')) {
    link.setAttribute('preload', 'mouseover');
    htmx.process(link);
  }
}
