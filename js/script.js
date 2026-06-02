const posts = [
  {
    title: "The Rise of AI in Global Markets",
    category: "Technology",
    image: "https://picsum.photos/500/300?1",
    excerpt:
      "Artificial intelligence is transforming industries globally.",
  },

  {
    title: "Sports Streaming Hits New Records",
    category: "Sports",
    image: "https://picsum.photos/500/300?2",
    excerpt:
      "Millions tune in globally for live sports events.",
  },

  {
    title: "Business Leaders Predict Market Shift",
    category: "Business",
    image: "https://picsum.photos/500/300?3",
    excerpt:
      "Experts predict significant financial changes worldwide.",
  },
];

const articlesGrid = document.getElementById("articlesGrid");

function displayPosts() {
  posts.forEach((post) => {
    articlesGrid.innerHTML += `
      <div class="article-card">
        <img src="${post.image}" alt="">
        
        <div class="article-content">

          <span class="badge">
            ${post.category}
          </span>

          <h3>${post.title}</h3>

          <p>${post.excerpt}</p>

          <a href="post.html" class="btn">
            Read More
          </a>

        </div>
      </div>
    `;
  });
}

displayPosts();

/* LOADER */
window.addEventListener("load", () => {
  document.querySelector(".loader").style.display = "none";
});

/* BACK TO TOP */
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* DARK MODE - WITH PERSISTENCE */
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

// Apply saved theme on page load
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  
  // Save theme preference
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

/* HAMBURGER MENU */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Create mobile menu if it doesn't exist
let mobileMenu = document.querySelector(".mobile-menu");
if (!mobileMenu) {
  mobileMenu = document.createElement("ul");
  mobileMenu.className = "mobile-menu";
  
  // Clone nav links to mobile menu
  const links = navLinks.querySelectorAll("a");
  links.forEach(link => {
    const li = document.createElement("li");
    li.style.listStyle = "none";
    const a = link.cloneNode(true);
    li.appendChild(a);
    mobileMenu.appendChild(li);
  });
  
  navLinks.parentElement.insertBefore(mobileMenu, navLinks.nextSibling);
}

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".navbar")) {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
  }
});

/* SEARCH */
document
  .getElementById("searchInput")
  .addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let cards = document.querySelectorAll(".article-card");

    cards.forEach((card) => {
      card.style.display = card.innerText
        .toLowerCase()
        .includes(value)
        ? "block"
        : "none";
    });

});