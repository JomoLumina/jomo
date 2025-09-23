// contact.js
export const initContactForm = () => {
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      alert(result.message);
      if (response.ok) contactForm.reset();
    } catch (err) {
      console.error('Error sending email:', err);
      alert('Failed to send message. Please try again later.');
    }
  });
};
