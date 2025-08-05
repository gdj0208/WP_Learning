
const images = [
    "porsche-zoom2 (1).webp",
    "porsche-zoom2 (2).webp",
    "porsche-zoom2 (3).webp",
];
const imgLocation = "IMG/"

function choseImage() {
    const chosenImage = images[Math.floor(Math.random() * images.length)];
    const bgImage = document.createElement("img");

    bgImage.src = imgLocation + chosenImage;
    document.body.appendChild(bgImage);
}
choseImage();