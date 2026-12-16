// 請將下方網址替換成桑納正式的 LINE、預約系統與 Threads 連結。
const links = {
  line: "https://lin.ee/你的LINE官方帳號代碼",
  booking: "https://你的預約系統網址",
  threads: "https://www.threads.net/@你的帳號"
};

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
document.querySelector("#year").textContent = new Date().getFullYear();
