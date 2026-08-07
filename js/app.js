import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";
let player = "Hey";
const messageInput = document.getElementById("messageInput");
const ROOM_ID = "proposal";
const messagesRef = collection(
  db,
  "rooms",
  ROOM_ID,
  "messages"
);

// ===================== Globales =====================

const bar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");
const loadingText = document.getElementById("loadingText");
const loader = document.getElementById("loader");

const bgMusic = document.getElementById("bgMusic");

const chapterMusic = {
  cyberpunk: "audio/cyberpunk.mp3",
  rivals: "audio/rivals.mp3",
  fortnite: "audio/fortnite.mp3",
  overwatch: "audio/overwatch.mp3",
  anime: "audio/anime.mp3",
  proposal: "audio/proposal.mp3",
  month: "audio/month.mp3"
};

function playChapterMusic(chapter, volume) {

  if (bgMusic.src.includes(chapterMusic[chapter]))
    return;

  bgMusic.src = chapterMusic[chapter];
  bgMusic.volume = volume;
  bgMusic.play();

}

function pauseChapterMusic() {
  bgMusic.pause();
}

function playChapterVideo(chapter) {

  // Pausar todos los videos
  document.querySelectorAll("video").forEach(video => {

    video.pause();
    video.currentTime = 0;

  });

  // Buscar si el capítulo tiene un video
  const video = document.querySelector(`#${chapter} video`);

  if (video) {

    video.play();

  }

}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function goToChapter(chapter, volume = 0.2) {

  const top = document.querySelector(".transition-top");
  const bottom = document.querySelector(".transition-bottom");

  top.style.animation = "curtainTop 1.2s ease";
  bottom.style.animation = "curtainBottom 1.2s ease";

  top.classList.add("transition-top-border")
  bottom.classList.add("transition-bottom-border")

  await sleep(550);

  // Aquí ocultamos todos los capítulos
  document.querySelectorAll(".chapter").forEach(c => {
    c.style.display = "none";
  });

  // Mostramos el nuevo
  document.getElementById(chapter).style.display = "block";
  playChapterMusic(chapter, volume);

  await sleep(700);

  top.style.animation = "";
  bottom.style.animation = "";
  top.classList.remove("transition-top-border")
  bottom.classList.remove("transition-bottom-border")

}
// ===================== Globales =====================

// ===================== Inicio =====================
const messages = [
  "Among billions of people...",
  "Searching shared memories...",
  "Loading Night City...",
  "Preparing adventure...",
  "Almost ready..."
];

let progress = 0;

const interval = setInterval(() => {

  progress++;

  bar.style.width = progress + "%";
  percentage.innerText = progress + "%";

  if (progress % 20 === 0) {

    loadingText.innerText = messages[(progress / 20) - 1];

  }

  if (progress >= 100) {

    clearInterval(interval);
    setTimeout(showMemoryFound, 700);

  }

}, 200);

function showMemoryFound() {
  loader.innerHTML = `
    <h1 class="memory-title">
      MEMORY FILE FOUND
    </h1>

    <p class="memory-subtitle">

      Accessing files...

    </p>

    <h2 class="memory-name">

      Mike ❤ Julie

    </h2>

    <input type="text" id="playerName" placeholder="Overwatch Username" />

    <button id="continueBtn">

      CONTINUE

    </button>

  `;

  const continueBtn = document.getElementById("continueBtn");
  continueBtn.disabled = true;
  const playerNameInput = document.getElementById("playerName");

  playerNameInput.addEventListener("input", () => {
    if (playerNameInput.value.trim() === "Sakurā" || playerNameInput.value.trim() === "KIDMIKE") {
      continueBtn.disabled = false;
      player = playerNameInput.value.trim();
      continueBtn.addEventListener("click", startStory);
    } else {
      continueBtn.disabled = true;
    }
  })

}
// ===================== Inicio =====================

// ===================== Cyberpunk 2077 Story - Start =====================

async function startStory() {

  playChapterMusic("cyberpunk", 0.2);
  const loader = document.getElementById("loader");
  const introText = document.getElementById("introText");
  const website = document.getElementById("website");
  website.style.opacity = 1;

  loader.style.display = "none";
  // document.getElementById("continueStory").hidden = false;

  document.getElementById("continueStory")
    .addEventListener("click", unlockRivals, { once: true });

  await showSentence(
    "Opening Memory #001",
    "Cyberpunk 2077",
    2500
  );

  await showSentence(
    "Toda historia tiene un inicio.",
    "Every story begins somewhere.",
    2500
  );

  await showSentence(
    "La nuestra comenzó...",
    "Searching first memory...",
    2500
  );

  await showSentence(
    "Con una ciudad que ni siquiera existe.",
    "Memory found.",
    2500,
    () => {
      document.querySelector(".hero").classList.add("awake");
    }
  );

  await showSentence(
    "Pero la persona que conocí allí...",
    "Memory found.",
    2500
  );

  await showSentence(
    "Sí existe.",
    "Memory found.",
    5000
  );

  document.getElementById("continueStory").hidden = false;
}

async function showSentence(title, subtitle, time, callback = null) {
  const log = document.getElementById("introLog");

  // Crear una nueva línea
  const line = document.createElement("p");
  line.classList.add("terminal-line");

  log.appendChild(line);

  // Escribir letra por letra
  for (let i = 0; i < title.length; i++) {

    line.innerHTML = title.substring(0, i + 1) + '<span class="cursor">|</span>';

    await sleep(40);

  }

  // Cuando termina, quitamos el cursor
  line.innerHTML = title;

  if (callback) callback();

  await sleep(time);

}

// ===================== Cyberpunk 2077 Story - End =====================

// ===================== Rivals - Start =====================
const rivalsVideo = document.getElementById("rivalsVideo");

async function unlockRivals() {

  goToChapter("rivals");

  await sleep(1000);

  playChapterVideo("rivals");

  // Esperamos a que aparezca el capítulo
  await sleep(3000);

  document.addEventListener("click", enterRivals, { once: true });

}

function openRivalsPopup() {
  document.getElementById("rivalsModal")
    .classList.add("show");
}

async function enterRivals() {

  const rivalsVideo = document.getElementById("rivalsVideo");

  rivalsVideo.pause();

  rivalsVideo.src = "video/rivals_intro2.mp4";

  rivalsVideo.load();

  await rivalsVideo.play();

  // Dejamos que el video avance 4 segundos
  await sleep(4000);

  rivalsVideo.pause();

  openRivalsPopup();

  document.getElementById("rivalsContinue")
    .addEventListener("click", unlockfortnite, { once: true });
}
// ==================== Rivals - End =====================

// ===================== Fortnite - Start =====================
async function unlockfortnite() {

  goToChapter("fortnite");

  await sleep(1000);

  document.getElementById("fortniteContinue")
    .addEventListener("click", unlockOverwatch, { once: true });

}

// =================== Fortnite - End =====================

// ===================== Overwatch - Start =====================
const overwatchVideo = document.getElementById("overwatchVideo");

const achievements = [
  {
    "title": "💥 NERF THIS!",
    "text": "My heart didn't stand a chance."
  },
  {
    "title": "🪽 STAYS FOREVER",
    "text": "Some memories never fade."
  },
  {
    "title": "🎯 CRITICAL HIT",
    "text": "You hit me right in the heart"
  },
  {
    "title": "🛡️ DEFENSE MATRIX",
    "text": "Nothing gets between us."
  },
  {
    "title": "🔥 ON FIRE!",
    "text": "You always make thing hotter"
  }
];

function openOverwatchPopup() {
  document.getElementById("overwatchModal")
    .classList.add("show");
}

async function playAchievements() {

  const container =
    document.querySelector(".achievement-container");

  for (const achievement of achievements) {

    const card = document.createElement("div");

    card.className = "achievement show";

    card.innerHTML = `
      <div class="achievement-icon">🏆</div>

      <div class="achievement-info">
        <span class="achievement-title">
          ${achievement.title}
        </span>

        <span class="achievement-text">
          ${achievement.text}
        </span>
      </div>
    `;

    container.appendChild(card);

    // Espera a que desaparezca
    await sleep(4200);

    // card.remove();

  }

}

async function unlockOverwatch() {

  goToChapter("overwatch");

  await sleep(1000);

  playChapterVideo("overwatch");

  openOverwatchPopup();

  await playAchievements();

  document.getElementById("overwatchContinue")
    .addEventListener("click", unlockAnime, { once: true });
}

async function sendMessage(player, text) {

  await addDoc(messagesRef, {
    player,
    text,
    createdAt: serverTimestamp()
  });

}

const q = query(
  messagesRef,
  orderBy("createdAt")
);

onSnapshot(q, snapshot => {

  const container = document.getElementById("messages");

  container.innerHTML = "";

  snapshot.forEach(doc => {

    const message = doc.data();

    const line = document.createElement("div");

    line.className = "chat-line";

    line.innerHTML = `
    <span class="player">[${message.player}]</span>
    <span class="text">${message.text}</span>
`;

    container.appendChild(line);

  });

  container.scrollTop = container.scrollHeight;

});

messageInput.addEventListener("keydown", async (e) => {

  if (e.key !== "Enter")
    return;

  if (messageInput.value.trim() === "")
    return;

  await sendMessage(
    player,
    messageInput.value
  );

  messageInput.value = "";

});

// ===================== Overwatch - End =====================

// ==================== Anime - Start =====================
async function unlockAnime() {

  goToChapter("anime");

  await sleep(1000);

  const seriesCards = document.querySelectorAll(".series-card");
  const animeContinue = document.getElementById("animeContinue");

  let flippedCards = 0;

  seriesCards.forEach(card => {

    card.addEventListener("click", () => {

      const wasFlipped = card.classList.contains("flipped");

      card.classList.toggle("flipped");

      // Si acaba de voltearse
      if (!wasFlipped) {
        flippedCards++;
      }
      // Si volvió a su posición original
      else {
        flippedCards--;
      }

      // Las 4 cards están volteadas
      if (flippedCards === seriesCards.length) {

        animeContinue.classList.add("show");

        document
          .getElementById("animeContinue")
          .addEventListener("click", unlockProposal, { once: true });

      } else {

        animeContinue.classList.remove("show");

      }

    });

  });

}
// =================== Anime - End =====================

// ==================== Proposal - Start =====================
async function unlockProposal() {
  goToChapter("proposal");

  await sleep(1000);

  const girlfriendCheckbox =
    document.getElementById("girlfriendCheckbox");

  const acceptMissionBtn =
    document.getElementById("acceptMissionBtn");

  const proposalStatus =
    document.querySelector(".proposal-footer span");


  girlfriendCheckbox.addEventListener("change", () => {

    if (girlfriendCheckbox.checked) {

      acceptMissionBtn.disabled = false;

      proposalStatus.textContent =
        "QUEST STATUS: READY";

    } else {

      acceptMissionBtn.disabled = true;

      proposalStatus.textContent =
        "QUEST STATUS: INCOMPLETE";

    }

  });

  acceptMissionBtn.addEventListener("click", () => {

    if (!girlfriendCheckbox.checked) return;

    proposalStatus.textContent =
      "QUEST STATUS: COMPLETED ❤️";

    acceptMissionBtn.textContent =
      "MISSION COMPLETE";

  });

  document.getElementById("acceptMissionBtn")
    .addEventListener("click", unlockMonth, { once: true });

}
// =================== Proposal - End =====================

// ==================== Month - Start =====================
async function unlockMonth() {
  goToChapter("month", 1);

  await sleep(7000);

  document.querySelector(".letter").classList.add("open");

  setTimeout(() => {
    pauseChapterMusic();
  }, 44000);
}