# Vent website: what changed

Newest first. For page descriptions and hosting notes, see `README.txt`.

## 24 December 2026

### Fixed
- **eSIM page, "Calls and texts, not just data" card:** the UK flag was
  stretched over the "United Kingdom" label and hid its text. The flag is
  removed, and the label now shows the country, "Data + Voice + SMS" and the
  call button. (`esim.html`)

### Added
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
