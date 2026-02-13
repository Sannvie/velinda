document.addEventListener("DOMContentLoaded",function(){

let index=0;
const slides=document.getElementById("slides");
const prevBtn=document.getElementById("prevBtn");
const nextBtn=document.getElementById("nextBtn");
const surpriseBtn=document.getElementById("surpriseBtn");
const musicBtn=document.getElementById("musicBtn");
const music=document.getElementById("bgm");
const dark=document.getElementById("darkScreen");

/* SLIDER */
nextBtn.addEventListener("click",function(){
if(index<9){index++;}
slides.style.transform="translateX(-"+index*100+"%)";
});

prevBtn.addEventListener("click",function(){
if(index>0){index--;}
slides.style.transform="translateX(-"+index*100+"%)";
});

/* TYPING */
const text="Aku bersyukur banget punya kamu 🤍";
let i=0;
function typing(){
if(i<text.length){
document.getElementById("typing").innerHTML+=text.charAt(i);
i++;
setTimeout(typing,50);
}
}
typing();

/* SURPRISE */
surpriseBtn.addEventListener("click",function(){
burst("💖",80,3);
burst("✨",60,2.5);
music.play().catch(()=>{});
setTimeout(()=>{dark.style.opacity="1";},3000);
});

/* MUSIC */
musicBtn.addEventListener("click",function(){
if(music.paused){music.play();}
else{music.pause();}
});

/* BURST FUNCTION */
function burst(symbol,count,duration){
for(let i=0;i<count;i++){
const el=document.createElement("div");
el.innerHTML=symbol;
el.className=symbol==="💖"?"love":"sparkle";
el.style.left="50%";
el.style.top="50%";

const x=(Math.random()-0.5)*window.innerWidth;
const y=(Math.random()-0.5)*window.innerHeight;

el.style.setProperty("--x",x+"px");
el.style.setProperty("--y",y+"px");

document.body.appendChild(el);

setTimeout(()=>{el.remove();},duration*1000);
}
}

});
