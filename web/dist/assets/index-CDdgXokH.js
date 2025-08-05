console.log("Hello World");document.addEventListener("DOMContentLoaded",function(){console.log("DOM is ready!"),document.querySelectorAll('a[href^="#"]').forEach(t=>{t.addEventListener("click",function(o){o.preventDefault();const e=document.querySelector(this.getAttribute("href"));e&&e.scrollIntoView({behavior:"smooth"})})})});
//# sourceMappingURL=index-CDdgXokH.js.map
