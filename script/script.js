document.addEventListener("DOMContentLoaded", () => {
  // Load navbar
  fetch("navbar.html")
    .then(res => res.text())
    .then(data => {
      const navbar = document.getElementById("navbar-container");
      navbar.innerHTML = data;

      // Highlight the current page in the menu
      const pageName = path => path.split("/").pop().replace(/\.html$/, "") || "index";
      navbar.querySelectorAll("a.nav-link, a.dropdown-item").forEach(link => {
        if (pageName(link.getAttribute("href")) === pageName(location.pathname)) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
          // Also underline "Partners" when one of its pages is open
          link.closest(".dropdown")?.querySelector(".dropdown-toggle").classList.add("active");
        }
      });
    });

  // Load footer
  fetch("footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer-container").innerHTML = data;
    });
});


