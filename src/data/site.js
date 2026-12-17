import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, buildWhatsAppUrl } from '../utils/whatsapp.js'

export const siteInfo = {
  name: 'Instituto de Administración Pública del Estado de Veracruz, A.C.',
  shortName: 'Instituto de Administración Pública de Veracruz',
  brandName: 'IAP Veracruz',
  alternateNames: ['IAP Veracruz', 'IAP'],
  siteUrl: 'https://iapveracruz.edu.mx',
  foundedYear: 1973,
  phoneDisplay: '228 237 0893',
  phoneHref: 'tel:2282370893',
  phoneInternational: '+52-228-237-0893',
  phoneNote: 'Atención telefónica',
  whatsapp: {
    number: WHATSAPP_NUMBER,
    display: WHATSAPP_DISPLAY,
    href: buildWhatsAppUrl('Hola, me comunico desde el portal del IAP Veracruz para solicitar informes.'),
    directHref: buildWhatsAppUrl(),
    label: 'WhatsApp Business',
    ariaLabel: 'Enviar mensaje por WhatsApp Business al IAP Veracruz',
  },
  address: {
    streetAddress: 'Colmerillo No. 3, Nuevo Xalapa',
    addressLocality: 'Xalapa-Enríquez',
    addressRegion: 'Veracruz',
    postalCode: '91097',
    addressCountry: 'MX',
  },
  addressLines: [
    'Colmerillo No. 3, Nuevo Xalapa,',
    '91097 Xalapa-Enríquez, Veracruz.',
  ],
  city: 'Xalapa-Enríquez, Veracruz',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Colmerillo+No.+3%2C+Nuevo+Xalapa%2C+91097+Xalapa-Enr%C3%ADquez%2C+Veracruz',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Colmerillo%20No.%203%2C%20Nuevo%20Xalapa%2C%2091097%20Xalapa-Enr%C3%ADquez%2C%20Veracruz&output=embed',
}

export const socialLinks = [
  {
    id: 'instagram',
    label: 'Instagram',
    ariaLabel: 'Instagram oficial del IAP Veracruz',
    href: 'https://www.instagram.com/iap.veracruz?jplx=ZHdheXRvaDd2aW9v',
    canonicalHref: 'https://www.instagram.com/iap.veracruz',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    ariaLabel: 'Facebook oficial del IAP Veracruz',
    href: 'https://www.facebook.com/IAP.Veracruz.Oficial/',
    canonicalHref: 'https://www.facebook.com/IAP.Veracruz.Oficial/',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    ariaLabel: 'TikTok oficial del IAP Veracruz',
    href: 'https://www.tiktok.com/@iap.veracruz?_r=1&_t=ZS-9BhyFGFHiDs',
    canonicalHref: 'https://www.tiktok.com/@iap.veracruz',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    ariaLabel: 'YouTube oficial del IAP Veracruz',
    href: 'https://www.youtube.com/@iap.veracruz',
    canonicalHref: 'https://www.youtube.com/@iap.veracruz',
  },
]

export const officialChannels = [
  ...socialLinks,
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    ariaLabel: siteInfo.whatsapp.ariaLabel,
    href: siteInfo.whatsapp.href,
  },
]
