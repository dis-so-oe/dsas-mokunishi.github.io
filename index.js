const button = document.querySelector("button");
const heading = document.querySelector("h1");

button.onclick = function () {
  const name = prompt("名前を入力してください:");
  heading.textContent = "こんにちは、" + name + "さん！";
};