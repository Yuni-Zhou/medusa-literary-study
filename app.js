(function(){
  "use strict";
  const data=window.MEDUSA_CONTENT;
  if(!data) return;
  const $=(s,root=document)=>root.querySelector(s);
  const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const esc=(s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const e=esc;
  const key="medusa-ivy-study-v1";
  const order=["author","studio","poem","before","lenses"];
  const poemLink=data.sources[3].url;
  const parsePoem=()=>{
    const raw=typeof window.MEDUSA_POEM==="string"?window.MEDUSA_POEM.replace(/\r\n?/g,"\n").trim():"";
    if(!raw)return {lines:[],stanzas:[],valid:false,empty:true};
    const stanzas=raw.split(/\n\s*\n/).map(s=>s.split("\n").filter(l=>l.trim()));
    const lines=stanzas.flat();
    return {lines,stanzas,valid:lines.length===42,empty:false};
  };
  const text=parsePoem();
  let persisted={};
  let storageAvailable=true;
  try{persisted=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch(err){storageAvailable=false;}
  const read=new Set(Array.isArray(persisted.read)?persisted.read.filter(n=>Number.isInteger(n)&&n>=0&&n<data.sections.length):[]);
  let current=Number.isInteger(persisted.current)&&persisted.current>=0&&persisted.current<data.sections.length?persisted.current:0;
  let hideRead=false;
  let activeNote=-1;
  let vote=typeof persisted.vote==="string"?persisted.vote:"";
  let activeTab="studio";

  function persist(){
    try{localStorage.setItem(key,JSON.stringify({read:[...read],current,vote}));}catch(err){storageAvailable=false}
  }
  const heading=(label,title,desc,extra="")=>`<div class="section-heading"><div><div class="eyebrow">${e(label)}</div><h2>${e(title)}</h2><p>${e(desc)}</p></div>${extra}</div>`;
  const paragraphs=arr=>arr.map(p=>`<p>${e(p)}</p>`).join("");
  const lineRange=r=>r[0]===r[1]?`Line ${r[0]}`:`Lines ${r[0]}–${r[1]}`;
  const refHtml=p=>e(p).replace(/\[([0-9, ]+)\]/g,(_,num)=>"<span class=\"ref-links\">["+num.split(",").map(v=>{const n=Number(v.trim());return data.sources[n-1]?`<a href="${e(data.sources[n-1].url)}" target="_blank" rel="noopener noreferrer">${n}</a>`:e(v)}).join(", ")+"]</span>");
  const refParas=arr=>arr.map(p=>"<p>"+refHtml(p)+"</p>").join("");
  function meta(){
    document.title=data.title+" — "+data.subtitle;
    $("#header-course").textContent=data.course;
    $("#footer-course").textContent=data.course;
    $("#footer-name").textContent=data.student;
    $("#hero-tagline").textContent=data.tagline;
    $("#hero-intro").textContent=data.introduction;
    window.drawMedusaArt($("#hero-art"),"medusa");
  }

  function headerProgress(){
    $("#header-count").textContent=read.size+"/"+data.sections.length+" read";
    $("#header-dots").innerHTML=data.sections.map((_,i)=>`<span class="${read.has(i)?"done":""}"></span>`).join("");
  }
  function renderAuthor(){
    $("#panel-author").innerHTML=heading("About the Author","The poet behind the voice","Carol Ann Duffy’s life, literary context, and the origins of Medusa.")+
    `<div class="bio-grid"><article class="card pad prose">
      <div class="eyebrow">Biography</div><h3>Carol Ann Duffy</h3>${refParas(data.authorBio)}
      <div class="block-gap"><div class="eyebrow">The World’s Wife · 1999</div><h3>From myth to monologue</h3>${refParas(data.origins)}</div>
    </article><aside class="card pad"><h3>Major works</h3><div class="works-list">${data.works.map(w=>`<div class="work-row"><div class="work-year">${e(w.year)}</div><div><b>${e(w.name)}</b><p>${e(w.description)}</p></div></div>`).join("")}</div></aside></div>
    <section class="card pad block-gap prose"><h3>What the sources disagree on</h3>${refParas(data.discrepancies)}</section>
    <section class="card pad block-gap" id="sources"><h3>Sources & further reading</h3><ol class="source-list">${data.sources.map((s,i)=>`<li><span class="source-num">${i+1}.</span><div><a href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${e(s.name)} ↗</a><p>${e(s.why)}</p></div></li>`).join("")}</ol></section>`;
  }
  function renderBefore(){
    $("#panel-before").innerHTML=heading("Before Reading","Meet the voice inside the myth","Start with the speaker, figures, and formal choices that shape the reading.")+
    `<div class="figure-grid">${data.figures.map((f,i)=>`<article class="card figure-card">
    <div class="figure-art"><canvas data-art="${e(f.art)}" role="img" aria-label="Original illustration of ${e(f.name)}"></canvas></div>
    <div class="figure-body"><div class="fig-role">${e(f.role)}</div><h3>${e(f.name)}</h3><p>${e(f.description)}</p></div></article>`).join("")}</div>
    <div class="two-col block-gap"><article class="card pad"><h3>Form & technique</h3><div class="detail-list">${data.form.map(f=>`<div><h4>${e(f.name)}</h4><p>${e(f.description)}</p></div>`).join("")}</div></article>
    <article class="card pad"><h3>What to watch for</h3><ul class="watchlist">${data.watch.map(w=>`<li>${e(w)}</li>`).join("")}</ul></article></div>
    <article class="thesis-card"><div class="eyebrow">Central argument</div><h3>Understanding the monster does not excuse the harm.</h3><p>${e(data.thesis)}</p></article>`;
    $$("canvas[data-art]",$("#panel-before")).forEach(canvas=>window.drawMedusaArt(canvas,canvas.dataset.art));
  }
  function notice(studio){
    if(text.valid)return "";
    if(text.empty)return `<div class="blank-notice" role="note">The copyrighted poem is not bundled. Read the <a href="${e(poemLink)}" target="_blank" rel="noopener noreferrer">original at Scottish Poetry Library ↗</a>${studio?" alongside these line-numbered study notes. Select a note to highlight its matching line range.":". Authorized text can be added in poem.js; the line numbers below are placeholders."}</div>`;
    return `<div class="blank-notice" role="note">The supplied file contains ${text.lines.length} verse lines rather than 42. ${studio?"Study ranges are shown as placeholders to avoid misaligned notes.":"The supplied text appears below with sequential numbering."} Check the assigned edition and poem.js against the <a href="${e(poemLink)}" target="_blank" rel="noopener noreferrer">reference text ↗</a>.</div>`;
  }
  function verseLine(n,useText){
    const supplied=useText&&n<=text.lines.length;
    return `<div class="verse-line${supplied?"":" placeholder"}" data-line="${n}"><span class="ln" aria-hidden="true">${n}</span><span class="verse-text">${supplied?e(text.lines[n-1]):"—"}</span></div>`;
  }
  function rangeMarkup(range,useText){let out="";for(let n=range[0];n<=range[1];n++)out+=verseLine(n,useText);return out}
  function renderPoem(){
    let chunks;
    if(text.empty||text.valid)chunks=data.sections.map(s=>s.range);
    else {let i=0;chunks=text.stanzas.map(st=>{let start=i+1;i+=st.length;return [start,i]})}
    $("#panel-poem").innerHTML=heading("Full Poem","Medusa","Read the complete poem without commentary. Verse lines are numbered continuously; stanza breaks are preserved.")+
    `<div class="poem-sheet"><h3>${e(data.title)}</h3><p class="poem-byline">by ${e(data.author)}</p>${notice(false)}
    <div class="poem-full" aria-label="${text.empty?"Line placeholders for the poem":"Full poem text"}">${chunks.map(r=>`<div class="poem-stanza">${rangeMarkup(r,!text.empty)}</div>`).join("")}</div></div>`;
  }
  function renderLenses(){
    $("#panel-lenses").innerHTML=heading("Critical Lenses","A different way to see","Six interpretive approaches, each grounded in the poem’s language or context. Use the questions to compare readings.")+
    `<div class="lens-grid">${data.lenses.map(l=>`<article class="card lens-card"><h3>${e(l.name)}</h3><div class="lens-focus">${e(l.focus)}</div><p>${e(l.description)}</p><span class="evidence">Evidence: ${e(l.evidence)}</span><div class="lens-question"><small>Discussion question</small>${e(l.question)}</div></article>`).join("")}</div>
    <section class="block-gap"><h3>Why it matters today</h3><div class="modern-grid">${data.modern.map(m=>`<article class="modern-card"><h4>${e(m.name)}</h4><p>${e(m.text)}</p></article>`).join("")}</div></section>
    <article class="thesis-card"><div class="eyebrow">Conclusion</div><h3>Look beyond the label.</h3><p>${e(data.conclusion)}</p></article>
    <section class="card pad vote-area"><h3 style="margin:0">After reading, how do you see Medusa?</h3><p style="margin:0;color:var(--muted)">Choose your own interpretation. Your answer stays on this device.</p><div class="vote-buttons">${["Victim","Monster","Both"].map(v=>`<button class="control" data-vote="${v}" aria-pressed="${vote===v}">${v}</button>`).join("")}</div><p class="vote-status" role="status">${vote?"Your view: "+e(vote)+".":"No answer selected."}</p></section>`;
  }
  function renderStudio(){
    const s=data.sections[current],total=data.sections.length;
    const progress=`<div class="studio-progress"><div class="progress-copy"><span>Reading progress</span><b>${read.size} of ${total}</b></div><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${read.size}" aria-label="Reading progress"><div class="progress-fill" style="width:${read.size/total*100}%"></div></div></div>`;
    const filtered=data.sections.map((sec,i)=>({sec,i})).filter(({i})=>!hideRead||!read.has(i)||i===current);
    const labels=["medusa","medusa","lover","world","world","mirror","lover","mirror"];
    $("#panel-studio").innerHTML=heading("Reading Studio","A closer look at Medusa","Choose a stanza, explore the language, and consider a question before moving on.",progress)+
    `<div class="studio-layout"><aside class="card studio-sidebar" aria-label="Stanza library">
      <div class="sidebar-top"><h3>Stanza library</h3><span class="reader-counter">${total} stanzas</span></div>
      <label class="filter-label"><input id="hide-read" type="checkbox" ${hideRead?"checked":""}> Hide read stanzas</label>
      <div class="stanza-list">${filtered.map(({sec,i})=>`<button class="stanza-btn" data-stanza="${i}" aria-current="${i===current}" aria-label="Stanza ${i+1}: ${e(sec.title)}${read.has(i)?", read":""}">
        <span class="idx">${String(i+1).padStart(2,"0")}</span><span><small>${lineRange(sec.range)}</small><b>${e(sec.title)}</b></span><span class="stanza-check" aria-hidden="true">${read.has(i)?"✓":""}</span></button>`).join("")||"<p class='empty-stanzas'>All stanzas have been read.</p>"}</div>
      <div class="studio-tools"><button class="control" id="next-unread" ${read.size===total?"disabled":""}>Next unread ↗</button><button class="control" id="reset-progress" ${read.size===0?"disabled":""}>Reset</button></div>
    </aside><article class="card reading-card" aria-labelledby="current-stanza">
      <div class="reader-top"><button class="control" id="prev" ${current===0?"disabled":""}>← Previous</button><span class="reader-counter">Stanza ${current+1} / ${total}</span><button class="control" id="next" ${current===total-1?"disabled":""}>Next →</button></div>
      <div class="stanza-title-block"><div><div class="line-range">${lineRange(s.range)}</div><h3 id="current-stanza" tabindex="-1">${e(s.title)}</h3><p>${e(s.intro)}</p></div><div class="stanza-art"><canvas id="stanza-art" aria-hidden="true"></canvas></div></div>
      <div class="study-columns">
        <div><div class="eyebrow" style="margin-bottom:8px">Poem passage</div>${notice(true)}<div class="verse-area" aria-label="Stanza ${current+1} verse lines">${rangeMarkup(s.range,text.valid)}</div></div>
        <div class="annotation"><h4>Words & phrases</h4><div class="annotation-list">${s.notes.map((n,i)=>`<button class="note-btn" type="button" data-note="${i}" aria-pressed="${activeNote===i}"><span class="note-title">${e(n.label)}<small>${lineRange(n.range)}</small></span><span class="note-description">${e(n.explanation)}</span></button>`).join("")}</div><p class="highlight-status" id="highlight-status" role="status"></p><button type="button" class="clear-note" id="clear-note" hidden>Clear highlight</button></div>
      </div>
      <div class="discussion"><h4>Discussion question</h4><p>${e(s.question)}</p></div>
      <div class="reader-bottom"><button class="control ${read.has(current)?"active":"primary"}" id="mark-read" aria-pressed="${read.has(current)}">${read.has(current)?"✓ Marked as read · undo":"Mark as read ✓"}</button><p id="storage-note">${storageAvailable?"Progress is saved on this device.":"Progress will last for this session."}</p></div>
    </article></div>`;
    window.drawMedusaArt($("#stanza-art"),labels[current]);
    updateHighlight();
  }
  function updateHighlight(){
    const panel=$("#panel-studio");
    const n=data.sections[current].notes[activeNote];
    $$(".verse-line",panel).forEach(line=>line.classList.toggle("highlight",!!n&&Number(line.dataset.line)>=n.range[0]&&Number(line.dataset.line)<=n.range[1]));
    $$("[data-note]",panel).forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.note)===activeNote)));
    const status=$("#highlight-status"); if(status)status.textContent=n?`${lineRange(n.range)} highlighted`:"Select an annotation to highlight its lines.";
    const clear=$("#clear-note");if(clear)clear.hidden=!n;
  }
  function refocus(selector){
    const el=$(selector);if(el&&!el.disabled){el.focus({preventScroll:true});return true}return false
  }
  function goStanza(i,scroll=false){
    if(i<0||i>=data.sections.length)return;
    current=i;activeNote=-1;persist();renderStudio();headerProgress();refocus("#current-stanza");
    if(scroll&&window.matchMedia("(max-width:700px)").matches){const el=$("#current-stanza");el.scrollIntoView({behavior:"smooth",block:"center"})}
  }
  function showTab(id,scroll=false){
    if(!order.includes(id))id="studio";
    activeTab=id;
    order.forEach(t=>{
      const active=t===id;
      $("#tab-"+t).setAttribute("aria-selected",String(active));
      $("#tab-"+t).tabIndex=active?0:-1;
      $("#panel-"+t).hidden=!active;
    });
    const tab=$("#tab-"+id);
    tab.scrollIntoView({block:"nearest",inline:"nearest",behavior:"auto"});
    if(scroll){const main=$("#main");const offset=$(".tab-shell").offsetHeight;window.scrollTo({top:main.getBoundingClientRect().top+window.scrollY-offset,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
  }
  function navigate(id,scroll=true){
    if(!order.includes(id))return;
    if(location.hash!=="#"+id) history.pushState(null,"","#"+id);
    showTab(id,scroll);
  }
  $$(".tabs button").forEach(btn=>{
    btn.addEventListener("click",()=>navigate(btn.dataset.tab));
    btn.addEventListener("keydown",evt=>{
      let i=order.indexOf(btn.dataset.tab);
      if(evt.key==="ArrowRight")i=(i+1)%order.length;
      else if(evt.key==="ArrowLeft")i=(i-1+order.length)%order.length;
      else if(evt.key==="Home")i=0;
      else if(evt.key==="End")i=order.length-1;
      else return;
      evt.preventDefault();navigate(order[i],false);$("#tab-"+order[i]).focus();
    });
  });
  document.addEventListener("click",evt=>{
    const anchor=evt.target.closest("a[href^='#']");
    if(anchor&&order.includes(anchor.hash.slice(1))){evt.preventDefault();navigate(anchor.hash.slice(1));return}
    const t=evt.target.closest("button");if(!t)return;
    if(t.dataset.stanza!==undefined){goStanza(Number(t.dataset.stanza),true);return}
    if(t.dataset.note!==undefined){
      const i=Number(t.dataset.note);activeNote=activeNote===i?-1:i;updateHighlight();
      if(activeNote!==-1&&window.matchMedia("(max-width:700px)").matches){
        const row=$(".verse-line.highlight",$("#panel-studio"));if(row)row.scrollIntoView({behavior:"smooth",block:"center"});
      }
      return;
    }
    if(t.id==="clear-note"){activeNote=-1;updateHighlight();refocus("[data-note='0']");return}
    if(t.id==="prev"){goStanza(current-1);return}
    if(t.id==="next"){goStanza(current+1);return}
    if(t.id==="mark-read"){
      if(read.has(current))read.delete(current);else read.add(current);
      persist();headerProgress();renderStudio();refocus("#mark-read");return
    }
    if(t.id==="next-unread"){
      for(let i=1;i<=data.sections.length;i++){const next=(current+i)%data.sections.length;if(!read.has(next)){goStanza(next,true);break}}return
    }
    if(t.id==="reset-progress"){if(!confirm("Clear your reading progress on this device?"))return;read.clear();persist();headerProgress();renderStudio();refocus("[data-stanza='"+current+"']");return}
    if(t.dataset.vote){
      vote=t.dataset.vote;persist();$$("[data-vote]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.vote===vote)));$(".vote-status").textContent="Your view: "+vote+".";
    }
  });
  document.addEventListener("change",evt=>{if(evt.target.id==="hide-read"){hideRead=evt.target.checked;renderStudio();refocus("#hide-read")}});
  window.addEventListener("popstate",()=>showTab(location.hash.slice(1),false));
  window.addEventListener("hashchange",()=>{if(order.includes(location.hash.slice(1)))showTab(location.hash.slice(1),false)});
  meta();renderAuthor();renderBefore();renderStudio();renderPoem();renderLenses();headerProgress();
  // The professor's example opens on the studio. Preserve direct tab links.
  const initial=order.includes(location.hash.slice(1))?location.hash.slice(1):"studio";
  showTab(initial,false);
  // scrollIntoView is useful for horizontally overflowing tabs but may
  // shift the page on a first load; preserve the title for initial visits.
  if(!location.hash)window.scrollTo({top:0,behavior:"instant"});
})();
