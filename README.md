# Restaurant App

A food ordering site with a menu, a cart and Google sign-in.

> **Status: in progress.** Orders are paid on delivery. There is no online payment.

## What it does

- Shows dishes from a Firestore database, filtered by category
- Adds, removes and changes items in a cart, which is kept after a refresh
- Signs in with Google
- Takes an order with a name, phone number and address, and shows its status
- Checks the cart against the menu before ordering, so an old price is never used without saying so
- Lets the owner add, edit, delete and mark dishes as sold out, and move orders along
- Can be installed from the browser on a phone

## Built with

React, Vite, Redux Toolkit, Firebase, Tailwind CSS and Framer Motion.

## Run it

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

To use your own Firebase project, replace the settings in `firebase.config.js`, then turn on Google sign-in, Firestore and Storage. Publish `firestore.rules` and `storage.rules` as well. They keep names, phone numbers and addresses private, and let only the owner change the menu. The owner's email is in both files and in `src/utils/auth.js`.

## Folders

| Folder | Holds |
| --- | --- |
| `src/components` | Header, menu, cart and the add-dish form |
| `src/components/store` | Redux state for sign-in, food, cart and totals |
| `src/utils` | Firestore calls and saved cart data |

## Tests

Run `npm test` for the cart and order tests, and `npm run lint` for the code check.

## Known limits

- The total is worked out in the browser. The rules check its form but not its sum, so the restaurant should check it before delivery.
- The database rules have not been tested against a real Firebase project yet.
