# PetStory Online

An educational web project showcasing a zoo/wildlife platform where users can learn about animals, view live streams, and support conservation through donations.

## Features

- **About Page** (`index.html`)
  - Hero section with call-to-action to watch animals online
  - "The Backstage of the Wilderness World" informational section
  - Animal information from various zoos (pandas in China, eagles in LA, alligators in Florida, gorillas in Congo)
  - Responsive navigation menu with burger menu for mobile

- **Donation Page** (`donate.html`)
  - "Pick and feed a friend" donation system
  - Preset donation amounts (25–5000)
  - Custom amount input
  - Monthly or one-time donation toggle
  - Social media sharing suggested

- **Responsive Design**
  - Mobile-first approach
  - Adaptive hamburger menu
  - Touch-friendly interface

## Tech Stack

- Vanilla JavaScript (ES6+)
- SCSS/CSS3 for styling
- Webpack 5 for bundling
- HTML5 semantic markup

## Getting Started

### Prerequisites

- Node.js 14+ / npm

### Installation

```bash
# Clone the repository
git clone https://github.com/amgSTRIDeR/online-zoo.git
cd online-zoo

# Install dependencies
npm install
```

### Development

```bash
# Start dev server with hot reload
npm run dev
```

Server runs on `http://localhost:8080` by default.

### Production Build

```bash
# Build production bundle
npm run build
```

Output is in the `dist/` folder.

### Deploy to GitHub Pages

```bash
# Build and deploy
npm run build
npm run deploy
```

## Project Structure

```text
online-zoo/
├─ index.html              # About page
├─ donate.html             # Donation page
├─ webpack.config.js       # Webpack configuration
├─ package.json
├─ src/
│  ├─ index.js            # Main entry point
│  └─ donate.js           # Donation page logic
├─ stylesheets/
│  └─ *.scss              # Styles
├─ assets/                # Images and icons
├─ pages/                 # Additional page content (if any)
└─ dist/                  # Production build (generated)
```

## Key Sections

### Navigation
- **About** – Learn about the project
- **Map** – View zoo locations (placeholder)
- **Zoos** – Browse partnered zoos (placeholder)
- **Donate** – Support animal care
- **Contact us** – Get in touch (placeholder)

## Notes

- This is an educational project demonstrating web design, responsive layout, and JavaScript interactivity.
- Some navigation links (Map, Zoos, Contact us) are placeholders and may not be fully implemented.
- Design based on a Figma prototype (linked in footer).
- Donation system is UI-only and does not process real payments.

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## License

Educational project.
