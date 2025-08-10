 const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false
        });
        bsCollapse.hide();
      });
    });


//  hero section js 

  const words = ["businesses", "startups", "enterprises", "companies"];
  let index = 0;
  const rotatingText = document.getElementById("rotating-text");

  setInterval(() => {
    index = (index + 1) % words.length;
    rotatingText.style.opacity = 0;
    setTimeout(() => {
      rotatingText.textContent = words[index];
      rotatingText.style.opacity = 1;
    }, 300);
  }, 2000);