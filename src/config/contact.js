// Real clinic details (from Google Business Profile)
export const CLINIC = {
  name: 'Physiotherapy Clinic By Dr Momena Rubab',
  phoneDisplay: '0309 9945871',
  phoneIntl: '+923099945871',
  whatsappNumber: '923099945871',
  whatsappUrl: 'https://wa.me/923099945871',
  mapsUrl: 'https://maps.app.goo.gl/rAV47ivpAYMjDqP39',
  socials: {
    instagram: 'https://www.instagram.com/drmomenarubab',
    facebook: 'https://www.facebook.com/profile.php?id=61592821960531&mibextid=ZbWKwL',
    tiktok: 'https://www.tiktok.com/@drmomenarubab',
  },
};

export const whatsappLink = (message) =>
  message
    ? `${CLINIC.whatsappUrl}?text=${encodeURIComponent(message)}`
    : CLINIC.whatsappUrl;
