
const bgSound = document.getElementById("bgSound");
const clickSound = document.getElementById("clickSound");

bgSound.volume = 0.2;
clickSound.volume = 0.4;

function startCase() {
  bgSound.play();
  clickSound.play();
  nextScreen(1);
}

function nextFromFeel() {
  clickSound.play();
  nextScreen(2);
}

function nextScreen(current) {
  clickSound.play();

  document.getElementById("screen" + current).classList.add("hidden");
  document.getElementById("screen" + (current + 1)).classList.remove("hidden");
}

function wrongAnswer() {
  document.getElementById("quizFeedback").innerText = "Incorrect. Try again.";
}

function correctAnswer() {
  clickSound.play();
  nextScreen(4);
}

function setQuizTheme(theme) {
  const box = document.getElementById("quizBox");
  box.className = "quiz-box " + theme;
}
function wrongAnswer2() {
  document.getElementById("quizFeedback2").innerText = "Incorrect. Try again.";
}

function correctAnswer2() {
  clickSound.play();
  nextScreen(5);
}
function wrongAnswer3() {
  document.getElementById("quizFeedback3").innerText = "Incorrect. Try again.";
}

function correctAnswer3() {
  clickSound.play();
  nextScreen(6);
}






/* ===== STORY LOGIC ===== */

const typingSound = document.getElementById("typingSound");
typingSound.volume = 0.25;

const storySlides = [
`This case didn’t start with a plan.

It started with a “let’s see”.

Two people met at Skybar.
Both acting normal.
Neither being normal.

They talked.
They laughed.
They stayed longer than intended.

And before leaving,
there was a hug near the lift.

Unplanned.
Not Awkward.
Memorable.`,

`After that, things moved online.

Talking became constant.
Replies became faster.
Boundaries became… flexible.

Somewhere between good mornings
and very late nights,
the conversations got bold.

Confident.
Unfiltered.
Very much not innocent.

It wasn’t confusing.
It was just happening.`,

`They met again.

At a completely normal place.
With very questionable decisions.

Rubber bands were involved.
His hair suffered.
Multiple ponytails were created.

Later,
near the back of a mortuary,
they shared their first kiss.

Yes.
That is exactly what it sounds like.`,

`Fast forward two years.

Different cities.
Different routines.
Same connection.

Still talking.
Still flirting.
Still choosing each other,
even when it’s inconvenient.

The investigation confirms:

This was never temporary.
And it still isn’t.`
];

let slideIndex = 0;
let charIndex = 0;

function goToStory() {
  console.log("goToStory triggered");
  clickSound.play();

  document.getElementById("screen7").classList.add("hidden");
  document.getElementById("screen8").classList.remove("hidden");

  setTimeout(startTyping, 300);
}


function startTyping() {
  const storyText = document.getElementById("storyText");

  storyText.textContent = "";
  charIndex = 0;

  typingSound.currentTime = 0;
  typingSound.loop = true;
  typingSound.play();

  typeChar();
}

function typeChar() {
  const storyText = document.getElementById("storyText");

  if (charIndex < storySlides[slideIndex].length) {
    storyText.textContent += storySlides[slideIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeChar, 35);
  } else {
    typingSound.pause();
  }
}



function nextStory() {
  clickSound.play();

  if (slideIndex < storySlides.length - 1) {
    slideIndex++;
    startTyping();
  } else {
  document.getElementById("screen8").classList.add("hidden");
  document.getElementById("screen9").classList.remove("hidden");
}

}


function findItem(item, el) {
  const listItem = document.getElementById("item-" + item);
  const msg = document.getElementById("evidenceMessage");

  if (listItem && !listItem.classList.contains("found")) {
    listItem.classList.add("found");
    listItem.style.textDecoration = "line-through";
    listItem.style.opacity = "0.5";

    msg.innerText = "Evidence secured.";

    el.classList.add("found");
    el.style.pointerEvents = "none";
  }
}

function handleRoomClick(e) {
  // If click was on a correct hotspot, ignore
  if (e.target.classList.contains("correct")) return;

  wrongEvidence();
}

function wrongEvidence() {
  const msg = document.getElementById("evidenceMessage");

  const responses = [
    "Nice try, investigator.",
    "That’s just clutter.",
    "Irrelevant evidence.",
    "Focus.",
    "You’re overthinking it.",
    "This will not hold up in court."
  ];

  msg.innerText = responses[Math.floor(Math.random() * responses.length)];
}

let timeLeft = 600; // 10 minutes in seconds
let timerInterval;

function startTimer() {
  const timerEl = document.getElementById("timer");

  timerInterval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerEl.innerText =
      "Time Remaining: " +
      minutes +
      ":" +
      (seconds < 10 ? "0" : "") +
      seconds;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerEl.innerText =
        "Time has elapsed. Investigation may continue.";
    }

    timeLeft--;
  }, 1000);
}

function enterCrimeScene() {
  clickSound.play();

  itemsFound = 0;       

  document.getElementById("screen9").classList.add("hidden");
  document.getElementById("screen10").classList.remove("hidden");

  startTimer();
}

function proceedToClosure() {
  clearInterval(timerInterval);

  document.getElementById("screen10").classList.add("hidden");
  document.getElementById("screen11").classList.remove("hidden");
}
function acknowledgeCase() {
  clickSound.play();

  document.getElementById("screen11").classList.add("hidden");
  document.getElementById("screen12").classList.remove("hidden");
}
