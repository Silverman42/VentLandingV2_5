Vent website (static files)

Pages
  index.html     Home (the Main iteration)
  esim.html      Vent eSIM
  business.html  Vent for Business
  easypay.html   EasyPay, sell crypto for cash (not linked from the other pages yet)
  safewallet.html  SafeWallet, hold funds as vUSD (not linked from the other pages yet)
  signup.html    Web sign-up and log in (passwordless, emailed code).
                 signup.html#login opens the Log in view.
  img/           All photos, flags and images used by the pages

Hosting
  Plain static HTML, CSS and JavaScript. No build step and no server code.
  Upload the whole folder (keep img/ next to the pages) to any static host,
  for example Netlify (drag the folder onto app.netlify.com/drop), Vercel,
  Cloudflare Pages or GitHub Pages. index.html is the home page.

Before going live
  1. Store links: search the pages for data-ios="#" and data-and="#" and
     replace "#" with the App Store and Google Play URLs (also the two links
     inside each class="dlm" menu). Once set, phones go straight to their store.
  2. Placeholder links: buttons such as "Sign up on the web", "Contact support",
     and some footer links still point to "#". Point them at the real pages.
  3. Photos are AI-generated stand-ins. Swap in real photography if you prefer
     (same file names in img/ keep the pages working).
  4. Sign-up is front-end only: the code, ID, selfie and bank checks are
     simulated. Connect it to Vent's backend before real users sign up.
  5. Phone screens marked "Illustrative" on the eSIM page are mock UI.
Fonts load from Google Fonts (Figtree, IBM Plex Sans).
