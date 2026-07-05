import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://promptconsultants.in',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/about-us',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/services',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/contact-us',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/clients',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/csr',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/media',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/spares',
      lastModified: new Date(),
    },
    {
      url: 'https://promptconsultants.in/careers',
      lastModified: new Date(),
    },
  ]
};
