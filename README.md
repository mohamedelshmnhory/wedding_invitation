# Wedding Invitation Website

A beautiful, responsive wedding invitation website built with HTML, CSS, and AngularJS.

## 📁 Project Structure

```
wedding_invitation/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and animations
├── js/
│   └── app.js          # AngularJS application logic
└── README.md           # This file
```

## 🚀 Features

- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Live Countdown Timer**: Real-time countdown to the wedding date
- **RSVP Form**: Interactive form with validation
- **Google Maps Integration**: Embedded map showing venue location
- **Smooth Animations**: Elegant fade-in and floating animations
- **Modern UI**: Polished design with gradients, shadows, and transitions

## 🎨 Customization

### Update Wedding Information

Edit `js/app.js` to change:
- Couple names (`groomName`, `brideName`)
- Wedding date and time (`weddingDate`, `weddingTime`)
- Venue location (`weddingLocation`)
- RSVP deadline (`rsvpDeadline`)

### Update Wedding Date for Countdown

In `js/app.js`, modify the date in the `updateCountdown()` function:
```javascript
const weddingDate = new Date('March 28, 2026 16:00:00').getTime();
```

### Customize Colors

Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-gold: #d4a574;
    --accent-rose: #e8b4b4;
    /* ... more variables */
}
```

### Update Map Location

In `index.html`, replace the Google Maps embed URL with your venue's location.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, flexbox, and grid
- **AngularJS 1.8.2**: JavaScript framework for dynamic content
- **Font Awesome 6.4.0**: Icons
- **Google Fonts**: Dancing Script, Playfair Display, Raleway

## 📝 Usage

1. Open `index.html` in a web browser
2. Or serve it using a local web server:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`

## 📄 License

This project is created for personal use. Feel free to customize it for your own wedding!

## 💝 Credits

Made with ❤️ for Mohammed & Merna's special day
