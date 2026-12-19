import { useEffect } from 'react';

/**
 * Updates document title, meta description, Open Graph tags, canonical link,
 * and friendly visibility-change tab title when the browser tab loses focus.
 * @param {{ title: string, description?: string, path?: string }} options
 */
export const useDocumentMeta = ({ title, description, path = '/' }) => {
  useEffect(() => {
    const fullTitle = title.includes('Sahil') ? title : `${title} | Sahil`;
    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const baseUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
    const canonicalHref = `${baseUrl.replace(/\/$/, '')}${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    const onVisibilityChange = () => {
      document.title = document.hidden ? 'Come back, I am still building' : fullTitle;
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      document.title = fullTitle;
    };
  }, [title, description, path]);
};
