Vent website (built with Astro)

Run it
  You need Node.js 22.23.4 or newer (24 recommended).
    npm install        once, after downloading the project
    npm run dev        opens the site at http://localhost:4321, updates as you edit
    npm run build      makes the finished site in dist/
  In Windows PowerShell, type npm.cmd instead of npm if scripts are blocked.

Where things are
  src/pages/       One file per page. The file name is the address:
                   easypay.astro becomes /easypay.html
  src/layouts/     Page.astro is the frame around every page.
                   SellPage.astro is the template for the five sell pages.
  src/components/  Header, MobileMenu, Footer and Logo, shared by every page
  src/data/        nav.js: header and mobile menu links for each page
                   coins.js: the words, colour and icon for each sell page
  src/styles/      global.css is for every page, the others are for one page
  src/scripts/     Header and menu, and the "Download the app" buttons
  public/img/      All photos, flags and images

Pages
  index            Home (the Main iteration)
  esim             Vent eSIM
  business         Vent for Business
  easypay          EasyPay, sell crypto for cash
  safewallet       SafeWallet, hold funds as vUSD
  sell-*           Sell pages: bitcoin, usdt, usdc, bnb, solana
  under-construction  For pages that are not built yet. Add a name to the link
                   to show it in the heading, for example
                   under-construction.html#vlearn. The names are listed at the
                   end of the file.
  signup           Web sign-up and log in (passwordless, emailed code).
                   signup.html#login opens the Log in view.

Add a sell page
  1. Add the coin to src/data/coins.js.
  2. Add its header to src/data/nav.js.
  3. Copy src/pages/sell-usdt.astro and change the coin name.
  4. Add it to the footer in src/components/Footer.astro.

Hosting
  netlify.toml tells Netlify to run npm run build and publish dist/.
  For any other static host, upload what is inside dist/.

Before going live
  1. Store links are set (data-ios, data-and and the links in each class="dlm"
     menu). Phones go straight to their store.
  2. Placeholder links: "Sell your first crypto" and "Open SafeWallet" on the
     last sign-up screen still point to "#". "About Us"
     and "Contact" open the current vent.africa, so keep or
     rebuild those pages if this site replaces it.
  3. Photos are AI-generated stand-ins. Swap in real photography if you prefer
     (same file names in public/img/ keep the pages working).
  4. Sign-up is front-end only: the code, ID, selfie and bank checks are
     simulated. Connect it to Vent's backend before real users sign up.
  5. Phone screens marked "Illustrative" on the eSIM page are mock UI.
Fonts load from Google Fonts (Figtree, IBM Plex Sans).
