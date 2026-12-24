# Restaurant App

A food ordering site with a menu, a cart and Google sign-in.

> **Status: in progress.** You can browse and fill a cart. Placing an order is not built yet, and there is no payment.

## What it does

- Shows dishes from a Firestore database, filtered by category
- Adds, removes and changes items in a cart, which is kept after a refresh
- Signs in with Google
- Lets the owner add a dish with a photo

## Built with

React, Vite, Redux Toolkit, Firebase, Tailwind CSS and Framer Motion.

## Run it

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

To use your own Firebase project, replace the settings in `firebase.config.js`, then turn on Google sign-in, Firestore and Storage.

## Folders

| Folder | Holds |
| --- | --- |
| `src/components` | Header, menu, cart and the add-dish form |
| `src/components/store` | Redux state for sign-in, food, cart and totals |
| `src/utils` | Firestore calls and saved cart data |

## Next

- Place an order and see past orders
- An owner page for dishes and order status
- Tests for cart totals
