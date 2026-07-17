# Weekly Cat Moods 🐱

A small, fun front-end project that displays a different cat photo and the current day of the week — automatically, using JavaScript.

## Live Demo

*(Add your GitHub Pages link here once deployed — see instructions below)*

## About the Project

This project was built as a hands-on exercise to practice **HTML, CSS, and JavaScript** working together for the first time. It automatically detects the current day of the week and updates the page text and cat image without any manual input.

## Features

- Automatically displays the current day of the week (`Sunday` to `Saturday`)
- Fetches a cat photo from the free [Cataas API](https://cataas.com) (Cat as a Service)
- Same cat photo stays fixed for the whole day, and changes the next day
- Custom card design with layered "stacked card" effect
- Small animated decorative icons (calendar and coffee cup)
- Fully responsive image handling (no more images breaking out of their frame!)

## Tech Stack

- **HTML5**
- **CSS3** (Flexbox, `position: absolute`, `object-fit`, CSS animations)
- **JavaScript** (DOM manipulation, `Date` object, template literals)
- **Cataas API** (free, no API key required)

## Project Structure

```
weekly-cat-moods/
├── index.html
├── style.css
├── script.js
├── bg/
│   └── paws.png
├── deco/
│   ├── calendar.png
│   └── cooffe.png
└── favicon_io/
    └── favicon.ico
```

## How It Works

1. `script.js` creates a `Date` object to find out what day it is today.
2. It uses that day number to look up the day name in a `weekDays` array.
3. It updates the `<p id="day-name">` element with that name using `textContent`.
4. It calculates the day of the year and uses it as a `seed` for the Cataas API URL, so the same cat image shows all day and changes daily.

## Running Locally

Since this project uses no build tools or frameworks, you can simply:

1. Clone the repository
2. Open `index.html` directly in your browser

No installation or server required.

## Author

Made by **Irma C.** as a front-end learning project.

## License

This project is open source and free to use for learning purposes.
