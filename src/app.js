import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");
};

const icons = ["♦" ,"♥", "♠", "♣"]
const numbersCards = [1,2,3,4,5,6,7,8,9,10,"J","Q","K","A"]

let iconUser = icons[Math.floor(Math.random()* icons.length)]

let root = document.getElementById("root");
root.classList.add("my-card");

let divTop = document.createElement("div");
root.appendChild(divTop);
divTop.classList.add("divTop")
divTop.innerHTML = iconUser
if (iconUser === "♦"  || iconUser === "♥"){
  divTop.style.color = "Red"
}

let divMid = document.createElement("div");
root.appendChild(divMid);
divMid.classList.add("divMid")
divMid.innerHTML = numbersCards[Math.floor(Math.random()* numbersCards.length)]
if (iconUser === "♦"  || iconUser === "♥"){
  divMid.style.color = "Red"
}

let divbot = document.createElement("div");
root.appendChild(divbot);
divbot.classList.add("divBot")
divbot.innerHTML = iconUser
if (iconUser === "♦"  || iconUser === "♥"){
  divbot.style.color = "Red"
}
