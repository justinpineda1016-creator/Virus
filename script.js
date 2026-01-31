const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const sadGif = document.getElementById("sadGif");

let noSize = 20;

noBtn.addEventListener("click", () => {
  // show sad gif
  sadGif.classList.remove("hidden");

  // shrink NO button
  noSize -= 3;
  if (noSize <= 5) {
    noSize = 5;
  }
  noBtn.style.fontSize = noSize + "px";
  noBtn.style.padding = noSize / 2 + "px";
});

yesBtn.addEventListener("click", () => {
  letter.classList.remove("hidden");
  sadGif.classList.add("hidden");
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
});

