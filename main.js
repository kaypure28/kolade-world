const verses = [
"Philippians 4:13 – I can do all things through Christ.",
"Jeremiah 29:11 – I know the plans I have for you.",
"Romans 8:28 – All things work together for good.",
"Psalm 23:1 – The Lord is my shepherd."
];

function rotateVerse() {
const box = document.getElementById("verse-box");
if (!box) return;
const random = Math.floor(Math.random() * verses.length);
box.innerText = verses[random];
}

setInterval(rotateVerse, 6000);
rotateVerse();

document.getElementById("newsletter-form")?.addEventListener("submit", function(e){
e.preventDefault();
alert("Subscribed successfully!");
});