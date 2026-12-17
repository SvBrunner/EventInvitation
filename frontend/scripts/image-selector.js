const images = [
    "images/img-001.jpg",
    "images/img-002.jpg",
    "images/img-003.jpg"
];

function showRandomImage(imageElement) {
    const randomImage = images[Math.floor(Math.random() * images.length)];

    imageElement.src = randomImage;
    imageElement.style.display = "block";
}
