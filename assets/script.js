
// Small interactive behaviors: menu toggle, form validation, smooth scroll, and dynamic year.
document.addEventListener('DOMContentLoaded', function() {
  // Menu toggle for small screens
  const menu = document.getElementById('menu');
  const toggle = document.getElementById('menuToggle');
  toggle.addEventListener('click', function() {
    menu.classList.toggle('show');
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // if menu visible on mobile, hide it after click
        if(menu.classList.contains('show')) menu.classList.remove('show');
      }
    });
  });

  // Simple form validation and fake submit
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      status.textContent = 'Please fill all fields.';
      status.style.color = '#ffb4b4';
      return;
    }
    // simple email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      status.textContent = 'Please use a valid email.';
      status.style.color = '#ffd9a8';
      return;
    }
    // mimic sending...
    status.textContent = 'Sending — thank you!';
    status.style.color = '#bfffe0';
    // clear form after a short delay to mimic network
    setTimeout(function(){
      form.reset();
      status.textContent = 'Message sent — we will reply soon (this is a demo).';
    }, 900);
  });

  // set current year
  document.getElementById('year').textContent = new Date().getFullYear();
});
