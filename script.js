const question = document.querySelector("#question");
const message = document.querySelector("#message");
const yesButton = document.querySelector("#yesButton");
const noButton = document.querySelector("#noButton");
const actions = document.querySelector("#actions");
const dateForm = document.querySelector("#dateForm");
const dateIdeas = document.querySelector("#dateIdeas");
const answer = document.querySelector("#answer");
const timeInput = document.querySelector("#timeInput");
const placeInput = document.querySelector("#placeInput");
const heartField = document.querySelector(".heart-field");
const proposal = document.querySelector(".proposal");

const noPrompts = [
  {
    question: "Are you absolutely, completely, one hundred percent sure?",
    message: "Because my heart has already picked a cute cafe and a seat beside you.",
    ideas: ["Coffee date", "Dessert date", "Bookstore date"]
  },
  {
    question: "Think again, my love?",
    message: "No pressure. Just a tiny reminder that I look extra happy when I am with you.",
    ideas: ["Ice cream date", "Sunset walk", "Movie date"]
  },
  {
    question: "No coffee date, so which type of date should I plan?",
    message: "Choose any kind of date and I will bring the same excited heart.",
    ideas: ["Dinner date", "Picnic date", "Long drive"]
  },
  {
    question: "Maybe a little date instead?",
    message: "Even ten minutes with you would make my whole day softer.",
    ideas: ["Tea date", "Snack date", "Park bench date"]
  },
  {
    question: "Can I trade one no for one smile?",
    message: "I am still here, still asking sweetly, still hoping for you.",
    ideas: ["Stargazing date", "Homemade dinner", "Bakery date"]
  },
  {
    question: "What if I make it your favorite place?",
    message: "You pick the mood, I pick you. That sounds like a perfect plan.",
    ideas: ["Shopping date", "Beach date", "Arcade date"]
  },
  {
    question: "Last chance? Actually, I can ask forever.",
    message: "My patience is unlimited when the answer might be a date with you.",
    ideas: ["Brunch date", "Rainy walk", "Music date"]
  }
];

let noCount = 0;

function buildHearts() {
  const hearts = ["♥", "❤", "♡"];

  for (let index = 0; index < 46; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = hearts[index % hearts.length];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${16 + Math.random() * 30}px`);
    heart.style.setProperty("--opacity", `${0.28 + Math.random() * 0.52}`);
    heart.style.setProperty("--duration", `${8 + Math.random() * 9}s`);
    heart.style.setProperty("--delay", `${Math.random() * -14}s`);
    heart.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    heart.style.setProperty("--rotate", `${Math.random() * 180}deg`);
    heartField.appendChild(heart);
  }
}

function showIdeas(ideas) {
  dateIdeas.hidden = false;
  dateIdeas.innerHTML = "";

  ideas.forEach((idea) => {
    const chip = document.createElement("span");
    chip.textContent = idea;
    dateIdeas.appendChild(chip);
  });
}

function handleNo() {
  const prompt = noPrompts[noCount % noPrompts.length];
  noCount += 1;

  proposal.classList.add("is-looping");
  proposal.classList.remove("is-accepted");
  question.textContent = prompt.question;
  message.textContent = prompt.message;
  noButton.textContent = noCount % 3 === 0 ? "Still no?" : noCount % 3 === 1 ? "Think again" : "Are you sure?";
  yesButton.textContent = noCount > 2 ? "Okay yes, date me" : "Yes";
  showIdeas(prompt.ideas);
}

function handleYes() {
  proposal.classList.remove("is-looping");
  proposal.classList.add("is-accepted");
  question.textContent = "Yay, my favorite answer.";
  message.textContent = "Now tell me when and where. I will show up with happy eyes and a very grateful heart.";
  dateIdeas.hidden = true;
  actions.hidden = true;
  dateForm.hidden = false;
  answer.hidden = true;
  timeInput.focus();
}

function handleSubmit(event) {
  event.preventDefault();

  const time = timeInput.value.trim() || "your perfect time";
  const place = placeInput.value.trim() || "your favorite place";

  answer.textContent = `It is a date: ${time} at ${place}. I cannot wait.`;
  answer.hidden = false;
}

yesButton.addEventListener("click", handleYes);
noButton.addEventListener("click", handleNo);
dateForm.addEventListener("submit", handleSubmit);

buildHearts();
