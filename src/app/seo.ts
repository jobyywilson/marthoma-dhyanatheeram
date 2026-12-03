import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const siteOrigin = 'https://marthomadhyanatheeram.com';

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  update(title: string, description: string, path: string, noindex = false): void {
    const url = new URL(path, siteOrigin).href;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' });
    for (const [property, content] of Object.entries({
      'og:type': 'website', 'og:site_name': 'Mar Thoma Dhyanatheeram',
      'og:locale': 'en_IN', 'og:title': title, 'og:description': description,
      'og:url': url, 'og:image': `${siteOrigin}/assets/social-preview.jpg`,
      'og:image:width': '1200', 'og:image:height': '630',
      'og:image:alt': 'Palms and gardens beside Ashtamudi Lake at Mar Thoma Dhyanatheeram',
    })) this.meta.updateTag({ property, content });
    for (const [name, content] of Object.entries({
      'twitter:card': 'summary_large_image', 'twitter:title': title,
      'twitter:description': description, 'twitter:image': `${siteOrigin}/assets/social-preview.jpg`,
      'twitter:image:alt': 'The Ashtamudi waterfront at Mar Thoma Dhyanatheeram',
    })) this.meta.updateTag({ name, content });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    // Error pages must not suggest that the homepage is their canonical version.
    if (noindex) canonical.remove();
    else canonical.href = url;

    let schema = this.document.getElementById('site-schema');
    if (!schema) {
      schema = this.document.createElement('script');
      schema.id = 'site-schema';
      schema.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['Organization', 'Place'], '@id': `${siteOrigin}/#retreat`,
          name: 'Mar Thoma Dhyanatheeram', url: `${siteOrigin}/`,
          description: 'A lakeside spiritual retreat and meditation centre in Perungalam, Kollam, Kerala.',
          logo: `${siteOrigin}/assets/dhyanatheeram-logo-small.webp`,
          image: `${siteOrigin}/assets/social-preview.jpg`,
          telephone: '+91-85477-99080', email: 'marthomadhyanatheeram@gmail.com',
          address: {
            '@type': 'PostalAddress', streetAddress: 'Perungalam P.O., Arinalloor (via)',
            addressLocality: 'Kollam', addressRegion: 'Kerala', postalCode: '690538', addressCountry: 'IN',
          },
          geo: { '@type': 'GeoCoordinates', latitude: 8.9855615, longitude: 76.5956875 },
          hasMap: 'https://www.google.com/maps/search/?api=1&query=8.9855615%2C76.5956875',
        },
        {
          '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: `${siteOrigin}/`,
          name: 'Mar Thoma Dhyanatheeram',
          alternateName: ['Mar Thoma Dhyanatheeram', 'Dhyanatheeram Kollam'],
          publisher: { '@id': `${siteOrigin}/#retreat` },
        },
        ...noindex ? [] : [{
          '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description,
          inLanguage: 'en-IN', isPartOf: { '@id': `${siteOrigin}/#website` }, about: { '@id': `${siteOrigin}/#retreat` },
        }],
      ],
    });
  }
}
