# Vent website: what changed

Newest first. For page descriptions and hosting notes, see `README.txt`.

## 31 December 2026

### Changed
- **The site is now an Astro project.** Visitors see the same pages at the same
  addresses. The header, mobile menu and footer are now one file each, and the
  five sell pages share one template. See `README.txt` for how to run it.
- Netlify now builds the site (`netlify.toml`).

## 30 December 2026

### Changed
- **Mobile menu, on every page:** "Vent for Businesses" and "Travel eSIM" are now
  rows with a short description and an arrow. "Get started" and "Get the app" sit
  at the bottom of the menu.
- **Home page title:** bigger on phones (52px) and tablets (64px), with tight line
  spacing. A changing phrase that is too wide for the screen shrinks to fit.

## 29 December 2026

### Added
- **Five sell pages:** Bitcoin, USDT, USDC, BNB and Solana (`sell-bitcoin.html`,
  `sell-usdt.html`, `sell-usdc.html`, `sell-bnb.html`, `sell-solana.html`). Each
  covers how a sale works, the coin's network, cashing out or keeping the value
  as vUSD, reviews and FAQs. The footer's "User guides" list on every page links
  to them.
- **EasyPay switch on the EasyPay page:** the steps now show turning EasyPay on
  for 15 minutes, 30 minutes or 1 hour.
- **Under construction page (`under-construction.html`):** used for airtime and
  data, "Get vUSD", "Vent Support" and "vLearn" until those pages are built. The
  part after `#` in the link names the page in its heading, for example
  `under-construction.html#vlearn`.

### Changed
- **Wording for v2.5:** SafeWallet is the default and holds money as vUSD.
  EasyPay is turned on for a set time to be paid to the bank. Updated on the
  home, EasyPay, SafeWallet, Business and sign-up pages.
- **Home page:** the heading now says "Loved by 65k+ people across Africa since
  2021", the title is bigger on phones, and the three texts under "Instant
  crypto-to-cash", "Your stable balance" and "Simple and fast trades" are even
  in length.
- **Darker text on light grey cards** on the home, EasyPay and SafeWallet pages,
  so it is easier to read.
- **New photo** on the EasyPay payouts card (`img/ep-payouts.jpg`).
- **Links to other sites** open in a new tab.
- **Footer:** "Accept crypto from customers" now reads "Get paid".
- **Home page "Pay someone" card:** the link now reads "Sign up on the web" and
  opens the sign-up page.

### Removed
- **"Careers" in the footer:** there is no careers page.

### Fixed
- **Links that were broken or went nowhere:** App Store and Google Play, terms,
  privacy and AML policies, about, contact and Vent Fam.

### Still to do
- "Sell your first crypto" and "Open SafeWallet" on the last sign-up screen need
  the real app addresses.
- Build the airtime and data, "Get vUSD", "Vent Support" and "vLearn" pages.
- "About Us" and "Contact" open pages on the current vent.africa.
  Keep or rebuild those pages if this site replaces it.
- Confirm which networks v2.5 accepts for USDC. The page says to use the network
  shown in the app.

## 28 December 2026

### Added
- **Links to EasyPay and SafeWallet:** the "Learn more" links on the home page's
  EasyPay and SafeWallet cards, and the footers on every page, now open the two
  new pages.
- **New photos on the EasyPay and SafeWallet cards:** six evening scenes, so the
  cards no longer repeat the home page's photos. The files are `img/ep-*.jpg`
  and `img/sw-*.jpg`.

### Changed
- **EasyPay and SafeWallet hero backgrounds:** dark navy with movement. Coins turn
  into cash on EasyPay, and a jumpy price line settles into a flat one on
  SafeWallet. Devices set to reduce motion see a still version.
- **EasyPay and SafeWallet photo cards:** the photos stay clear while you scroll,
  with shading only behind the words. The words and the payout alert are placed
  so they don't cover anyone's face.

## 27 December 2026

### Added
- **EasyPay page (`easypay.html`):** how selling crypto for cash works, a send
  simulator, supported coins and currencies, customer reviews and FAQs.
- **SafeWallet page (`safewallet.html`):** how holding funds as vUSD works, an
  interactive comparison of crypto price swings with vUSD, ways to move money in
  and out, customer reviews and FAQs. The price movement is simulated, not real
  market data.
- Both pages use the home page's design. No other page links to them yet.

## 26 December 2026

### Changed
- **eSIM page, "Connect as soon as you land" card:** the EU, US and GB letters on
  the photos are now flags.
- **eSIM page, "Connected from the moment you land" section:** the background is
  now white.
- **FAQs on the home, business and eSIM pages:** opening a question now closes the
  one that was open.
- **Home page, on phones:** the hero no longer shrinks into the next section as you
  scroll. Tablets and desktops keep the effect.

## 25 December 2026

### Changed
- **eSIM page, "Travel across multiple countries" card:** new animated artwork.
  A glass "Vent eSIM" card floats over a phone lying flat, in front of a glowing
  horizon. Country flags slide one by one behind a "Plans" label. The card is
  short, with equal padding on every side. New flag files are in `img/flags`.
  Devices set to reduce motion see a still version.

## 24 December 2026

### Changed
- **eSIM page, "Set up your eSIM in six steps":**
  - The phone now shows real Vent app screens instead of drawn mockups.
    (`img/app/esim-step1.webp` to `esim-step6.webp`)
  - The phone is drawn as an iPhone 17 Pro.
  - The space above and below the phone now matches its sides on desktop.
  - New motion: a slowly drifting background, a gently floating phone that
    tilts with the mouse on desktop, and smoother screen changes. The steps play only while the section is on screen, and stop
    advancing once a visitor picks one. Devices set to reduce motion get simple
    fades.
  - Step 1 now says to download the app and sign up or log in. Step 2 is now
    "Go to Lifestyle: Open the Lifestyle tab, then tap Travel."

### Removed
- **eSIM page, "Calls and texts, not just data" card:** the "United Kingdom"
  label, where a stretched UK flag was hiding the text.

### Added
- **eSIM page:** a "Sign up on the web" button beside "Download the app", as on
  the home and business pages.
- This changelog.

## 23 December 2026 (merged in pull request 1)

### Added
- **Web sign-up and log in** (`signup.html`). There is no password: people
  confirm their email with a 6-digit code. `signup.html#login` opens the log in
  view directly. The sign-up steps are:
  1. Email address, with an optional referral code, or Google / Apple
  2. 6-digit email code
  3. Country (Nigeria or Ghana), name, date of birth and phone number
  4. Identity: BVN or NIN in Nigeria, Ghana Card in Ghana, plus a selfie check
  5. Bank account for payouts
  6. 4-digit PIN, with a two-step sign-in option
- **Links to sign-up:** "Get started" on the home page, and "Sign up on the web"
  on the home and business pages.

### Changed
- **Footer:** a new mountain scene without the Vent logo on it, with a smaller
  image for small screens. (`img/footer-scene.jpg`, `img/footer-scene-sm.jpg`)
- **Compliance badges in the footer:** FINTRAC, NFIU and NDPC now show their
  logos instead of a generic shield icon. (`img/compliance/`)

## Still to do before launch

- **Connect sign-up to Vent's backend.** The page is front-end only. The email
  code, Google / Apple sign-in, ID, selfie and bank account checks are all
  simulated, and nothing is sent or saved.
- **Add real links** for the app stores and the footer links that still point
  to `#`.
- **Optional clean-up:** the pages no longer use `img/footer-mountain.webp`.
