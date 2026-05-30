let timer;
let remainingSeconds = 0;

const canvas = document.getElementById("canvasColor");
const ctx = canvas.getContext("2d");

let hoursInput = document.querySelector(".hours");
let minsInput = document.querySelector(".minutes");
let secsInput = document.querySelector(".seconds");

let startButton = document.querySelector(".StartTimerButton");
let stopButton = document.querySelector(".StopTimerButton");
let deleteButton = document.querySelector(".DeleteTimerButton");

let timerDisplay = document.querySelector(".timer h1");

function updateDisplay(Sec) {
  let hrs = Math.floor(Sec / 3600);
  let mins = Math.floor((Sec % 3600) / 60);
  let secs = Sec % 60;

  timerDisplay.textContent =
    String(hrs).padStart(2, "0") +
    ":" +
    String(mins).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0");
}

const rainPlayerButton = document.querySelector(".RainSoundButton");
let catPawImg = document.querySelector(".RainSoundButton img");
const defaultAudioSrc = "Musics/Rain.mp3";
let currentAudio = new Audio(defaultAudioSrc);
currentAudio.loop = true;
let audioPlaying = false;

rainPlayerButton.addEventListener("click", () => {
  if (!currentAudio) return;

  if (audioPlaying) {
    currentAudio.pause();
    audioPlaying = false;
    catPawImg.src = "Pictures/CatPawPurple.png";
    rainPlayerButton.style.backgroundColor = "#e2cafa";
  } else {
    currentAudio.play();
    audioPlaying = true;
    catPawImg.src = "Pictures/CatPawWhite.png";
    rainPlayerButton.style.backgroundColor = "#7300ba";
  }
});

function startTime() {
  if (timer) return;

    if (remainingSeconds === 0) {
    let hours = parseInt(hoursInput.value) || 0;
    let mins = parseInt(minsInput.value) || 0;
    let secs = parseInt(secsInput.value) || 0;

    if (mins > 59 || secs > 59) {
      alert("Minutes and seconds must be below 60");
      return;
    }

    let totalSeconds = secs + mins * 60 + hours * 3600;

    if (totalSeconds <= 0) {
      alert("Please enter a time");
      return;
    }

    if (totalSeconds > 7200) {
      alert("Enter a time less than or equal to 2 hours. You need to rest too :)");
      return;
    }

    remainingSeconds = totalSeconds;
  }

  hoursInput.disabled = true;
  minsInput.disabled = true;
  secsInput.disabled = true;

  timer = setInterval(() => {
    remainingSeconds--;
    updateDisplay(remainingSeconds);

    if (remainingSeconds <= 0) {
      clearInterval(timer);
      timer = null;
      remainingSeconds = 0;
      updateDisplay(0);

      if (audioPlaying) {
        currentAudio.pause();
        audioPlaying = false;
        catPawImg.src = "Pictures/CatPawPurple.png";
        rainPlayerButton.style.backgroundColor = "#e2cafa";
      }

      alert("Time's up!");
      hoursInput.disabled = false;
      minsInput.disabled = false;
      secsInput.disabled = false;
      hoursInput.value = "";
      minsInput.value = "";
      secsInput.value = "";
    }
  }, 1000);
}
startButton.addEventListener("click", startTime);

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
stopButton.addEventListener("click", stopTimer);

function deleteTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  remainingSeconds = 0;
  updateDisplay(0);
  hoursInput.value = "";
  minsInput.value = "";
  secsInput.value = "";

  hoursInput.disabled = false;
  minsInput.disabled = false;
  secsInput.disabled = false;
}
deleteButton.addEventListener("click", deleteTimer);

let clock = document.querySelector(".clock h2");
let amPmSpan = document.querySelector(".Am-Pm");
function clockUpdate() {
  let date = new Date();
  let Hours = date.getHours();
  let Minutes = date.getMinutes();
  let displayHours = Hours;
  if (displayHours > 12) {
    displayHours = displayHours - 12;
  } else if (displayHours === 0) {
    displayHours = 12;
  }

  clock.textContent =
    String(displayHours).padStart(2, "0") +
    ":" +
    String(Minutes).padStart(2, "0");

  let amPm;
  if (Hours >= 12) {
    amPm = "PM";
  } else {
    amPm = "AM";
  }
  amPmSpan.textContent = amPm;
}
clockUpdate();
setInterval(clockUpdate, 1000);

function extraColor(src, callback) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;

  img.onload = function () {
    canvas.width = 200;
    canvas.height = 200;
    ctx.drawImage(img, 0, 0, 200, 200);

    let data = ctx.getImageData(0, 0, 200, 200).data;

    let rSum = 0,
      gSum = 0,
      bSum = 0,
      count = 0;

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      if ((r < 25 && g < 25 && b < 25) || (r > 240 && g > 240 && b > 240))
        continue;

      rSum += r;
      gSum += g;
      bSum += b;
      count++;
    }

    if (!count) {
      callback(null);
      return;
    }

    let rBase = Math.round(rSum / count);
    let gBase = Math.round(gSum / count);
    let bBase = Math.round(bSum / count);

    let rStrong = Math.min(255, Math.round(rBase * 1.1));
    let gStrong = Math.min(255, Math.round(gBase * 1.1));
    let bStrong = Math.min(255, Math.round(bBase * 1.1));

    let avg = (rBase + gBase + bBase) / 3;
    let rMuted = Math.round(rBase * 0.7 + avg * 0.3);
    let gMuted = Math.round(gBase * 0.7 + avg * 0.3);
    let bMuted = Math.round(bBase * 0.7 + avg * 0.3);

    let rLight = Math.min(255, Math.round(rBase * 0.9 + 255 * 0.1));
    let gLight = Math.min(255, Math.round(gBase * 0.9 + 255 * 0.1));
    let bLight = Math.min(255, Math.round(bBase * 0.9 + 255 * 0.1));

    callback({
      base: `rgb(${rBase}, ${gBase}, ${bBase})`,
      strong: `rgb(${rStrong}, ${gStrong}, ${bStrong})`,
      muted: `rgb(${rMuted}, ${gMuted}, ${bMuted})`,
      light: `rgb(${rLight}, ${gLight}, ${bLight})`,
    });
  };
  img.onerror = function () {
    callback(null);
  };
}

let bgCard = document.querySelectorAll(".bg-card");
let musicCard = document.querySelectorAll(".music-card");

function selectBgCard(card) {
  document
    .querySelectorAll(".bg-card")
    .forEach((c) => c.classList.remove("selected"));
  card.classList.add("selected");
}
function selectMusicCard(card) {
  document
    .querySelectorAll(".music-card")
    .forEach((c) => c.classList.remove("selected"));
  card.classList.add("selected");
}

bgCard.forEach((card) =>
  card.addEventListener("click", () => selectBgCard(card)),
);
bgCard.forEach((card) => {
  card.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    card.classList.remove("selected");
  });
});

musicCard.forEach((card) =>
  card.addEventListener("click", () => selectMusicCard(card)),
);
musicCard.forEach((card) => {
  card.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    card.classList.remove("selected");
  });
});

let panelCheckbox = document.getElementById("OpenPanelCheckbox");

panelCheckbox.addEventListener("change", () => {
  if (!panelCheckbox.checked) {
    document
      .querySelectorAll(".bg-card, .music-card")
      .forEach((c) => c.classList.remove("selected"));
  }
});

let uploadImgInput = document.querySelector(".file-upload-img input");
let bgGallery = document.querySelector(".background-gallery");
uploadImgInput.addEventListener("change", () => {
  let file = uploadImgInput.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file");
    return;
  }

  let imgURL = URL.createObjectURL(file);

  let newBgCard = document.createElement("div");
  newBgCard.classList.add("bg-card");
  newBgCard.innerHTML = `<img src="${imgURL}" alt="custom background">`;

  bgGallery.insertBefore(newBgCard, bgGallery.lastElementChild);
  newBgCard.addEventListener("click", () => selectBgCard(newBgCard));
  newBgCard.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    newBgCard.classList.remove("selected");
  });
});

let uploadMusicInput = document.querySelector(".file-upload-music input");
let musicPlaylist = document.querySelector(".music-playlist");
uploadMusicInput.addEventListener("change", () => {
  let file = uploadMusicInput.files[0];
  if (!file) return;
  if (!file.type.startsWith("audio/")) {
    alert("Please upload an audio file");
    return;
  }

  let audioURL = URL.createObjectURL(file);

  let newMusicCard = document.createElement("div");
  newMusicCard.classList.add("music-card");
  newMusicCard.dataset.audio = audioURL;
  newMusicCard.innerHTML = `
  <div class="music-placeholder">🎵</div>
  <h4>${file.name}</h4>
  `;

  let columns = musicPlaylist.querySelectorAll(".playlist-columns");
  let targetColumn = columns[columns.length - 1];
  if (targetColumn.children.length >= 2) {
    targetColumn = document.createElement("div");
    targetColumn.classList.add("playlist-columns");
    targetColumn.style.display = "flex";
    targetColumn.style.gap = "10px";
    musicPlaylist.appendChild(targetColumn);
  }

  targetColumn.appendChild(newMusicCard);

  newMusicCard.addEventListener("click", () => selectMusicCard(newMusicCard));
  newMusicCard.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    newMusicCard.classList.remove("selected");
  });
});

let applyBtn = document.querySelector(".apply-changes-btn");
applyBtn.addEventListener("click", () => {
  let selectedBg = document.querySelector(".bg-card.selected img");
  if (selectedBg) {
    let imgSrc = selectedBg.getAttribute("src");
    document.body.style.backgroundImage = `url(${imgSrc})`;

    extraColor(imgSrc, (colors) => {
      if (!colors) return;
      document.querySelector(".timer h1").style.color = colors.strong;
      document.querySelector(".StartTimerButton").style.backgroundColor =
        colors.muted;
      document.querySelector(".StopTimerButton").style.backgroundColor =
        colors.muted;
      document.querySelector(".DeleteTimerButton").style.backgroundColor =
        colors.muted;
      clock.style.color = colors.strong;
      document.querySelector(".OpenPanel-btn").style.backgroundColor = colors.muted;
      document.querySelector(".OpenPanel-btn").style.borderColor = colors.strong;
      document.querySelectorAll("input").forEach((input) => {
        input.style.borderColor = colors.strong;
        input.style.color = colors.strong;
        input.style.backgroundColor = colors.muted;
      });
      document.querySelectorAll("span").forEach((span) => {
        span.style.color = colors.strong;
      });
      document.querySelectorAll(".timer button").forEach((btn) => {
        btn.style.borderColor = colors.strong;
        btn.style.color = colors.strong;
      });
    });
  }

  let selectMusic = document.querySelector(".music-card.selected");
  if (selectMusic) {
    let audioSrc = selectMusic.dataset.audio;

    if (currentAudio) {
      currentAudio.pause();
    }

    currentAudio = new Audio(audioSrc);
    currentAudio.loop = true;
    currentAudio.play();

    audioPlaying = true;
    catPawImg.src = "Pictures/CatPawWhite.png";
    rainPlayerButton.style.backgroundColor = "#7300ba";
  }
});
