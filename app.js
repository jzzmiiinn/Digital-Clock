const period = document.getElementById("period");
const hour = document.getElementById("hours");
const minute = document.getElementById("minutes");
const second = document.getElementById("seconds");
const day = document.getElementById("days");
const month = document.getElementById("months");
const year = document.getElementById("years");

function updateClock() {
  const date = new Date();

  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  let d = date.getDate();
  let mo = date.getMonth() + 1;
  let y = date.getFullYear();

  period.textContent = h >= 12 ? "PM" : "AM";

  h = h % 12;
  h = h === 0 ? 12 : h;

  hour.textContent = h < 10 ? "0" + h : h;
  minute.textContent = m < 10 ? "0" + m : m;
  second.textContent = s < 10 ? "0" + s : s;
  day.textContent = d < 10 ? "0" + d : d;
  month.textContent = mo < 10 ? "0" + mo : mo;
  year.textContent = y;
}

updateClock();
setInterval(updateClock, 1000);
