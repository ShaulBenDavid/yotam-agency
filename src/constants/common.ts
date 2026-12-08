export const WEBSITE_URL = 'https://www.flysan.co.il';

export const contactData = {
  email: 'info@flysan.co.il',
  phone: '972-55-507-5024+',
};

const phoneDigits = contactData.phone.replace(/[+-]/g, '');

// Local Israeli format is more familiar to visitors than +972.
export const displayPhone = '055-507-5024';

export const whatsappPrefilledMessage =
  'היי, אני מתכנן/ת טיול ליפן ואשמח לשמוע על תכנון בהתאמה אישית';

export const contactLinks = {
  tel: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    whatsappPrefilledMessage
  )}`,
  mail: `mailto:${contactData.email}`,
};
