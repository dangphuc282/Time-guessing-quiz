"use strict";

const timer = document.getElementById("timer");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

const soundStart = new Audio("sound/start.mp3");
const soundStop1 = new Audio("sound/stop1.mp3");
const soundStop2 = new Audio("sound/stop2.mp3");
const soundReset = new Audio("sound/reset.mp3");


let startTime;
let timeoutid;
let stopTime = 0;

setButtonStateInitial();


start.addEventListener("click", function () {
  soundStart.play();
  setButtonStateRunning();
  startTime = Date.now();
  countUp();
}, false);


stop.addEventListener("click", function () {
  clearTimeout(timeoutid);
  setButtonStateStopped();
  soundStop1.play();

  stopTime += Date.now() - startTime;

  const d = new Date(stopTime);
  const seconds = d.getSeconds() + d.getMilliseconds() / 1000;

  console.log(`現在の秒数: ${seconds.toFixed(3)}秒`);

 
  if (seconds >= 10 && seconds < 11) {
    soundStop2.play();

    document.body.style.background =
      "black url('img/fireworks.gif') no-repeat center center fixed";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundBlendMode = "normal";
  } else {
   
    document.body.style.background =
      "rgba(233, 168, 227, 0.6)";
    document.body.style.backgroundBlendMode = "soft-light";
  }
}, false);


reset.addEventListener("click", function () {
  soundReset.play();
  setButtonStateInitial();
  timer.textContent = "00:00.000";
  stopTime = 0;

  
  document.body.style.background = "rgba(233, 168, 227, 0.6)";
  document.body.style.backgroundBlendMode = "soft-light";
}, false);


function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  timer.textContent = `${m}:${s}.${ms}`;
  timeoutid = setTimeout(countUp, 10);
}


function setButtonStateInitial() {
  start.classList.remove("js-inactive");
  stop.classList.add("js-inactive");
  reset.classList.add("js-inactive");
  start.classList.remove("js-unclickable");
  stop.classList.add("js-unclickable");
  reset.classList.add("js-unclickable");
}

function setButtonStateRunning() {
  timer.classList.add("timer-fontColor_hidden");
  start.classList.add("js-inactive");
  stop.classList.remove("js-inactive");
  reset.classList.add("js-inactive");
  start.classList.add("js-unclickable");
  stop.classList.remove("js-unclickable");
  reset.classList.add("js-unclickable");
}

function setButtonStateStopped() {
  timer.classList.remove("timer-fontColor_hidden");
  timer.classList.add("timer_appear");
  start.classList.remove("js-inactive");
  stop.classList.add("js-inactive");
  reset.classList.remove("js-inactive");
  start.classList.remove("js-unclickable");
  stop.classList.add("js-unclickable");
  reset.classList.remove("js-unclickable");
}
