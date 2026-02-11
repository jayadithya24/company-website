// Custom JS (if needed later)
// Bootstrap handles navbar collapse & dropdown
console.log("Navbar with Get Started button loaded ✅");

// Auto-slide settings
const heroCarousel = document.querySelector('#heroCarousel');
if (heroCarousel) {
  new bootstrap.Carousel(heroCarousel, {
    interval: 4000, // change every 4 seconds
    ride: 'carousel'
  });
}

// Tabs are handled by Bootstrap automatically
console.log("About Us section loaded ✅");


// No extra JS needed for services section
console.log("Our Services section loaded ✅");
