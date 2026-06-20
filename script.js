/* LOADER */

window.addEventListener("load", () => {

setTimeout(() => {

const loader = document.getElementById("loader");

if(loader){
  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";
  },1000);
}

},3000);

});

/* STARS */

const starsContainer = document.querySelector(".stars");

if(starsContainer){

for(let i=0;i<200;i++){

const star = document.createElement("div");

star.classList.add("star");

star.style.left = Math.random()*100 + "%";
star.style.top = Math.random()*100 + "%";

star.style.opacity = Math.random();

star.style.animationDelay =
Math.random()*5 + "s";

starsContainer.appendChild(star);

}

}

/* CURSOR GLOW */

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

if(glow){

glow.style.left =
e.clientX - 150 + "px";

glow.style.top =
e.clientY - 150 + "px";

}

});

/* MUSIC BUTTON */

const musicBtn =
document.getElementById("musicBtn");

const bgMusic =
document.getElementById("bgMusic");

if(musicBtn && bgMusic){

musicBtn.addEventListener("click",()=>{

if(bgMusic.paused){

  bgMusic.play();

  musicBtn.innerHTML = "🔊";

}else{

  bgMusic.pause();

  musicBtn.innerHTML = "🎵";

}

});

}

/* LETTER TYPING EFFECT */

const text = `

Thank you for every sacrifice,
every lesson,
every silent prayer
and every moment you stood beside me.

You taught me strength,
discipline,
patience
and courage.

Today I realise that
every achievement of mine
contains a part of your sacrifice.

Thank you for being
my guide,
my hero
and my biggest supporter.

Happy Father's Day Papa Ji ❤️

— Krrish

`;

const typing =
document.getElementById("typing");

let i = 0;

function typeWriter(){

if(typing && i < text.length){

typing.innerHTML +=
text.charAt(i);

i++;

setTimeout(typeWriter,35);

}

}

setTimeout(typeWriter,3500);

/* COUNTERS */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const target =
+counter.dataset.target;

let count = 0;

const speed = target / 200;

function update(){

count += speed;

if(count < target){

  counter.innerText =
  Math.floor(count)
  .toLocaleString();

  requestAnimationFrame(update);

}else{

  counter.innerText =
  target.toLocaleString();

}

}

update();

});

/* GSAP ANIMATIONS */

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray("section")
.forEach(section=>{

gsap.from(section,{

opacity:0,
y:80,

duration:1.2,

scrollTrigger:{
  trigger:section,
  start:"top 80%"
}

});

});

/* PHOTO CARD TILT */

document
.querySelectorAll(".photo-card")
.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
(x - rect.width/2)/15;

const rotateX =
-(y - rect.height/2)/15;

card.style.transform =
`rotateY(${rotateY}deg)
 rotateX(${rotateX}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"rotateY(0deg) rotateX(0deg)";

});

});

/* SHOOTING STARS */

setInterval(()=>{

const star =
document.createElement("div");

star.className =
"shooting-star";

star.style.left = "110%";

star.style.top =
Math.random()*40 + "%";

document.body.appendChild(star);

star.animate(

[
  {
    transform:
    "translate(0,0) rotate(-35deg)"
  },
  {
    transform:
    "translate(-1800px,900px) rotate(-35deg)"
  }
],

{
  duration:2500
}

);

setTimeout(()=>{

star.remove();

},2500);

},4000);
