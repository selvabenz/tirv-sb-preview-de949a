(function(){
var SB=window.SB={cache:{},wait:{}},$=function(i){return document.getElementById(i)};
var KL={"study-note":["விளக்கக் குறிப்பு","ESV"],"NET-sn":["ஆய்வுக் குறிப்பு","NET sn"],"NET-map":["வரைபடக் குறிப்பு","NET"],
 "NET-tn":["மொழிபெயர்ப்புக் குறிப்பு","NET tn"],"NET-tc":["மூலபாடக் குறிப்பு","NET tc"],"esv-footnote":["ESV அடிக்குறிப்பு","ESV"],"irv-f":["அடிக்குறிப்பு","IRV"]};
var TAG={"NET-sn":"NET","NET-map":"NET","NET-tn":"NET tn","NET-tc":"NET tc","esv-footnote":"ESV அடி."};
var FALL={map:"வரைபடம்",chart:"விளக்கப்படம்",diagram:"படம்",timeline:"கால அட்டவணை"};
var IC={fact:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 7v5"/><circle cx="8" cy="4" r=".6" fill="currentColor"/></svg>',
 profile:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="5.4" r="2.6"/><path d="M2.8 14c.6-3 2.6-4.4 5.2-4.4s4.600 1.400 5.200 4.400"/></svg>',
 map:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2.200 2 2.200 10 0 12M8 2c-2.200 2-2.200 10 0 12"/></svg>',
 globe:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c7 6 7 30 0 36M24 6c-7 6-7 30 0 36M9 14h30M9 34h30"/></svg>',
 pic:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1"/><path d="M2 11l3.500-3.500 3 3 2-2 3.500 3.500"/></svg>'};
var DEF={esv:1,sn:1,tn:0,band:1,boxes:1,marks:1,size:0,scol:2,ncol:3,charts:"table",boxpos:"after",accent:"teal",theme:"auto"};
var view={},k0;for(k0 in DEF)view[k0]=DEF[k0];
try{var sv=JSON.parse(localStorage.getItem("sb-view")||"null");if(sv)for(k0 in DEF)if(typeof sv[k0]==typeof DEF[k0])view[k0]=sv[k0]}catch(e){}
function save(){try{localStorage.setItem("sb-view",JSON.stringify(view))}catch(e){}}
var st={b:null,c:null,v:null},cur=null,card=null;
SB.index=function(d){SB.meta=d};
SB.chapter=function(b,c,d){var k=b+"."+c;SB.cache[k]=d;(SB.wait[k]||[]).forEach(function(f){f(d)});delete SB.wait[k]};
function load(b,c){return new Promise(function(res,rej){var k=b+"."+c;if(SB.cache[k])return res(SB.cache[k]);
 if(SB.wait[k])return SB.wait[k].push(res);SB.wait[k]=[res];var s=document.createElement("script");s.src="data/"+b+"/"+c+".js";
 s.onerror=function(){delete SB.wait[k];rej(new Error(k))};document.head.appendChild(s)})}
function book(b){return SB.meta.books.filter(function(x){return x.code==b})[0]}
function h(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function has(k){return SB.meta.kinds.indexOf(k)>=0}
function parse(){var m=(location.hash||"").slice(1).split(".");var b=book(m[0])?m[0]:SB.meta.books[0].code,B=book(b);
 var c=m[1]===undefined||m[1]===""?B.chapters[0]:+m[1];if(B.chapters.indexOf(c)<0)c=B.chapters[0];return {b:b,c:c,v:m[2]||null}}
function go(b,c,v){location.hash="#"+b+"."+c+(v?"."+v:"")}
function fill(){var bs=$("book"),cs=$("chap"),B=book(st.b),i=B.chapters.indexOf(st.c);
 bs.innerHTML=SB.meta.books.map(function(x){return '<option value="'+x.code+'">'+h(x.name)+"</option>"}).join("");bs.value=st.b;
 cs.innerHTML=B.chapters.map(function(c){return '<option value="'+c+'">'+(c?c:"அறிமுகம்")+"</option>"}).join("");cs.value=st.c;
 $("prev").disabled=i<=0;$("next").disabled=i>=B.chapters.length-1}

/* ---------- view settings */
function dark(){return view.theme=="dark"||(view.theme=="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)}
function applyView(){document.documentElement.dataset.theme=dark()?"dark":"light";var b=document.body;b.classList.toggle("sc1",view.scol==1);
 b.classList.toggle("nc2",view.ncol==2);b.classList.toggle("deep",view.accent=="deep");b.classList.toggle("marks",!!view.marks);
 b.style.setProperty("--fs",(17.5+view.size*1.5)+"px")}
function seg(key,opts){return '<span class="seg">'+opts.map(function(o){return '<button type="button" data-set="'+key+'" data-val="'+o[0]+'" aria-pressed="'+(String(view[key])==String(o[0]))+'">'+o[1]+"</button>"}).join("")+"</span>"}
function menu(){var sw=[["esv","விளக்கக் குறிப்புகள் (ESV)",has("study-note")],["sn","ஆய்வுக் குறிப்புகள் (NET sn)",has("NET-sn")],
  ["tn","மொழிபெயர்ப்பு, மூலபாடக் குறிப்புகளும் பக்கத்தில் (NET tn, tc)",has("NET-tn")||has("NET-tc")],["band","ஒத்த வசனங்கள், அடிக்குறிப்புகள்",1],
  ["boxes","கட்டங்கள்: உண்மை, சுயவிவரம், வரைபடம், விளக்கப்படம்",1],["marks","குறிப்புள்ள சொற்களுக்குப் புள்ளிக்கோடு",1]];
 var o="<h5>குறிப்புகள்</h5>"+sw.filter(function(r){return r[2]}).map(function(r){return '<label><input type="checkbox" data-k="'+r[0]+'"'+(view[r[0]]?" checked":"")+"> <span>"+r[1]+"</span></label>"}).join("");
 o+="<h5>பக்க அமைப்பு</h5>"+[["வசன நெடுவரிசைகள்",seg("scol",[[2,"2"],[1,"1"]])],["குறிப்பு நெடுவரிசைகள்",seg("ncol",[[3,"3"],[2,"2"]])],
  ["விளக்கப்படங்கள்",seg("charts",[["table","அட்டவணை"],["list","பட்டியல்"]])],
  ["கட்டங்களின் இடம்",seg("boxpos",[["after","குறிப்புகளுக்குப் பின்"],["mid","வசனத்திற்குப் பின்"]])],
  ["நிறம்",seg("accent",[["teal","நீலப்பச்சை"],["deep","அடர் நீலம்"]])],
  ["தோற்றம்",seg("theme",[["auto","தானியங்கி"],["light","வெளிர்"],["dark","இருள்"]])],
  ["எழுத்தளவு",'<span class="seg"><button type="button" data-sz="-1" aria-label="சிறிய எழுத்து">A−</button><button type="button" data-sz="1" aria-label="பெரிய எழுத்து">A+</button></span>']
 ].map(function(r){return '<div class="row"><span>'+r[0]+"</span>"+r[1]+"</div>"}).join("");
 $("menu").innerHTML=o}
function redraw(){if(!cur)return;var y=window.scrollY;render(cur,true);window.scrollTo(0,y)}

/* ---------- boxes */
function plate(b){if(b.img)return '<img src="pictures/'+encodeURIComponent(b.img)+'" alt="'+h(b.title||FALL[b.type])+'" loading="lazy">';
 return '<div class="plate"><div>'+IC.globe+"<b>"+FALL[b.type]+"</b>படம் பின்னர் சேர்க்கப்படும்</div></div>"}
function box(b){var t=b.type,ttl=h(b.title||FALL[t]||"");
 if(t=="fact"||t=="profile"||t=="plain")return '<section class="box '+t+'">'+(b.title?'<div class="bar"><span class="ic">'+IC[t=="profile"?"profile":"fact"]+"</span>"+ttl+"</div>":"")+'<div class="bd">'+b.html+"</div></section>";
 if(t=="timeline")return '<div class="tl"><div class="arrow">'+ttl+'</div><div class="tx">'+(b.img?plate(b):"படம் பின்னர் சேர்க்கப்படும்")+"</div></div>";
 if(b.bare&&!b.img)return '<section class="box wide bare"><div class="bd"><span class="ic">'+IC.pic+"</span><span><b>"+ttl+"</b><br>படம் பின்னர் சேர்க்கப்படும்</span></div></section>";
 if(t=="chart"){var tx=(b.text||[]).map(function(x){return '<p class="cx">'+x+"</p>"}).join(""),body,it=b.items||[];
  if(b.img)body='<div class="mapb pic">'+plate(b)+"</div>";
  else if(view.charts=="table"&&b.table){var T=b.table;body="<table>"+T.rows.map(function(r,ri){var hd=T.head&&ri==0;
    if(r.length==1&&T.cols>1)return '<tr><td class="sub" colspan="'+T.cols+'">'+h(it[r[0]-1])+"</td></tr>";
    return "<tr>"+r.map(function(x,ci){var c=x?h(it[x-1]):"";return hd?'<th scope="col">'+c+"</th>":(ci==0&&T.cols>2?'<td class="lab">':"<td>")+c+"</td>"}).join("")+"</tr>"}).join("")+"</table>"}
  else body='<div class="cells">'+it.map(function(x){return "<div>"+h(x)+"</div>"}).join("")+"</div>";
  return '<section class="box wide chart"><div class="ct">'+ttl+"</div>"+tx+body+((b.foot||[]).length?'<div class="foot">'+b.foot.map(h).join("<br>")+"</div>":"")+"</section>"}
 var side=(b.text||[]).map(function(x){return "<p>"+x+"</p>"}).join("")+((b.legend||[]).length?'<ul class="legend">'+b.legend.map(function(x){return "<li>"+h(x)+"</li>"}).join("")+"</ul>":"")+
  ((b.places||[]).length?'<div class="chips">'+b.places.map(function(x){return "<span>"+h(x)+"</span>"}).join("")+"</div>":"");
 return '<section class="box wide map"><div class="bar"><span class="ic">'+(t=="map"?IC.map:IC.pic)+"</span>"+ttl+'</div><div class="mapb">'+plate(b)+"<div>"+side+"</div></div></section>"}

/* ---------- a page */
function shown(n){var k=n.k;if(k=="study-note")return view.esv;if(k=="NET-sn"||k=="NET-map")return view.sn;if(k=="NET-tn"||k=="NET-tc")return view.tn;return k!="irv-f"}
function reach(n){var k=n.k;if(k=="study-note")return view.esv;if(k=="NET-sn"||k=="NET-map")return view.sn;return true}
function flags(n){return (n.x?'<span class="hid">மறைக்கப்படும் (hidden): '+h(n.x)+"</span>":"")+(n.s?' <span class="stt">['+h(n.s)+"]</span>":"")}
function noteHtml(n,i,c){if(n.ov)return '<div class="note ov" data-i="'+i+'"><span class="ttl">'+h(n.t||"")+'</span><span class="ref" data-v="'+n.v+'">'+h(n.r)+"</span>"+n.h+flags(n)+"</div>";
 return '<p class="note" data-i="'+i+'"><span class="ref" data-v="'+n.v+'">'+h(n.k=="study-note"&&n.r?n.r:c+":"+n.v)+"</span>"+(TAG[n.k]?'<span class="tag">'+TAG[n.k]+"</span>":"")+
  (n.a?'<span class="lem">'+h(n.a)+"</span> ":"")+n.h+flags(n)+"</p>"}
function hcls(t){return t.indexOf("ms")==0?"ms":(t=="r"||t=="mr"||t=="d"||t=="sp")?"r":"s"}
function sheet(p,pi,d,c,B){var o=['<div class="rh"><span><span class="pg">'+p.pno+'</span><span class="bk">'+h(B.name)+"</span> "+h(p.ref)+"</span><span>"+h(SB.meta.title)+"</span></div>"];
 var hd=[],body=[],firstP=true,num=false;
 p.blocks.forEach(function(b){
  if(b.x!==undefined){var cl=hcls(b.t);(body.length?body:hd).push((cl=="s"?'<h2 class="s">':'<p class="'+cl+'">')+h(b.x)+(cl=="s"?"</h2>":"</p>"));firstP=true;return}
  if(!b.v.length){body.push('<p class="b"></p>');return}
  var t=['<p class="'+b.t+(firstP?" first":"")+'">'];firstP=false;
  b.v.forEach(function(v){t.push('<span class="v" data-v="'+v[0]+'">');
   if(v[1]){if(p.open&&!num&&v[0].split("-")[0]=="1"){t.push('<span class="cn" data-vn="'+v[0]+'" aria-label="அதிகாரம் '+c+'">'+c+"</span>");num=true}else t.push('<sup class="vn" data-vn="'+v[0]+'">'+v[0]+"</sup>")}
   v[2].forEach(function(s){if(!s[1].length)t.push(h(s[0]));else if(s[0]==="")t.push('<sup class="pt" data-n="'+s[1].join(",")+'">*</sup>');else t.push('<span class="a" data-n="'+s[1].join(",")+'">'+h(s[0])+"</span>")});
   t.push(" </span>")});t.push("</p>");body.push(t.join(""))});
 o.push('<div class="hd">'+hd.join("")+'</div><div class="scr">'+body.join("")+"</div>");
 if(view.band&&p.band.length)o.push('<div class="band" aria-label="ஒத்த வசனங்கள்">'+p.band.map(function(b){return '<span class="be"><b>'+c+":"+b.v+"</b>"+(b.f.length?'<span class="fn">* '+b.f.join(" · ")+"</span>"+(b.x.length?" · ":""):"")+b.x.join("; ")+"</span>"}).join(" ")+"</div>");
 var bx=view.boxes&&p.boxes.length?'<div class="boxes">'+p.boxes.map(box).join("")+"</div>":"";
 if(view.boxpos=="mid")o.push(bx);
 var ns=[];d.notes.forEach(function(n,i){if(n.p==pi&&shown(n))ns.push(noteHtml(n,i,c))});
 if(ns.length)o.push('<div class="notes">'+ns.join("")+"</div>");
 if(view.boxpos!="mid")o.push(bx);
 return '<article class="sheet" data-p="'+pi+'">'+o.join("")+"</article>"}

/* ---------- the introduction */
function sec(s){
 if(s.type=="outline")return '</div><div class="outline"><h3>'+h(s.h)+'</h3><div class="oes">'+s.items.map(function(i){return '<div class="oe'+(i.l==2?" l2":"")+'"><span class="num">'+h(i.n)+'</span><span class="tx">'+i.h+'</span><span class="rf">'+i.r+"</span></div>"}).join("")+'</div></div><div class="icols">';
 if(s.type=="figure")return "</div>"+s.items.map(function(i){return i.box.type=="timeline"?box(i.box):'<div class="boxes" style="margin:20px 0">'+box(i.box)+"</div>"}).join("")+'<div class="icols">';
 var o=s.h?"<h3>"+h(s.h)+"</h3>":"";
 if(s.type=="list")return o+"<ol>"+s.items.map(function(i){return '<li><span class="num">'+h(i.n)+"</span><span>"+i.h+(i.r?" ("+i.r+")":"")+"</span></li>"}).join("")+"</ol>";
 return o+s.items.map(function(i){if(i.t=="fig")return "</div>"+(i.box.type=="timeline"?box(i.box):'<div class="boxes" style="margin:20px 0">'+box(i.box)+"</div>")+'<div class="icols">';
  if(i.t=="li")return '<p style="padding-left:'+(i.l==2?2.6:1.3)+'em">'+h(i.n)+" "+i.h+(i.r?" ("+i.r+")":"")+"</p>";return "<p"+(i.t=="q"?' class="q"':"")+">"+i.h+"</p>"}).join("")}
function introHtml(I){var o=['<div class="rh"><span><span class="pg">'+I.pno+'</span><span class="bk">'+h(I.name)+"</span> அறிமுகம்</span><span>"+h(SB.meta.title)+"</span></div>",
  '<header class="tb"><h1>'+h(I.name)+"</h1>"+(I.full&&I.full!=I.name?"<p>"+h(I.full)+"</p>":"")+"</header>"];
 if(I.irv.length)o.push((I.esv.length?'<div class="kick">IRV அறிமுகம்</div>':"")+'<div class="icols">'+I.irv.map(sec).join("")+"</div>");
 if(I.esv.length)o.push('<div class="kick">ஆய்வு அறிமுகம்</div><div class="icols">'+I.esv.map(sec).join("")+"</div>");
 return '<article class="sheet intro">'+o.join("").replace(/<div class="icols"><\/div>/g,"")+"</article>"}

/* ---------- show a chapter */
function chapterHtml(d,c,B){return d.intro?introHtml(d.intro):d.pages.map(function(p,pi){return sheet(p,pi,d,c,B)}).join("")}
function render(d,keep){cur=d;var B=book(st.b),i=B.chapters.indexOf(st.c),pv=B.chapters[i-1],nx=B.chapters[i+1];closeCard();
 $("stage").innerHTML=chapterHtml(d,st.c,B)+'<div id="nav2">'+(pv!==undefined?'<a href="#'+st.b+"."+pv+'">← '+(pv||"அறிமுகம்")+"</a>":"<span></span>")+(nx!==undefined?'<a href="#'+st.b+"."+nx+'">'+nx+" →</a>":"")+"</div>";
 if(d.notes)[].forEach.call(document.querySelectorAll("#stage .a,#stage .pt"),function(e){var on=e.dataset.n.split(",").some(function(x){return reach(d.notes[+x])});e.classList.toggle("on",on);if(on){e.tabIndex=0;e.setAttribute("role","button")}});
 if(keep)return;if(st.v&&d.pages){var k=vkey(st.v,d);if(k){pick(k,true);return}}window.scrollTo(0,0)}
function vkey(v,d){var hit=null;(d.pages||[]).forEach(function(p){p.blocks.forEach(function(b){(b.v||[]).forEach(function(x){var r=x[0].split("-");if(x[0]==v||(+r[0]<=+v&&+v<=+r[r.length-1]))hit=hit||x[0]})})});return hit}
function closeCard(){if(card){card.remove();card=null}[].forEach.call(document.querySelectorAll(".hot"),function(e){e.classList.remove("hot")})}
function openCard(el){closeCard();var d=cur,ids=el.dataset.n.split(",").map(Number).filter(function(i){return reach(d.notes[i])});if(!ids.length)return;
 [].forEach.call(document.querySelectorAll("#stage .a"),function(e){if(e.dataset.n.split(",").some(function(i){return ids.indexOf(+i)>=0}))e.classList.add("hot")});
 var items=ids.map(function(i){var n=d.notes[i],K=KL[n.k]||[n.k,""],pg=document.querySelector('#stage .note[data-i="'+i+'"]'),body=n.h,plain=body.replace(/<[^>]+>/g,"");if(pg)pg.classList.add("hot");
  if(pg&&plain.length>260)body=h(plain.slice(0,240))+'… <span class="more">(முழுக் குறிப்பு கீழே)</span>';
  return '<div class="ci k-'+n.k+'"><span class="kl">'+h(K[0])+" · "+h(K[1])+" · "+st.c+":"+n.v+"</span>"+(n.ov&&n.t?'<span class="lem">'+h(n.t)+"</span> — ":"")+(n.a?'<span class="lem">'+h(n.a)+"</span> — ":"")+body+flags(n)+"</div>"});
 var sh=el.closest(".sheet");card=document.createElement("div");card.className="card";card.setAttribute("role","dialog");card.setAttribute("aria-label","குறிப்பு");
 card.innerHTML='<button class="x" aria-label="மூடு">×</button>'+items.join("");sh.appendChild(card);
 var r=el.getBoundingClientRect(),s=sh.getBoundingClientRect(),w=card.offsetWidth;card.style.left=Math.max(8,Math.min(r.left-s.left,s.width-w-8))+"px";card.style.top=(r.bottom-s.top+8)+"px";
 card.querySelector(".x").onclick=closeCard}
function pick(v,scroll){st.v=v;[].forEach.call(document.querySelectorAll(".v.sel"),function(e){e.classList.remove("sel")});var f=null;
 [].forEach.call(document.querySelectorAll('#stage .v[data-v="'+v+'"]'),function(e){e.classList.add("sel");f=f||e});
 if(scroll&&f)f.scrollIntoView({block:"center"});try{history.replaceState(null,"","#"+st.b+"."+st.c+"."+v)}catch(e){}}
function show(){var q=parse();st.b=q.b;st.c=q.c;st.v=q.v;fill();document.title=book(st.b).name+(st.c?" "+st.c:" அறிமுகம்")+" · "+SB.meta.title;
 $("drawer").classList.add("hide");$("menu").classList.add("hide");
 load(st.b,st.c).then(function(d){render(d)},function(){cur=null;$("stage").innerHTML='<article class="sheet"><p>இந்தப் பக்கத்தைத் திறக்க முடியவில்லை.</p></article>'})}

/* ---------- search within the book */
function search(q){q=q.trim();if(q.length<2)return;var B=book(st.b),D=$("drawer");D.innerHTML='<button class="x" aria-label="மூடு">×</button><p class="mut">தேடுகிறது…</p>';D.classList.remove("hide");
 Promise.all(B.chapters.map(function(c){return load(st.b,c)})).then(function(all){var out=[],n=0,strip=function(s){return s.replace(/<[^>]+>/g,"")};
  function cut(t){var i=t.indexOf(q),a=Math.max(0,i-36);return (a?"…":"")+h(t.slice(a,i))+"<mark>"+h(q)+"</mark>"+h(t.slice(i+q.length,i+q.length+70))+"…"}
  all.forEach(function(d,ci){var c=B.chapters[ci],vt={};(d.pages||[]).forEach(function(p){p.blocks.forEach(function(b){(b.v||[]).forEach(function(x){vt[x[0]]=(vt[x[0]]||"")+x[2].map(function(s){return s[0]}).join("")+" "})})});
   Object.keys(vt).forEach(function(v){if(vt[v].indexOf(q)>=0&&n++<300)out.push('<a class="res" href="#'+st.b+"."+c+"."+v.split("-")[0]+'"><b>'+c+":"+v+"</b> "+cut(vt[v])+"</a>")});
   (d.notes||[]).forEach(function(x){if(!reach(x))return;var t=(x.t?x.t+" — ":"")+(x.a?x.a+" — ":"")+strip(x.h);if(t.indexOf(q)>=0&&n++<300)out.push('<a class="res" href="#'+st.b+"."+c+"."+x.v.split("-")[0]+'"><b>'+c+":"+x.v+'</b> <span class="mut">'+h((KL[x.k]||[x.k])[0])+"</span> "+cut(t)+"</a>")})});
  D.innerHTML='<button class="x" aria-label="மூடு">×</button><h4>“'+h(q)+"” · "+h(B.name)+" · "+n+(n>300?" (முதல் 300)":"")+"</h4>"+(out.join("")||'<p class="mut">எதுவும் கிடைக்கவில்லை.</p>')})}

SB.start=function(){$("draft").textContent=SB.meta.draft;$("foot").textContent=SB.meta.title+" · "+SB.meta.profile_title+" · "+SB.meta.built;applyView();menu();
 if(window.matchMedia)try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyView)}catch(e){}
 window.addEventListener("hashchange",function(){var q=parse();if(q.b==st.b&&q.c==st.c&&cur){$("drawer").classList.add("hide");if(q.v&&cur.pages){var k=vkey(q.v,cur);if(k){closeCard();pick(k,true)}}}else show()});
 $("book").onchange=function(){go(this.value,book(this.value).chapters[0])};$("chap").onchange=function(){go(st.b,this.value)};
 $("prev").onclick=function(){var B=book(st.b),i=B.chapters.indexOf(st.c);if(i>0)go(st.b,B.chapters[i-1])};
 $("next").onclick=function(){var B=book(st.b),i=B.chapters.indexOf(st.c);if(i<B.chapters.length-1)go(st.b,B.chapters[i+1])};
 $("q").onkeydown=function(e){if(e.key=="Enter")search(this.value)};
 $("vw").onclick=function(){var m=$("menu");m.classList.toggle("hide");this.setAttribute("aria-expanded",!m.classList.contains("hide"))};
 $("menu").onchange=function(e){var k=e.target.dataset.k;if(!k)return;view[k]=e.target.checked?1:0;save();applyView();if(k!="marks")redraw()};
 $("menu").onclick=function(e){e.stopPropagation();var b=e.target.closest("button");if(!b)return;
  if(b.dataset.sz){view.size=Math.max(-2,Math.min(4,view.size+(+b.dataset.sz)));save();applyView();return}
  var k=b.dataset.set,v=b.dataset.val;if(!k)return;view[k]=typeof DEF[k]=="number"?+v:v;save();applyView();menu();if(k=="charts"||k=="boxpos")redraw()};
 $("stage").onclick=function(e){if(e.target.closest(".card"))return;
  var a=e.target.closest(".a.on,.pt.on");if(a){openCard(a);var v=a.closest(".v");if(v)pick(v.dataset.v);return}
  if(e.target.closest("a"))return;
  var r=e.target.closest(".note .ref");if(r){closeCard();var k=vkey(r.dataset.v,cur)||r.dataset.v;pick(k,true);return}
  var n=e.target.closest(".vn,.cn");if(n){closeCard();pick(n.dataset.vn);var f=document.querySelector('#stage .note .ref[data-v="'+n.dataset.vn+'"]');if(f){var nt=f.closest(".note");nt.classList.add("hot");nt.scrollIntoView({block:"center"})}return}
  closeCard()};
 $("stage").onkeydown=function(e){if((e.key=="Enter"||e.key==" ")&&e.target.matches(".a.on,.pt.on")){e.preventDefault();openCard(e.target)}};
 $("drawer").onclick=function(e){if(e.target.closest(".x")||e.target.closest(".res"))this.classList.add("hide")};
 document.addEventListener("keydown",function(e){if(e.key=="Escape"){closeCard();$("menu").classList.add("hide");$("drawer").classList.add("hide")}});
 document.addEventListener("click",function(e){if(!e.target.closest("#menu,#vw"))$("menu").classList.add("hide")});
 show()};

/* print sample pages: the same page cards, everything of the profile on the page */
SB.print=function(b,chs){view={};for(var k in DEF)view[k]=DEF[k];view.tn=1;view.marks=0;view.theme="light";applyView();st.b=b;var B=book(b),o=[];
 $("draft").textContent=SB.meta.draft+" · "+SB.meta.profile_title+" · sample pages, not the final layout";
 chs.forEach(function(c){var d=SB.cache[b+"."+c];if(d){st.c=c;o.push(chapterHtml(d,c,B))}});$("stage").innerHTML=o.join("")};
})();
