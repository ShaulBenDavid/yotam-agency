export const reportConversion = (sendTo: string): void => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      value: 1.0,
      currency: 'ILS',
    });
  }
};

export type ContactClickChannel = 'whatsapp' | 'phone';

// Optional secondary-conversion labels (Google Ads "send_to" values, e.g.
// AW-123/abc). They are public identifiers, not secrets. When a label is not
// configured, nothing is sent.
const contactClickLabels: Record<ContactClickChannel, string | undefined> = {
  whatsapp: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL,
  phone: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_CONVERSION_LABEL,
};

export const reportContactClick = (channel: ContactClickChannel): void => {
  const sendTo = contactClickLabels[channel];

  if (!sendTo || typeof window === 'undefined' || !window.gtag) {
    return;
  }

  window.gtag('event', 'conversion', {
    send_to: sendTo,
    // Lets the page navigate to WhatsApp/the dialer without waiting.
    transport_type: 'beacon',
  });
};
