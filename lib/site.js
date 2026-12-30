export const site = {
  name: 'Locales Palmitas',
  url: 'https://localespalmitas.flatlatte.com',
  address: 'Av. Universidad #1812, Coatzacoalcos, Veracruz',
  phone: '+52 921 111 1399',
  tel: '+529211111399',
  whatsapp: '529211111399',
  email: 'localespalmitas@gmail.com',
  hours: 'Lunes a sábado · 11:00 a 18:00',
  facebook: 'https://www.facebook.com/localespalmitas',
  formAction: 'https://formspree.io/f/mrbpezyj',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d947.88773370762!2d-94.4613581260023!3d18.13851734955624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85e9838488f608a3%3A0x9fa14912dabb2c06!2sRenta%20locales%20Palmitas!5e0!3m2!1sen!2smx!4v1742344045904!5m2!1sen!2smx',
};
export const whatsapp = (message = 'Hola, me interesa conocer los locales en renta. ¿Me pueden dar más información?') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
export const photo = (name) => `/assets/img/${name}.webp`;
export const property = {
  title: 'Local comercial en segundo piso',
  price: '$3,500 MXN',
  area: '18 m²',
  rooms: '2',
  baths: '1',
  floor: 'Segundo piso',
  gallery: ['property-slide/property-slide-1','property-slide/property-slide-2','property-slide/property-slide-3'],
  cards: ['properties/property-1','properties/property-2','properties/property-3'],
};
