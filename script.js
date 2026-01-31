const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.fill');
        fills.forEach(fill => {
          fill.style.width = fill.dataset.level + '%';
        });
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

observer.observe(document.querySelector('.skills'));
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const mailtoLink = `mailto:satyamsaurabh34@gmail.com
        ?subject=New Contact Message
        &body=Name: ${encodeURIComponent(name)}
        %0APhone: ${encodeURIComponent(phone)}
        %0A%0AMessage:%0A${encodeURIComponent(message)}`;

  window.location.href = mailtoLink;
});