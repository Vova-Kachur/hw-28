// ======================
// Завдання 1
// ======================
const timer1Ref = document.querySelector(".timer1");
const message1Ref = document.querySelector(".message1");
const start1Btn = document.querySelector(".start1");

let time1 = 60;
let interval1 = null;

start1Btn.addEventListener("click", () => {
  clearInterval(interval1);
  time1 = 60;
  message1Ref.textContent = "";
  updateTimer1();

  interval1 = setInterval(() => {
    time1--;
    updateTimer1();

    if (time1 === 30) {
      message1Ref.textContent = "Залишилось менше половини часу!";
    }

    if (time1 === 0) {
      clearInterval(interval1);
      message1Ref.textContent = "Час вийшов!";
    }
  }, 1000);
});

function updateTimer1() {
  const minutes = String(Math.floor(time1 / 60)).padStart(2, "0");
  const seconds = String(time1 % 60).padStart(2, "0");
  timer1Ref.textContent = `${minutes}:${seconds}`;
}

// ======================
// Завдання 2
// ======================
const timer2Ref = document.querySelector(".timer2");
const start2Btn = document.querySelector(".start2");
const box2Ref = document.querySelector(".box2");

let time2 = 30000;
let interval2 = null;

start2Btn.addEventListener("click", () => {
  clearInterval(interval2);
  time2 = 30000;
  start2Btn.disabled = true;
  start2Btn.textContent = "Йде відлік...";
  box2Ref.classList.remove("animate");
  updateTimer2();

  interval2 = setInterval(() => {
    time2 -= 10;
    updateTimer2();

    if (time2 <= 10000) {
      box2Ref.classList.add("animate");
    }

    if (time2 <= 0) {
      clearInterval(interval2);
      timer2Ref.textContent = "00.000";
      start2Btn.disabled = false;
      start2Btn.textContent = "Почати знову";
    }
  }, 10);
});

function updateTimer2() {
  const seconds = Math.floor(time2 / 1000);
  const milliseconds = String(time2 % 1000).padStart(3, "0");
  timer2Ref.textContent = `${String(seconds).padStart(2, "0")}.${milliseconds}`;
}