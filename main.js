
// Show popup message
function showPopup(message, bgColor = '#333') {
  const popup = document.getElementById('popupMessage');
  if (popup) {
    popup.textContent = message;
    popup.style.backgroundColor = bgColor;
    popup.style.display = 'block';
    popup.style.opacity = 1;
    popup.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
      popup.style.opacity = 0;
      setTimeout(() => {
        popup.style.display = 'none';
      }, 500);
    }, 3000);
  }
}

// Typed.js effect
if (typeof Typed !== 'undefined') {
  var typed = new Typed('.text', {
    strings: ["Frontend Developer", "Web Designer", "Student"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
}

// Always refresh page when navbar links are clicked
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if (hash.startsWith('#')) {
      window.location.href = hash;
      window.location.reload();
    }
  });
});

const contactform = document.getElementById('contactForm');
const emailInput = document.getElementById('email');

if (contactform && emailInput) {
  contactform.addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = this.name.value.trim();
    const email = emailInput.value.trim(); 
    const subject = this.subject.value.trim();
    const message = this.message.value.trim();

    // Email validation regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      showPopup('Please enter your name.', '#ff4d4d');
      this.name.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      showPopup('Please enter a valid email address.', '#ff4d4d');
      emailInput.focus();
      return;
    }

    if (!message) {
      showPopup('Please enter your message.', '#ff4d4d');
      this.message.focus();
      return;
    }

    const formData = { name, email, subject, message };

    try {
      // Send data to backend API
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        showPopup(result.message || 'Message sent successfully!', '#28a745');
        this.reset();
      } else {
        const errorData = await response.json();
        showPopup(errorData.error || 'Error sending message. Please try again later.', '#ff4d4d');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showPopup('Network error. Please check if the server is running.', '#ff4d4d');
    }
  });
}



