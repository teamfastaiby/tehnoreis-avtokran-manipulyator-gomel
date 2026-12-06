(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var bands=$$(".band img");
  function onScroll(){
    var h=document.documentElement,y=h.scrollTop;
    bar.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(!reduce) bands.forEach(function(im){
      var r=im.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      im.style.transform="translate3d(0,"+(p*30).toFixed(1)+"px,0)";
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window&&!reduce){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.05});
    $$(".r").forEach(function(el){ob.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});
  // фильтр грузов
  var chips=$$(".chips button"),items=$$(".glist span");
  chips.forEach(function(b){
    b.addEventListener("click",function(){
      var k=b.getAttribute("data-f");
      chips.forEach(function(x){x.classList.toggle("on",x===b)});
      items.forEach(function(it){
        var cats=(it.getAttribute("data-c")||"").split(" ");
        it.classList.toggle("hide",k!=="all"&&cats.indexOf(k)===-1);
      });
    });
  });
  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv) bg.addEventListener("click",function(){nv.classList.toggle("open")});
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():""};
      var txt=["Заявка с сайта ТехноРейс:","Имя: "+(g("name")||"—"),"Телефон: "+(g("phone")||"—"),
        "Груз: "+(g("cargo")||"—"),"Что нужно: "+(g("what")||"—"),"Откуда: "+(g("from")||"—"),
        "Куда: "+(g("to")||"—"),"Дата: "+(g("date")||"—"),"Часы: "+(g("hours")||"—"),
        "Комментарий: "+(g("note")||"—")].join("\n");
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  });
})();
