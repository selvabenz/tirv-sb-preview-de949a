(function(){
var SB=window.SB={cache:{},wait:{}},$=function(i){return document.getElementById(i)};
var KIND={"sidebar":["கட்டுரை","ESV"],"study-note":["விளக்கக் குறிப்பு","ESV"],"NET-sn":["ஆய்வுக் குறிப்பு","NET sn"],
 "NET-tn":["மொழிபெயர்ப்புக் குறிப்பு","NET tn"],"NET-tc":["மூலபாடக் குறிப்பு","NET tc"],"NET-map":["வரைபடக் குறிப்பு","NET"],
 "xref":["ஒத்த வசனங்கள்","ESV"],"esv-footnote":["ESV அடிக்குறிப்பு","ESV"],"irv-f":["IRV அடிக்குறிப்பு","IRV"],
 "irv-x":["IRV ஒத்த வசனங்கள்","IRV"]};
var off={},st={b:null,c:null,v:null};
try{off=JSON.parse(localStorage.getItem("sb-off")||"{}")}catch(e){}
SB.index=function(d){SB.meta=d};
SB.chapter=function(b,c,d){var k=b+"."+c;SB.cache[k]=d;(SB.wait[k]||[]).forEach(function(f){f(d)});delete SB.wait[k]};
function load(b,c){return new Promise(function(res,rej){var k=b+"."+c;if(SB.cache[k])return res(SB.cache[k]);
 if(SB.wait[k])return SB.wait[k].push(res);SB.wait[k]=[res];var s=document.createElement("script");s.src="data/"+b+"/"+c+".js";
 s.onerror=function(){delete SB.wait[k];rej(new Error(k))};document.head.appendChild(s)})}
function book(b){return SB.meta.books.filter(function(x){return x.code==b})[0]}
function h(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function parse(){var m=(location.hash||"").slice(1).split(".");var b=book(m[0])?m[0]:SB.meta.books[0].code,B=book(b);
 var c=m[1]===undefined||m[1]===""?B.chapters[0]:+m[1];if(B.chapters.indexOf(c)<0)c=B.chapters[0];return {b:b,c:c,v:m[2]||null}}
function go(b,c,v){location.hash="#"+b+"."+c+(v?"."+v:"")}
function fill(){var bs=$("book"),cs=$("chap");bs.innerHTML=SB.meta.books.map(function(x){return '<option value="'+x.code+'">'+h(x.name)+"</option>"}).join("");
 bs.value=st.b;cs.innerHTML=book(st.b).chapters.map(function(c){return '<option value="'+c+'">'+(c?c:"அறிமுகம்")+"</option>"}).join("");cs.value=st.c}
function vkey(v,d){if(!v)return null;var hit=null;d.notes;d.blocks.forEach(function(b){(b.v||[]).forEach(function(p){var r=p[0].split("-");
 if(p[0]==v||(r.length==2&&+r[0]<=+v&&+v<=+r[1]))hit=p[0]})});return hit}
function render(d){var B=book(st.b),o=['<h2>'+h(B.name)+(st.c?" "+st.c:" · அறிமுகம்")+"</h2>"];
 if(d.intro){o.push(d.intro)}
 (d.blocks||[]).forEach(function(b){if(b.x!==undefined){o.push((b.t=="r"||b.t=="mr"||b.t=="d"||b.t=="sp"?'<p class="r">':"<h3>")+h(b.x)+(b.t=="r"||b.t=="mr"||b.t=="d"||b.t=="sp"?"</p>":"</h3>"));return}
  o.push('<p class="'+b.t+'">');b.v.forEach(function(p){o.push('<span class="v" data-v="'+p[0]+'">');
   if(p[1])o.push('<sup class="vn">'+p[0]+"</sup>");
   p[2].forEach(function(s){if(!s[1].length)o.push(h(s[0]));else if(s[0]==="")o.push('<sup class="pt" data-n="'+s[1].join(",")+'">*</sup>');
    else o.push('<span class="a" data-n="'+s[1].join(",")+'">'+h(s[0])+"</span>")});o.push(" </span>")});o.push("</p>")});
 var i=B.chapters.indexOf(st.c),pv=B.chapters[i-1],nx=B.chapters[i+1];
 o.push('<div id="nav2">'+(pv!==undefined?'<a href="#'+st.b+"."+pv+'">← '+(pv||"அறிமுகம்")+"</a>":"<span></span>")+(nx!==undefined?'<a href="#'+st.b+"."+nx+'">'+nx+" →</a>":"")+"</div>");
 $("text").innerHTML=o.join("");
 var p=[],cur=null;(d.notes||[]).forEach(function(n,i){if(n.v!==cur){if(cur!==null)p.push("</section>");cur=n.v;
   p.push('<section data-v="'+n.v+'"><h4>'+(n.v=="0"?"அதிகாரம் "+st.c:st.c+":"+n.v)+"</h4>")}
  var K=KIND[n.k]||[n.k,""];p.push('<div class="n n-'+n.k+'" data-i="'+i+'" data-k="'+n.k+'"><span class="tag">'+h(K[0])+" · "+h(K[1])+"</span>"+
   (n.r&&n.r!=st.c+":"+n.v?'<span class="mut">'+h(n.r)+" </span>":"")+(n.a?'<span class="anc">'+h(n.a)+"</span> — ":"")+n.h+
   (n.x?'<span class="hid">மறைக்கப்படும் (hidden): '+h(n.x)+"</span>":"")+(n.s?'<span class="mut"> ['+h(n.s)+"]</span>":"")+"</div>")});
 if(cur!==null)p.push("</section>");
 $("panel").innerHTML=p.join("")||'<p class="mut">இந்த அதிகாரத்திற்குக் குறிப்புகள் இல்லை.</p>';
 kinds(d);apply(d);if(st.v){var k=vkey(st.v,d);if(k)pick(k,null,true)}else{window.scrollTo(0,0);$("panel").scrollTop=0}}
function kinds(d){var c={};(d.notes||[]).forEach(function(n){c[n.k]=(c[n.k]||0)+1});
 $("kinds").innerHTML=SB.meta.kinds.map(function(k){var K=KIND[k]||[k,""];return '<label><input type="checkbox" data-k="'+k+'"'+(off[k]?"":" checked")+"> "+
  h(K[0])+' <span class="cnt">'+h(K[1])+" "+(c[k]||0)+"</span></label>"}).join("")}
function apply(d){var ns=d.notes||[];
 [].forEach.call(document.querySelectorAll("#panel .n"),function(e){e.style.display=off[e.dataset.k]?"none":""});
 [].forEach.call(document.querySelectorAll("#panel section"),function(s){var any=[].some.call(s.querySelectorAll(".n"),function(e){return !off[e.dataset.k]});s.style.display=any?"":"none"});
 [].forEach.call(document.querySelectorAll("#text .a,#text .pt"),function(e){var on=e.dataset.n.split(",").some(function(i){return !off[ns[+i].k]});e.classList.toggle("on",on)})}
function pick(v,ids,scrollText){st.v=v;
 [].forEach.call(document.querySelectorAll(".sel,.hot"),function(e){e.classList.remove("sel");e.classList.remove("hot")});
 var first=null;[].forEach.call(document.querySelectorAll('#text .v[data-v="'+v+'"]'),function(e){e.classList.add("sel");first=first||e});
 var s=document.querySelector('#panel section[data-v="'+v+'"]'),target=s;
 if(s)s.classList.add("sel");
 if(ids){ids.forEach(function(i){var n=document.querySelector('#panel .n[data-i="'+i+'"]');if(n&&n.style.display!="none"){n.classList.add("hot");if(target===s)target=n}});
  [].forEach.call(document.querySelectorAll("#text .a"),function(e){if(e.dataset.n.split(",").some(function(i){return ids.indexOf(i)>=0}))e.classList.add("hot")})}
 if(target&&target.style.display!="none"){var P=$("panel");P.scrollTop+=target.getBoundingClientRect().top-P.getBoundingClientRect().top-8}
 if(scrollText&&first)first.scrollIntoView({block:"center"});
 history.replaceState(null,"","#"+st.b+"."+st.c+"."+v)}
function show(){var q=parse();st.b=q.b;st.c=q.c;st.v=q.v;fill();document.title=book(st.b).name+(st.c?" "+st.c:"")+" · "+SB.meta.title;
 load(st.b,st.c).then(render,function(){$("text").innerHTML="<p>இந்தப் பக்கத்தைத் திறக்க முடியவில்லை.</p>"})}
function search(q){q=q.trim();if(q.length<2)return;var B=book(st.b);$("panel").innerHTML='<p class="mut">தேடுகிறது…</p>';
 Promise.all(B.chapters.map(function(c){return load(st.b,c)})).then(function(all){var out=[],n=0,strip=function(s){return s.replace(/<[^>]+>/g,"")};
  function cut(t){var i=t.indexOf(q),a=Math.max(0,i-40);return (a?"…":"")+h(t.slice(a,i))+"<mark>"+h(q)+"</mark>"+h(t.slice(i+q.length,i+q.length+80))+"…"}
  all.forEach(function(d,ci){var c=B.chapters[ci],vt={};(d.blocks||[]).forEach(function(b){(b.v||[]).forEach(function(p){vt[p[0]]=(vt[p[0]]||"")+p[2].map(function(s){return s[0]}).join("")+" "})});
   Object.keys(vt).forEach(function(v){if(vt[v].indexOf(q)>=0&&n++<300)out.push('<a class="res" href="#'+st.b+"."+c+"."+v+'"><b>'+c+":"+v+"</b> "+cut(vt[v])+"</a>")});
   (d.notes||[]).forEach(function(x){if(off[x.k])return;var t=(x.a?x.a+" — ":"")+strip(x.h);if(t.indexOf(q)>=0&&n++<300)out.push('<a class="res" href="#'+st.b+"."+c+"."+x.v+'"><b>'+c+":"+x.v+"</b> <span class=\"mut\">"+h((KIND[x.k]||[x.k])[0])+"</span> "+cut(t)+"</a>")})});
  $("panel").innerHTML="<h4>"+h(q)+": "+n+(n>300?" (முதல் 300)":"")+"</h4>"+(out.join("")||'<p class="mut">எதுவும் கிடைக்கவில்லை.</p>')})}
SB.start=function(){$("draft").textContent=SB.meta.draft;$("foot").textContent=SB.meta.title+" · "+SB.meta.profile_title+" · "+SB.meta.built;
 window.addEventListener("hashchange",function(){var q=parse();if(q.b==st.b&&q.c==st.c&&SB.cache[q.b+"."+q.c]&&document.querySelector("#text .v,#text h2")){if(q.v){var k=vkey(q.v,SB.cache[q.b+"."+q.c]);if(k)pick(k,null,true)}}else show()});
 $("book").onchange=function(){go(this.value,book(this.value).chapters[0])};$("chap").onchange=function(){go(st.b,this.value)};
 $("prev").onclick=function(){var B=book(st.b),i=B.chapters.indexOf(st.c);if(i>0)go(st.b,B.chapters[i-1])};
 $("next").onclick=function(){var B=book(st.b),i=B.chapters.indexOf(st.c);if(i<B.chapters.length-1)go(st.b,B.chapters[i+1])};
 $("q").onkeydown=function(e){if(e.key=="Enter")search(this.value)};
 $("kinds").onchange=function(e){var k=e.target.dataset.k;if(!k)return;if(e.target.checked)delete off[k];else off[k]=1;
  try{localStorage.setItem("sb-off",JSON.stringify(off))}catch(x){}apply(SB.cache[st.b+"."+st.c])};
 $("text").onclick=function(e){var a=e.target.closest(".a.on,.pt.on"),v=e.target.closest(".v");if(!v)return;pick(v.dataset.v,a?a.dataset.n.split(","):null,false)};
 $("panel").onclick=function(e){var l=e.target.closest("a.res");if(l)return;var s=e.target.closest("section");var hd=e.target.closest("section>h4");if(hd&&s)pick(s.dataset.v,null,true)};
 show()};
})();
