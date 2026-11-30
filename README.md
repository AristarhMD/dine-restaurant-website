# Frontend Mentor - Dine restaurant website solution

This is a solution to the [Dine restaurant website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/dine-restaurant-website-yAt7Vvxt7). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Running locally](#running-locally)
  - [Project structure](#project-structure)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements throughout the site
- Receive an error message when the booking form is submitted if any field is empty or the email address isn't formatted correctly

### Features

- **Two pages with client-side routing** – the home page (`/`) and the booking page (`/book`). Every "Book a table" button links to the booking page, and the logo on the booking page links back home.
- **Home page**
  - A hero with a different background image for mobile, tablet and desktop.
  - "Enjoyable place for all the family" and "The most locally sourced food" blocks, which alternate image and text on desktop, with decorative shapes and line patterns.
  - A dark "highlights from our menu" section with three dishes.
  - An events slider with three tabs (_Family Gathering_, _Special Events_, _Social Events_) that slides the photo and the text together, with an underline marking the active tab.
  - A "Ready to make a reservation?" banner and a footer with the address and opening times.
- **Booking page** – a reservation form with name, email, date (MM / DD / YYYY), time (hour, minute, AM / PM) and a party-size stepper that can't go below 1.
- **Form validation** – on submit, empty fields and badly formatted emails get a red underline and a message. Focus moves to the first invalid field, and the errors update as the user fixes them. A valid submission clears the form and returns to the home page.
- **Responsive images** – `<picture>` elements serve separate mobile, tablet and desktop images (with `@2x` versions for high-density screens).
- **Hover and active states** – the buttons fill with white on hover and while pressed.

### Screenshot

![](preview\desktop-view.png)
![](preview\desktop-view-carrousel.png)
![](preview\tablet-view-carrousel.png)
![](preview\mobile-view-carrousel.png)
![](preview\desktop-view-booking.png)
![](preview\desktop-view-booking-error.png)

### Links

- Solution URL: [on GitHub](https://github.com/AristarhMD/dine-restaurant-website.git)
- Live Site URL: [on Netlify](https://dine-restaurant-vn.netlify.app/)

### Running locally

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# lint the code
npm run lint

# create a production build in dist/
npm run build

# preview the production build
npm run preview
```

> **Note:** the site uses client-side routing, so a direct visit to `/book` only works if the host serves `index.html` for every route. On Netlify, for example, add a `public/_redirects` file containing `/*  /index.html  200`.

### Project structure

```
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── public
│   ├── favicon.svg
│   └── images
│       ├── booking                # Booking header and banner backgrounds
│       ├── menu                   # Dish photos
│       └── slider                 # Event slider photos
└── src
    ├── main.jsx                   # Router setup: "/" → App, "/book" → Book
    ├── index.css                  # Tailwind import, theme tokens, text presets, shared classes
    ├── assets
    │   └── images
    │       └── homepage           # Hero and "Enjoyable place" / "Locally sourced" images
    └── components
        ├── App.jsx                # Home page
        ├── Book.jsx               # Booking page
        ├── mainpage
        │   ├── HeroSection.jsx
        │   ├── Presentation.jsx   # The two alternating image + text blocks
        │   ├── MenuSection.jsx
        │   ├── SliderSection.jsx  # Events slider with tabs
        │   └── CtaSection.jsx
        ├── booking
        │   ├── Header.jsx
        │   └── MainBook.jsx
        └── reusable
            ├── Button.jsx         # "Book a table" link button
            ├── Dishes.jsx         # Menu dishes
            ├── Footer.jsx
            ├── FormBook.jsx       # Booking form and validation
            ├── LinesBlock.jsx     # Decorative lines
            ├── Rectangle.jsx      # Decorative background shape
            └── Separator.jsx      # Dot-and-line divider
```

## My process

### Built with

- Semantic HTML5 markup
- [React 19](https://react.dev/) - JS library
- [React Router](https://reactrouter.com/) - Client-side routing between the two pages
- [Vite](https://vite.dev/) - Dev server and build tool
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) - Utility-first styling with design tokens defined in CSS
- CSS Grid
- Flexbox
- Mobile-first workflow
- [ESLint](https://eslint.org/) - Flat config with the React Hooks and React Refresh rules
- [League Spartan](https://fonts.google.com/specimen/League+Spartan) - Typeface from Google Fonts

### What I learned

**Routing a two-page site.** The routes are declared once in `main.jsx`. Buttons use `Link` for navigation, and the form uses `useNavigate` to send the user back home after a valid submission:

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/book" element={<Book />} />
  </Routes>
</BrowserRouter>
```

**Art direction with `<picture>`.** The design uses different crops of a photo at each breakpoint, which `object-fit` alone can't do. `<picture>` picks the right file, and the `<img>` inside is the mobile default and also carries the alt text and classes:

```jsx
<picture>
  <source
    media="(min-width:1280px )"
    srcSet={`${heroDesk} 1x, ${heroDesk2x} 2x`}
  />
  <source
    media="(min-width:768px )"
    srcSet={`${heroTab} 1x, ${heroTab2x} 2x`}
  />
  <img
    src={heroMob}
    srcSet={`${heroMob} 1x, ${heroMob2x} 2x`}
    alt="Photo of the pasta with some sea food"
    className="absolute inset-0 w-full h-full object-cover object-top xl:object-bottom-right -z-1"
  />
</picture>
```

**Validation as a function of state.** Rather than storing errors in state, the form computes them on every render, but only once the user has tried to submit. That means the messages appear on submit and then disappear on their own as each field is fixed. On a failed submit, focus jumps to the first invalid input:

```jsx
const errors = submitted ? validate(booking) : {};

// ...inside handleSubmit
if (firstInvalid) {
  e.currentTarget.elements[firstInvalid].focus();
  return;
}
```

**Styling errors from ARIA attributes.** Each input gets `aria-invalid` and `aria-describedby`, and Tailwind's `aria-invalid:` variant turns those into the red styles, so the accessibility attributes and the visual state can never get out of sync:

```css
.basic-input {
  @apply pb-3 px-4 border-b border-neutral-400 aria-invalid:border-red-500 preset-4-r placeholder:text-neutral-900/50 aria-invalid:placeholder:text-red-500/50 aria-invalid:text-red-500 text-neutral-900;
}
```

**One state value driving two sliding tracks.** The slider's image row and text row are separate flex containers that both translate by the same amount, so a single `activeSlide` index keeps them in step. The tab buttons only need to set that index:

```jsx
<div
  className="flex"
  style={{ transform: `translateX(-${activeSlide * 100}%)` }}
>
  {/* slide images */}
</div>
```

**Responsive typography presets.** Every text style from the design is a custom `@utility`, and presets can be composed from other presets. `firstType` and `secType` bundle a mobile style and a tablet-and-up style, so components just use one class:

```css
@utility firstType {
  @apply preset-6 md:preset-4-r;
}

@utility secType {
  @apply preset-3-b md:preset-2-b;
}
```

### Continued development

- **Booking flow** – a valid submission clears the form and sends the user straight back home. Nothing is saved or sent, and there's no confirmation. A success message (or confirmation page) and a real backend or email service are the next steps.
- **Form validation**
  - Only emptiness is checked, so a month of `13`, an hour of `99` or a date in the past all pass. Combining the fields into a real date, rejecting past dates and checking the time against the opening hours in the footer would make bookings meaningful.
  - The error text sits inside the `<label>`, so it becomes part of the label's accessible name.
- **Navigation** – `BrowserRouter` doesn't reset the scroll position, so clicking the banner button near the bottom of the home page may land the user partway down the booking page. A small `ScrollToTop` component using `useLocation` would fix that. The site also needs a rewrite rule on the host (see the note under Running locally).

### Useful resources

- [React documentation](https://react.dev/) - Reference for hooks and controlled form inputs.
- [React Router documentation](https://reactrouter.com/) - Declaring routes, `Link` and `useNavigate`.
- [Tailwind CSS documentation](https://tailwindcss.com/docs) - Covers the v4 CSS-first setup with `@theme` and `@utility`.
- [MDN: The Picture element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture) - Art direction and responsive images.
- [Vite guide](https://vite.dev/guide/) - Project setup, static assets and building for production.

## Author

- GitHub - [@Victor Nani](https://github.com/AristarhMD)
- Frontend Mentor - [@Victor Nani](https://www.frontendmentor.io/profile/AristarhMD)
- LinkedIn - [@Victor Nani](https://www.linkedin.com/in/victor-nani-4b7a13179/)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge, the design and the starter assets.
