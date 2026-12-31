const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
let muted=false, ctx, last=0;
try{muted=sessionStorage.getItem("muted")==="1"}catch(e){}
function tap(){
  if(muted||Date.now()-last<80)return; last=Date.now();
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume();
  const o_type="triangle";
  const o=ctx.createOscillator(), g=ctx.createGain(), t=ctx.currentTime;
  o.type=o_type; o.frequency.setValueAtTime(900,t); o.frequency.exponentialRampToValueAtTime(300,t+.06);
  g.gain.setValueAtTime(.3,t); g.gain.exponentialRampToValueAtTime(.001,t+.07);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+.08);
}
const label=()=>$("#sound").textContent=muted?"Sound off":"Sound on"; label();
document.addEventListener("click",e=>{if(e.target.closest("a,button"))tap()});
$("#sound").onclick=()=>{muted=!muted;label();try{sessionStorage.setItem("muted",muted?"1":"0")}catch(e){}tap()};
$("#menu").onclick=()=>$("#menu").setAttribute("aria-expanded",$("#links").classList.toggle("open"));
$$("#links a").forEach(a=>a.onclick=()=>$("#links").classList.remove("open"));
$$(".ig").forEach(a=>{a.href=INSTAGRAM;a.target="_blank";a.rel="noopener"});
$("#journey").innerHTML=JOURNEY.map(([t,y,p,d,g])=>`<li><h3>${t}</h3>${y?`<time>${y}</time>`:""}${p?`<h4>${p}</h4>`:""}<p>${d}</p>${g.map(x=>`<span>#${x}</span>`).join("")}</li>`).join("");
$("#open").onclick=()=>$("#pop").showModal();
$$("dialog").forEach(d=>{
  d.querySelector(".x").onclick=()=>d.close();
  d.addEventListener("click",e=>{const r=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
  d.addEventListener("close",()=>d.querySelectorAll("video,iframe").forEach(m=>m.remove()));
});
$("#copy").onclick=async()=>{
  try{await navigator.clipboard.writeText("interactwithnextkartik@gmail.com");$("#status").textContent="Email copied ✓"}
  catch(e){$("#status").textContent="Couldn't copy. Please select the address above."}
};
$$(".cats button").forEach(b=>b.onclick=()=>{
  if(b.dataset.cat==="social"){window.open(INSTAGRAM,"_blank","noopener");return}
  $("#gtitle").textContent=b.querySelector("b").textContent;
  const list=WORK.filter(w=>w.category===b.dataset.cat);
  $("#items").innerHTML=list.map(w=>{
    const m=w.src.includes("/embed/")?`<iframe src="${w.src}" title="${w.title}" allowfullscreen></iframe>`
      :/\.(mp4|webm|mov)$/i.test(w.src)?`<video src="${w.src}" controls playsinline preload="metadata"></video>`
      :`<img src="${w.src}" alt="${w.title}" loading="lazy">`;
    return `<figure>${m}<figcaption>${w.title}</figcaption></figure>`}).join("")||"<p>New work is coming soon.</p>";
  $("#gallery").showModal();
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.05});
document.body.classList.add("js");$$("section").forEach(s=>io.observe(s));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("#links a").forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50%"});
$$("#home,#about,#work,#contact").forEach(s=>spy.observe(s));
