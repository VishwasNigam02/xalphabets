# Alphabet Buttons

A React app that builds text one letter at a time, from on-screen A to Z buttons or a physical keyboard.

**Live demo:** https://xalphabets-ten.vercel.app

## Features

- Click a letter button, or type a letter, to add it to the text. Typed letters are always added as capitals.
- The **Backspace** button and the Backspace key remove the last letter.
- Other keys and browser shortcuts such as Ctrl+R are left alone.
- Works on phones and can be used with only a keyboard.

## Built with

- React 18 (function component with hooks)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xalphabets.git
cd xalphabets
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

All the logic is in `src/App.js`, and the styles are in `src/App.css`.

- The text is kept in state with `useState`. Adding a letter appends to it, and Backspace cuts off the last character.
- The letter buttons are created from the `LETTERS` array instead of being written out 26 times.
- A `useEffect` listens for key presses on the whole page, and removes the listener when the component unmounts.
