// Highlight active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav a');
  // Add 'active' class to nav link matching current page URL
  const currentPath = window.location.pathname.split('/').pop();
  navLinks.forEach(link => {
    // Normalize: consider index.html and '' as home page
    if ((currentPath === '' || currentPath === 'index.html') && link.getAttribute('href') === 'index.html') {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Contact form submission handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.target;
      const status = document.getElementById('formStatus');
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.style.color = "#c62828";
        status.textContent = "Please fill in all fields.";
        return;
      }

      // Basic email regex validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        status.style.color = "#c62828";
        status.textContent = "Please enter a valid email.";
        return;
      }

      // Simulate submission success
      status.style.color = "#2e7d32";
      status.textContent = `Thank you for your message, ${name}! We will get back to you soon.`;
      form.reset();
    });
  }
});
