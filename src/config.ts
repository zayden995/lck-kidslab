/**
 * Site-wide settings. Every value starting with "TODO" still needs real data.
 * Nothing here is secret: it all ends up in the public website.
 */
interface SiteConfig {
  siteUrl: string;
  form: { endpoint: string; accessKey: string };
  whatsappNumber: string;
  email: string;
  showTrustStrip: boolean;
  partners: string[];
  testimonials: { quote: string; name: string; organisation: string }[];
}

export const config: SiteConfig = {
  // TODO: site URL. Your real domain, no trailing slash. Used for the sitemap, canonical links and share previews.
  siteUrl: 'https://example.com',

  form: {
    // TODO: form endpoint, e.g. 'https://formspree.io/f/xxxxxxx' or 'https://api.web3forms.com/submit'.
    // While this is empty the form shows a notice and can't be sent.
    endpoint: '',
    // Web3Forms only: its public access key. Leave empty for Formspree.
    accessKey: '',
  },

  // Country code first, e.g. '65' followed by the 8-digit number. Spaces and + are fine.
  whatsappNumber: 'TODO: WhatsApp number',
  email: 'TODO: contact email',

  // Turn on only once the two lists below hold real, approved content.
  showTrustStrip: false,
  partners: [],
  testimonials: [],
};

export const brand = {
  name: 'LCK Tech Kids Lab',
  tagline: 'Create · Code · Build · Innovate',
};
