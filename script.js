const projects = [
  {
    title: "Essentielle",
    description:
      "A skincare website which has an add to cart functionality and my first web project.",
    tech: ["HTML", "CSS", "Vanilla Javascript"],
    image: "images/image.png",
    live: "https://luhmmie.github.io/essentielle-redesign/",
    
  },
  {
    title: "PagePace",
    description:
      "An AI-powered study tracker that helps students plan their schedule and stay consistent with their study goals.",
    tech: ["React.Js", "Tailwind CSS"],
    image: "images/pagepace.png",
    live: "https://lambent-arithmetic-16331a.netlify.app/",
    
  },
  {
   title: "Project Finder",
   description: "A web app that helps Prjoect Managers, Analyst , Product Managers find simulations they can practice with",
   tech:["React.Js", "Taiilwind CSS", "Django"],
   image: "images/project_finder.png",
   live: "https://www.projectfinder.online",
   
  }

];

const projectsGrid = document.getElementById("projects-grid");

function renderProjects() {
  projectsGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <img src="${project.image}" alt="Screenshot of ${project.title}">
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <ul class="tech-tags">
            ${project.tech.map((t) => `<li>${t}</li>`).join("")}
          </ul>
          <div class="project-links">
            <a href="${project.live}" target="_blank" rel="noopener">Live Demo</a>
            
          </div>
        </div>
      </article>`
    )
    .join("");
}

renderProjects();


const galleryPhotos = [
  { src: "images/matric.jpeg", alt: "Pelumi on her matriculation day", },
  { src: "images/siwes.jpeg", alt: "Before SIWES defense 300 level", },
  { src: "images/pelumi.jpeg", alt: "", },
  { src: "images/defense.jpeg", alt: "After Siwes Defense 200 level",  },

];

const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let currentIndex = 0;

function renderGallery() {
  galleryGrid.innerHTML = galleryPhotos
    .map(
      (photo, index) => `
      <button class="gallery-item" data-index="${index}" aria-label="Open photo: ${photo.alt}">
        <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
      </button>`
    )
    .join("");
}

function openLightbox(index) {
  currentIndex = index;
  showPhoto();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showPhoto() {
  const photo = galleryPhotos[currentIndex];
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
}

function changePhoto(step) {
  currentIndex = (currentIndex + step + galleryPhotos.length) % galleryPhotos.length;
  showPhoto();
}

renderGallery();

galleryGrid.addEventListener("click", (e) => {
  const item = e.target.closest(".gallery-item");
  if (item) openLightbox(Number(item.dataset.index));
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => changePhoto(-1));
document.getElementById("lightbox-next").addEventListener("click", () => changePhoto(1));


lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});


document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") changePhoto(-1);
  if (e.key === "ArrowRight") changePhoto(1);
});

const copyBtn = document.getElementById("copy-email-btn");
const copyBtnText = document.getElementById("copy-btn-text");
const emailAddress = document.getElementById("email-address").textContent.trim();

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailAddress);
    copyBtnText.textContent = "Copied!";
  } catch (error) {
    copyBtnText.textContent = "Press Ctrl+C to copy";
  }

  setTimeout(() => {
    copyBtnText.textContent = "Copy email";
  }, 2000);
});


const revealTargets = document.querySelectorAll(
  ".general-container > section, .intro-section, .about-section"
);

document.documentElement.classList.add("reveal-ready");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
  },
  { threshold: 0, rootMargin: "-10% 0px -10% 0px" }
);

revealTargets.forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
    setMenu(false);
  }
});









