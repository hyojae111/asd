const themeToggle = document.querySelector("#themeToggle");
const todayText = document.querySelector("#todayText");

const formatter = new Intl.DateTimeFormat("ko-KR", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

todayText.textContent = formatter.format(new Date());

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("cool");
});
