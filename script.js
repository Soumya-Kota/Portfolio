document.addEventListener('DOMContentLoaded', () => {

  // year update
  document.getElementById('year').textContent = new Date().getFullYear();

  // hamburger menu
  const ham = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  
  ham.addEventListener("click", () => {
    navMenu.style.display = 
      navMenu.style.display === "block" ? "none" : "block";
  });

  // smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        navMenu.style.display = "none";
      }
    });
  });

});
