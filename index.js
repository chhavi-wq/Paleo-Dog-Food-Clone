const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
})

function firstPageAnim(){
  var tl= gsap.timeline();
  tl.from("#navbar",{
    y:'-7',
    opacity:0,
    duration:0.5,
    ease:Expo.easeInOut,
    delay:0.1
  })
}
firstPageAnim();

const pRight=document.querySelector(".p-right");
const image=document.querySelector(".minced-meat");
const box=document.createElement("div");
const page=document.querySelector("#page6");
box.classList.add("boxDiv");
page.appendChild(box);

pRight.addEventListener("mousemove",function(e){
  box.style.display="block";
  const rect=pRight.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  box.style.left = (e.clientX - box.offsetWidth/2) +"px";
  box.style.top = (e.clientY - box.offsetHeight/2) + "px";

  image.style.clipPath=`circle(${box.offsetWidth/2}px at ${x}px ${y}px)`;

})
pRight.addEventListener("mouseleave",function(e){
  box.style.display="none";
  image.style.clipPath=`circle(0px at 0 0)`
})

const favs=document.querySelectorAll(".fav");
favs.forEach(fav=>{
  fav.addEventListener("click",()=>{
  const para = fav.nextElementSibling;
  const icon = fav.querySelector("i");
  if(para.style.opacity==="1"){
    para.style.opacity="0";
    icon.style.transform="rotate(0deg)";
  }else{
    para.style.opacity="1";
    icon.style.transform="rotate(45deg)";
}
});
})

const b1=document.querySelector(".imageBlock1");
const b2=document.querySelector(".imageBlock2");
const b3=document.querySelector(".imageBlock3");

const blocks=[b1,b2,b3];

function showOnly(block){
  blocks.forEach(b=>{
    b.classList.remove("show");
  })
  block.classList.add("show");
}

document.querySelector("#control").onclick=()=>{
  currentIdx = 0;
  showOnly(b2);
}
document.querySelector("#control2").onclick=()=>{
  currentIdx = 1;
  showOnly(b1);
}
document.querySelector("#control3").onclick=()=>{
  currentIdx = 2;
  showOnly(b3);
}
let currentIdx = 0;
setInterval(()=>{
  currentIdx = (currentIdx+1) % blocks.length;
  showOnly(blocks[currentIdx]);
},3000);

showOnly(blocks[currentIdx]);


