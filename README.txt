Vent website (static files)

Pages
  index.html     Home (the Main iteration)
  esim.html      Vent eSIM
  business.html  Vent for Business
  easypay.html   EasyPay, sell crypto for cash
  safewallet.html  SafeWallet, hold funds as vUSD
  sell-*.html    Sell pages: bitcoin, usdt, usdc, bnb, solana
  under-construction.html  For pages that are not built yet. Add a name to the
                 link to show it in the heading, for example #vlearn. The
                 names are listed at the end of the file.
  signup.html    Web sign-up and log in (passwordless, emailed code).
                 signup.html#login opens the Log in view.
  img/           All photos, flags and images used by the pages

Hosting
  Plain static HTML, CSS and JavaScript. No build step and no server code.
  Upload the whole folder (keep img/ next to the pages) to any static host,
  for example Netlify (drag the folder onto app.netlify.com/drop), Vercel,
  Cloudflare Pages or GitHub Pages. index.html is the home page.

Before going live
  1. Store links are set (data-ios, data-and and the links in each class="dlm"
     menu). Phones go straight to their store.
  2. Placeholder links: "Sell your first crypto" and "Open SafeWallet" on the
     last sign-up screen still point to "#". "About Us"
     and "Contact" open the current vent.africa, so keep or
     rebuild those pages if this site replaces it.
  3. Photos are AI-generated stand-ins. Swap in real photography if you prefer
     (same file names in img/ keep the pages working).
  4. Sign-up is front-end only: the code, ID, selfie and bank checks are
     simulated. Connect it to Vent's backend before real users sign up.
  5. Phone screens marked "Illustrative" on the eSIM page are mock UI.
Fonts load from Google Fonts (Figtree, IBM Plex Sans).
