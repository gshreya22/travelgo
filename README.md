# TravelGo

A mobile-first React web app built from your Figma design, wired up for Firebase (Auth + Firestore).

## 1. Install & run locally

You'll need [Node.js](https://nodejs.org) (v18+) installed on your computer.

```bash
cd travelgo
npm install
npm run dev
```

This starts a dev server, usually at `http://localhost:5173`.

## 2. Set up Firebase (the database)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Add project**. Name it `TravelGo` (or anything).
2. Once created, click the **`</>`  (Web)** icon to register a web app. Give it a nickname, skip hosting for now.
3. Firebase will show you a `firebaseConfig` object with keys like `apiKey`, `authDomain`, etc. **Copy that whole block.**
4. Open `src/firebase.js` in this project and paste your values in, replacing the placeholders:

   ```js
   const firebaseConfig = {
     apiKey: 'AIza...',
     authDomain: 'travelgo-xxxx.firebaseapp.com',
     projectId: 'travelgo-xxxx',
     storageBucket: 'travelgo-xxxx.appspot.com',
     messagingSenderId: '...',
     appId: '...',
   }
   ```

5. In the Firebase console, turn on the two services this app uses:
   - **Build → Authentication → Get started → Sign-in method** → enable **Email/Password**, and enable **Google** if you want the Google login button to work.
   - **Build → Firestore Database → Create database** → start in **production mode** (any region close to you is fine).
6. Once Firestore is created, go to the **Rules** tab and paste in the contents of `firestore.rules` (included in this project) — it locks bookings and profiles to their owner, and lets anyone submit a contact message without being able to read others'. Click **Publish**.

That's it — signup, login, bookings, and the contact form now read/write to your real Firebase project.

### Where the data lives
- `users/{uid}` — created on signup (name, email, phone)
- `bookings/{bookingId}` — created when someone completes checkout, tagged with their `userId`
- `contactMessages/{id}` — messages from the Contact Us form

You can view/edit all of this anytime in the Firebase console under **Firestore Database → Data**.

### Note on payments
The Payment screen currently *simulates* a successful payment and saves the booking straight to Firestore — there's no real charge happening. To actually take payments, you'd integrate a processor like **Stripe** or **Razorpay** (Razorpay is common for INR pricing like this app uses) and call their API from the "Pay Securely" button before saving the booking. Let me know if you want that wired up.

## 3. Run it on your phone while developing

1. Make sure your phone and computer are on the **same Wi-Fi network**.
2. Run `npm run dev` — it will print a **Network** URL, something like `http://192.168.1.24:5173`.
3. Open that URL in your phone's browser (Safari/Chrome). You're now viewing the live app on your phone, and it hot-reloads as you edit code.

If your phone can't reach it (some routers block device-to-device traffic), use a tunnel instead:
```bash
npx localtunnel --port 5173
```
This gives you a public URL you can open on your phone from anywhere.

## 4. Make it installable on a phone (like a real app)

This project is already configured as a **PWA** (Progressive Web App) using `vite-plugin-pwa`. After you deploy it (step 5) and open the live HTTPS link on a phone:
- **Android (Chrome):** tap the menu (⋮) → "Add to Home screen" / "Install app"
- **iPhone (Safari):** tap the Share icon → "Add to Home Screen"

It'll then behave like an installed app — its own icon, full-screen, no browser bar. Swap `public/icon-192.png` and `public/icon-512.png` with your real TravelGo logo at some point (I generated placeholder icons for now).

## 5. Deploy it (get a real link)

Easiest free option is **Firebase Hosting**, since you're already using Firebase:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# When asked for your public directory, enter: dist
# Configure as a single-page app: Yes
npm run build
firebase deploy
```

You'll get a live `https://travelgo-xxxx.web.app` URL you can open on any phone, share with others, or install as a PWA.

(Vercel or Netlify work too, if you'd rather use those — just point them at this repo with build command `npm run build` and output directory `dist`.)

## Project structure

```
src/
  firebase.js          <- your Firebase keys go here
  firestoreApi.js       <- read/write helpers for bookings & profile
  context/
    AuthContext.jsx      <- login/signup/logout state, available everywhere via useAuth()
    BookingContext.jsx   <- carries the in-progress booking across the 3-step flow
  components/
    Header.jsx, Footer.jsx, BookingTabs.jsx, RequireAuth.jsx
  pages/
    Home, Destinations, Packages, PackageDetail, About, Contact, Login, Signup, Profile
    booking/TravelInfo.jsx, Review.jsx, Payment.jsx, Success.jsx
  data.js               <- destination/package content (swap for Firestore later if you want it admin-editable)
```

## Next steps you might want
- Swap the placeholder Unsplash images for your real destination photos
- Move `data.js` content into a Firestore `destinations`/`packages` collection so you can edit it without redeploying
- Add real payments (Stripe/Razorpay)
- Add password reset ("Forgot Password?" is currently just a link with no action wired up)
