const i = (name: string) => `/images/${name}`

export const IMG = {
  homeBg: i('home-bg.png'),
  mainAct: i('main-act.jpg'),
  story: i('story.jpg'),
  merchHeader: i('merch-header.jpg'),
  footerBg: i('footer-bg.png'),
}

export const LINKS = {
  // Ganti dengan akun Instagram resmi Djagoirenk.
  instagram: 'https://www.instagram.com/kopidjagoirenk.hq?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==',
  spotify: 'https://open.spotify.com/user/31ah3q3iqj7ppz4jbspipgp4gq3m?si=0c7621ce68c9443b',
  maps: 'https://maps.app.goo.gl/KQ92P4afbNuPRMww9',
}

export const NAV = [
  { id: 'home', label: 'HOME' },
  { id: 'menu', label: 'MENU' },
  { id: 'about', label: 'ABOUT' },
  { id: 'merch', label: 'MERCH' },
  { id: 'contact', label: 'CONTACT' },
]

export type Tone = 'cream' | 'navy'
export interface MenuItem {
  name: string // "\n" = baris baru
  desc: string
  price: string
  src: string
  tone: Tone
}

export const FEATURED: MenuItem[] = [
  {
    name: 'DJAGO EVERYDAY',
    desc: 'Jasmine blossom, creamy, floral.',
    price: '21K',
    src: i('setlist-djago-everyday.jpg'),
    tone: 'cream',
  },
  {
    name: 'IRENK PERKASA',
    desc: 'Sweet, Apple, Bright acidity',
    price: '18K',
    src: i('setlist-irenk-perkasa.jpg'),
    tone: 'navy',
  },
]

export const MORE: MenuItem[] = [
  { name: 'CHEESE CAKE\nLATTE', desc: 'Smooth, Creamy, Sweet.', price: '32K', src: i('menu-cheesecake-latte.png'), tone: 'cream' },
  { name: 'DIRTY LATTE', desc: 'Bold, Creamy, Rich.', price: '31K', src: i('menu-dirty-latte.png'), tone: 'navy' },
  { name: 'PINK MATCHA', desc: 'Soft, Fruity, Vibrant.', price: '32K', src: i('menu-pink-matcha.png'), tone: 'cream' },
  { name: 'MONTBLANC', desc: 'Velvety, Creamy, Balanced.', price: '30K', src: i('menu-montblanc.png'), tone: 'navy' },
  { name: 'AMERICANO', desc: 'Bold, Dark, Classic.', price: '18K', src: i('menu-americano.jpg'), tone: 'cream' },
  { name: 'CAPPUCINO', desc: 'Creamy, Comfort, Blend.', price: '20K', src: i('menu-cappuccino.png'), tone: 'navy' },
  { name: 'FILTER COFFE', desc: 'Clean, Light, Natural.', price: '18K', src: i('menu-filter.png'), tone: 'cream' },
  { name: 'PICCOLO', desc: 'Rich, Intense, Balanced.', price: '18K', src: i('menu-piccolo.png'), tone: 'navy' },
]

export const BACKSTAGE = [
  { src: i('backstage-1.jpg'), alt: 'Barista menggiling kopi di balik mesin espresso' },
  { src: i('backstage-2.jpg'), alt: 'Rak merchandise dan pakaian di dalam toko' },
  { src: i('backstage-3.jpg'), alt: 'Tampak depan kedai Djagoirenk' },
]

export const VALUES = [
  { icon: 'coffee', title: 'GOOD BEANS', sub: 'Selected coffee with character.' },
  { icon: 'music', title: 'GOOD MUSIC', sub: 'A place where coffee and music meet.' },
  { icon: 'users', title: 'GOOD PEOPLE', sub: 'Made for conversations and connections.' },
  { icon: 'smile', title: 'GOOD TIMES', sub: 'Come for the coffee, stay for the atmosphere.' },
] as const

export interface MerchSeries {
  title: string
  text: string[]
  textTop: number // offset teks dari atas blok (px desain)
  textWidth: number
  cols: string
  h: number
  ar: number
  imgs: { src: string; alt: string }[]
}

export const MERCH: MerchSeries[] = [
  {
    title: 'IRNK-\nMATAPISAU',
    text: [
      'Illustrated by Matapisau,',
      'this piece embodies the spirit that shaped Djago Irenk from the beginning:',
      '',
      'Defiance.',
      'Persistence.',
      'Conviction.',
    ],
    textTop: 49,
    textWidth: 389,
    cols: '435fr 435fr 435fr',
    h: 544,
    ar: 435 / 544,
    imgs: [
      { src: i('merch-1.jpg'), alt: 'IRNK-Matapisau, model memakai kaos lengan panjang' },
      { src: i('merch-2.jpg'), alt: 'IRNK-Matapisau, model duduk di tangga' },
      { src: i('merch-3.jpg'), alt: 'IRNK-Matapisau, detail desain' },
    ],
  },
  {
    title: 'IRNK-\nCOFFEBEANS',
    text: [
      'If you want to brew it yourself at home after trying it, these beans are also available for you to take home.',
      '',
      'Sometimes, enjoying coffee isn’t just about chasing new flavors—it’s also about making space to know the story behind every bean.',
    ],
    textTop: 78,
    textWidth: 705,
    cols: '438fr 429fr 438fr',
    h: 536,
    ar: 438 / 536,
    imgs: [
      { src: i('beans-1.jpg'), alt: 'Kemasan IRNK coffee beans' },
      { src: i('beans-2.jpg'), alt: 'Biji kopi IRNK' },
      { src: i('beans-3.jpg'), alt: 'Seri kolaborasi IRNK coffee beans' },
    ],
  },
  {
    title: 'IRNK-\nBOOTLAG',
    text: [
      'It’s not just about the coffee anymore—now you can bring the Djago vibes into your daily outfit! We’ve officially opened PRE-ORDERS for the limited-edition #DjagoWear .',
    ],
    textTop: 95,
    textWidth: 512,
    cols: '437fr 433fr 433fr',
    h: 542,
    ar: 437 / 542,
    imgs: [
      { src: i('bootlag-1.jpg'), alt: 'Pre-order IRNK-Bootlag' },
      { src: i('bootlag-2.jpg'), alt: 'Size chart IRNK-Bootlag' },
      { src: i('bootlag-3.jpg'), alt: 'Pre-order long sleeve IRNK-Bootlag' },
    ],
  },
]

export const ROAD = [
  { label: '01 / STORY', title: 'THE STORY BEHIND\nDJAGO IRENK', tone: 'red', href: '#about' },
  { label: '02 / MIXTAPE', title: 'COFFE , MUSIC,\nGOOD TASTE', tone: 'navy', href: LINKS.spotify },
  { label: '03 / LOCAL', title: 'A DAY IN JUNREJO', tone: 'orange', href: LINKS.maps },
] as const
