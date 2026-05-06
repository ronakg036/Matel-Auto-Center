import { useEffect } from 'react';

const setMetaTag = (selector, attributes) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
};

const setLinkTag = (selector, attributes) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
};

export const Seo = ({ title, description, keywords }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      setMetaTag('meta[name="description"]', {
        name: 'description',
        content: description,
      });

      setMetaTag('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      });

      setMetaTag('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      });
    }

    if (title) {
      setMetaTag('meta[property="og:title"]', {
        property: 'og:title',
        content: title,
      });

      setMetaTag('meta[name="twitter:title"]', {
        name: 'twitter:title',
        content: title,
      });
    }

    if (keywords) {
      setMetaTag('meta[name="keywords"]', {
        name: 'keywords',
        content: keywords,
      });
    }

    setMetaTag('meta[name="robots"]', {
      name: 'robots',
      content: 'index, follow, max-image-preview:large',
    });

    setMetaTag('meta[name="theme-color"]', {
      name: 'theme-color',
      content: '#0b1220',
    });

    setMetaTag('meta[name="color-scheme"]', {
      name: 'color-scheme',
      content: 'dark',
    });

    setLinkTag('link[rel="canonical"]', {
      rel: 'canonical',
      href: window.location.origin + window.location.pathname,
    });
  }, [description, keywords, title]);

  return null;
};