/**
 * Site-wide settings. Every value starting with "TODO" still needs real data and shows as a dashed box.
 * Nothing here is secret: it all ends up in the public website.
 */
interface SiteConfig {
  siteUrl: string;
  form: { endpoint: string; accessKey: string };
  phone: string;
  whatsappNumber: string;
  email: string;
  showPartners: boolean;
  partners: string[];
  testimonials: { quote: string; by: string }[];
}

export const config: SiteConfig = {
  // TODO: site URL. Your real domain, no trailing slash. Used for the sitemap, canonical links and share previews.
  siteUrl: 'https://lck-kidslab.vercel.app',

  form: {
    // TODO: form endpoint, e.g. 'https://formspree.io/f/xxxxxxx' or 'https://api.web3forms.com/submit'.
    // While this is empty the form shows a notice and can't be sent.
    endpoint: '',
    // Web3Forms only: its public access key. Leave empty for Formspree.
    accessKey: '',
  },

  // Shown as written. Calls go to the same number.
  phone: '+65 8856 7338',
  // Country code first. Spaces and + are fine. Assumed to be the same number as the phone: change it if not.
  whatsappNumber: '+65 8856 7338',
  email: 'hello@lck.com.sg',

  // "Groups we've worked with". Turn on only once the list holds real, approved names.
  showPartners: false,
  partners: [],

  // "What parents say". Replace each TODO with a real quote, used with the parent's permission.
  testimonials: [
    { quote: 'TODO: parent quote, e.g. what their child enjoyed', by: "TODO: parent's name, parent of [child's name]" },
    { quote: 'TODO: parent quote, e.g. what their child learnt', by: "TODO: parent's name, parent of [child's name]" },
    { quote: 'TODO: parent quote, e.g. why they came back', by: "TODO: parent's name, parent of [child's name]" },
  ],
};

export const brand = {
  name: 'LCK Tech Kids Lab',
  tagline: 'Create · Code · Build · Innovate',
};
