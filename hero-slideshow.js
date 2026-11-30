const heroPhoto = document.querySelector("#feature-photo");

const heroPhotos = [
    {
        src: "images/Inferno Jalapeno.jpg",
        alt: "The Inferno pizza with pepperoni and jalapeños"
    },
    {
        src: "images/Buffalo Pizza Ranch.jpg",
        alt: "Buffalo Blaze chicken pizza with ranch drizzle"
    },
    {
        src: "images/Hot wings.jpg",
        alt: "Fire Alarm Wings in a cast-iron dish"
    }
];

let photoIndex = 0;

heroPhoto?.addEventListener("load", () => {
    if (photoIndex === 0 && heroPhoto.dataset.hasRotated !== "true") return;

    heroPhoto.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 650, easing: "ease-out" }
    );
});

if (heroPhoto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
        photoIndex = (photoIndex + 1) % heroPhotos.length;
        const nextPhoto = heroPhotos[photoIndex];
        heroPhoto.dataset.hasRotated = "true";
        heroPhoto.src = nextPhoto.src;
        heroPhoto.alt = nextPhoto.alt;
    }, 5000);
}
