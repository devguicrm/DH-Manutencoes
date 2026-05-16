const WHATSAPP_NUMBER = "5541992823234";

const navbar = document.getElementById("mainNavbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach(element => revealObserver.observe(element));

const serviceCards = document.querySelectorAll(".service-card");
const serviceType = document.getElementById("serviceType");

serviceCards.forEach(card => {
  card.addEventListener("click", event => {
    const clickedLink = event.target.closest("a");
    if (!clickedLink) return;

    const service = card.getAttribute("data-service");
    if (serviceType && service) {
      serviceType.value = service;
    }
  });
});

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const service = document.getElementById("serviceType").value;
  const location = document.getElementById("clientLocation").value.trim();
  const date = document.getElementById("bestDate").value || "Não informado";
  const period = document.getElementById("bestPeriod").value || "Não informado";
  const description = document.getElementById("serviceDescription").value.trim();

  const message = `Olá, DH Manutenções! Gostaria de solicitar um orçamento.\n\nNome: ${name}\nTelefone: ${phone}\nServiço desejado: ${service}\nCidade/Bairro: ${location}\nMelhor data: ${date}\nMelhor período: ${period}\nDescrição: ${description}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    galleryItems.forEach(item => {
      const category = item.getAttribute("data-category");
      const shouldShow = filter === "all" || category === filter;
      item.style.display = shouldShow ? "block" : "none";
    });
  });
});

const navLinks = document.querySelectorAll(".nav-link, .btn-nav");
const navbarCollapse = document.getElementById("navbarContent");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (navbarCollapse.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getInstance(navbarCollapse);
      collapse.hide();
    }
  });
});
