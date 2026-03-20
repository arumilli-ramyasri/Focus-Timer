let time = 1500; // 25 min
let timer = null;
let isPaused = false;
let distractions = 0;

function updateDisplay(){
let min = Math.floor(time/60);
let sec = time % 60;

document.getElementById("time").innerText =
`${min}:${sec<10?"0":""}${sec}`;
}

// START
function startTimer(){

if(timer) return;

timer = setInterval(runTimer,1000);
}

// MAIN TIMER LOGIC
function runTimer(){

if(isPaused) return;

time--;

updateDisplay();

if(time <= 0){
clearInterval(timer);
timer = null;
showResult();
}
}

// PAUSE
function pauseTimer(){
isPaused = true;
}

// RESUME
function resumeTimer(){
if(timer){
isPaused = false;
}
}

// RESET
function resetTimer(){
clearInterval(timer);
timer = null;

time = 1500;
isPaused = false;
distractions = 0;

updateDisplay();

document.getElementById("count").innerText = "0 distractions";
document.getElementById("result").innerText = "";
}

// DISTRACTIONS
function addDistraction(){
distractions++;

document.getElementById("count").innerText =
distractions + " distractions";
}

// RESULT
function showResult(){

let msg = "";

if(distractions === 0){
msg = "🔥 Excellent focus!";
}
else if(distractions < 3){
msg = "👍 Good focus";
}
else{
msg = "⚠️ Too distracted!";
}

document.getElementById("result").innerText = msg;

saveSession();
}

// SAVE
function saveSession(){

let sessions =
JSON.parse(localStorage.getItem("sessions")) || [];

sessions.push({
date: new Date().toLocaleString(),
distractions: distractions
});

localStorage.setItem("sessions",
JSON.stringify(sessions));
}

updateDisplay();