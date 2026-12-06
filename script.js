(function(){var skip=document.querySelector(".skip-link");if(!skip)return;
skip.addEventListener("click",function(event){var main=document.querySelector("main:not([hidden])");
if(!main)return;event.preventDefault();main.focus()})})();
(function(){var button=document.querySelector(".menu-toggle"),nav=document.getElementById("primary-nav");
var brand=document.querySelector(".brand");
if(!button||!nav||!brand)return;
var mobile=window.matchMedia("(max-width: 767px)");
function setOpen(open){var label=open?"Close":"Menu";nav.classList.toggle("menu-closed",!open);button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",label);button.textContent=label}
function menuControls(){return [brand,button].concat(Array.prototype.slice.call(nav.querySelectorAll("a")))}
document.documentElement.classList.add("js");
setOpen(!mobile.matches);
button.addEventListener("click",function(){setOpen(button.getAttribute("aria-expanded")!=="true")});
nav.addEventListener("click",function(event){if(event.target.closest("a")&&mobile.matches){setOpen(false);button.focus()}});
document.addEventListener("keydown",function(event){
var open=mobile.matches&&button.getAttribute("aria-expanded")==="true";
if(event.key==="Escape"&&open){setOpen(false);button.focus();return}
if(event.key!=="Tab"||!open)return;
var controls=menuControls(),index=controls.indexOf(document.activeElement);
if(event.shiftKey&&(index<=0)){event.preventDefault();controls[controls.length-1].focus()}
else if(!event.shiftKey&&(index===controls.length-1||index===-1)){event.preventDefault();controls[0].focus()}
});
mobile.addEventListener("change",function(event){setOpen(!event.matches)});
})();
