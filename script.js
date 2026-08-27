document.addEventListener('DOMContentLoaded', () => {

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Calculate Price
  const calcBtn = document.getElementById('calcBtn');
  const resultBox = document.getElementById('resultBox');
  const totalEstimate = document.getElementById('totalEstimate');

  calcBtn.addEventListener('click', () => {
    const rate = parseFloat(document.getElementById('serviceType').value);
    const area = parseFloat(document.getElementById('workArea').value);

    if (isNaN(area) || area <= 0) {
      alert('Please enter a valid area in sq ft.');
      return;
    }

    const calculatedTotal = rate * area;
    totalEstimate.textContent = `₹${calculatedTotal.toLocaleString('en-IN', {
      maximumFractionDigits: 2
    })}`;

    resultBox.classList.remove('d-none');
  });

  // Contact Form
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for reaching out to Jamali Glass! Our team will contact you shortly.');
    e.target.reset();
  });
});

// Hide preloader after 8 seconds
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('preloader-hidden');
    }, 3000); // 8000 milliseconds = 8 seconds
  }
});

document.addEventListener('DOMContentLoaded', () => {

  // Initialize Scroll Animations
  AOS.init({
    duration: 800,      // Animation duration in ms
    easing: 'ease-out-cubic',
    once: true,         // Whether animation should happen only once while scrolling down
    offset: 120         // Offset (in px) from original trigger point
  });

});