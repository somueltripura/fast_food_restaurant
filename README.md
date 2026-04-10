# Fast Food Restaurant

A responsive static website for a fast food restaurant: menu showcase, about page, and table booking with client-side form validation.

**Repository:** [github.com/somueltripura/fast_food_restaurant](https://github.com/somueltripura/fast_food_restaurant)

## Features

- **Home** — Hero slider, offers, menu preview, quick booking form, customer testimonials
- **Menu** — Filterable items (burgers, pizza, pasta, fries) with Isotope
- **About** — Brand story and imagery
- **Book a table** — Booking form with validation and success feedback
- **Responsive layout** — Tuned for phones, tablets, and desktops (`css/responsive.css`)
- **Accessibility** — Meaningful image `alt` text and icon labels where relevant

## Tech stack

- HTML5
- CSS3 (custom styles + Bootstrap 4)
- JavaScript (jQuery)
- [Owl Carousel](https://owlcarousel2.github.io/OwlCarousel2/) — sliders
- [Isotope](https://isotope.metafizzy.co/) — menu filtering
- [jQuery Nice Select](https://github.com/hernansartorio/jquery-nice-select) — styled selects
- Font Awesome (bundled)

## Project structure

```
fast-food/
├── index.html      # Home
├── menu.html       # Full menu
├── about.html      # About
├── book.html       # Booking
├── css/            # Stylesheets
├── js/             # Scripts (including custom.js)
├── images/         # Photos and assets
├── fonts/          # Icon fonts
└── README.md
```

## Run locally

No build step required.

1. Clone the repository:
   ```bash
   git clone https://github.com/somueltripura/fast_food_restaurant.git
   cd fast_food_restaurant
   ```
2. Open `index.html` in your browser, or use a local static server (recommended), for example:
   ```bash
   npx serve .
   ```

## Contact (site content)

- **Address:** Khagrachari, Chittagong, Bangladesh  
- **Phone:** +8801610227164  
- **Email:** fastfoodrestaurant25@gmail.com  

## License

This project is provided as-is for portfolio and learning use. Third-party libraries retain their respective licenses.
