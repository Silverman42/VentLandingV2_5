// The header and mobile menu for each page.
//   badge    label beside the logo (pages without one show the Personal / Business switch)
//   account  which side of the switch is on: 'personal' or 'business'
//   links    links in the header on a computer
//   menu     links in the mobile menu
//   rows     the two large rows at the top of the mobile menu
//   get      where "Get the app" goes
const business = { href: 'business.html', name: 'Vent for Businesses', text: 'Accept crypto, receive local currency' };
const esim = { href: 'esim.html', name: 'Travel eSIM', text: 'Digital SIM plans for any destination' };
const personal = { href: 'index.html', name: 'Vent Personal', text: 'Crypto to cash, in seconds' };
const home = { ...personal, name: 'Vent home' };

const homeLink = ['index.html', 'Vent home'];
const products = [['#how', 'How it works'], ['#try', 'Try it'], ['#faq', 'FAQ']];
const sell = [['#how', 'How it works'], ['#ways', 'Cash out or store'], ['#faq', 'FAQ']];
const main = [['#products', 'Products'], ['#reviews', 'Reviews'], ['#safety', 'Safety'], ['#faq', 'FAQ']];
const fromHome = main.map(([href, name]) => [`index.html${href}`, name]);
const withoutSafety = (links) => links.filter(([, name]) => name !== 'Safety');

const sellPage = (coin) => ({ badge: `Sell ${coin}`, links: sell, menu: [...sell, homeLink], rows: [business, esim], get: '#get' });
const productPage = (name) => ({ badge: name, links: products, menu: [...products, homeLink], rows: [business, esim], get: '#get' });

export const nav = {
  index: { account: 'personal', links: withoutSafety(main), menu: main, rows: [business, esim], get: '#get' },
  easypay: productPage('EasyPay'),
  safewallet: productPage('SafeWallet'),
  business: {
    account: 'business',
    label: 'Business',
    links: [['#accept', 'Accept crypto'], ['#why', 'Why Vent'], ['#faq', 'FAQ']],
    menu: [['#accept', 'Accept crypto'], ['#why', 'Why Vent'], ['#safety', 'Safety'], ['#faq', 'FAQ']],
    rows: [personal, esim],
    get: '#get',
  },
  esim: {
    badge: 'eSIM',
    label: 'eSIM',
    links: [['#destinations', 'Destinations'], ['#how', 'How it works'], ['#faq', 'FAQ']],
    menu: [['#destinations', 'Destinations'], ['#how', 'How it works'], ['#faq', 'FAQ']],
    rows: [business, home],
    get: '#get',
    backArrow: true,
  },
  signup: { account: 'personal', links: withoutSafety(fromHome), menu: fromHome, rows: [business, esim], get: 'index.html#get' },
  'under-construction': {
    badge: 'Coming soon',
    links: [['easypay.html', 'EasyPay'], ['safewallet.html', 'SafeWallet'], ['esim.html', 'Travel eSIM']],
    menu: [['easypay.html', 'EasyPay'], ['safewallet.html', 'SafeWallet'], homeLink],
    rows: [business, esim],
    get: 'index.html#get',
  },
  'sell-bitcoin': sellPage('Bitcoin'),
  'sell-usdt': sellPage('USDT'),
  'sell-usdc': sellPage('USDC'),
  'sell-bnb': sellPage('BNB'),
  'sell-solana': sellPage('Solana'),
};
