const correctPassword = "04/2008";

const form = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const errorMessage = document.getElementById("errorMessage");
const loginCard = document.getElementById("loginCard");
const loveCard = document.getElementById("loveCard");
const song = document.getElementById("loveSong");
const musicButton = document.getElementById("musicButton");
const musicNote = document.getElementById("musicNote");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (passwordInput.value.trim() !== correctPassword) {
    errorMessage.textContent = "الباسورد مش هو ده… جربي تاني يا قمر ❤️";
    passwordInput.value = "";
    passwordInput.focus();
    return;
  }

  loginCard.classList.add("hidden");
  loveCard.classList.remove("hidden");

  try {
    await song.play();
    setMusicState(true);
  } catch {
    musicNote.textContent = "اضغطي على زر الأغنية عشان تبدأ 🎶";
    setMusicState(false);
  }
});

function setMusicState(isPlaying) {
  musicButton.innerHTML = isPlaying
    ? '<span class="music-icon">Ⅱ</span> إيقاف الأغنية'
    : '<span class="music-icon">▶</span> تشغيل الأغنية';
  if (isPlaying) musicNote.textContent = "خلي الأغنية تكمل الحكاية 🎶";
}

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try {
      await song.play();
      setMusicState(true);
    } catch {
      musicNote.textContent = "مش قادر أشغل الأغنية دلوقتي؛ جربي تاني.";
    }
  } else {
    song.pause();
    setMusicState(false);
    musicNote.textContent = "وقفناها مؤقتًا… بس الكلام لسه شغال ❤️";
  }
});
