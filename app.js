(() => {
const $=id=>document.getElementById(id), list=$("list"), q=$("q"), sort=$("sort"), only=$("dupesOnly");
let movies=[], counts=new Map(), loadFailed=false;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
 if(loadFailed){$("clear").hidden=!q.value;return}
 const term=q.value.trim().toLocaleLowerCase();
 let shown=movies.filter(m=>(!term||m.title.toLocaleLowerCase().includes(term))&&(!only.checked||(counts.get(m.title.toLocaleLowerCase())||0)>1));
 if(sort.value==="az")shown.sort((a,b)=>a.title.localeCompare(b.title,undefined,{sensitivity:"base"}));
 if(sort.value==="za")shown.sort((a,b)=>b.title.localeCompare(a.title,undefined,{sensitivity:"base"}));
 if(sort.value==="original")shown.sort((a,b)=>Number(a.id)-Number(b.id));
 $("count").textContent=`${shown.length} ${shown.length===1?"entry":"entries"}`;
 $("clear").hidden=!q.value;$("empty").hidden=shown.length>0;
 list.innerHTML=shown.map(m=>{const n=counts.get(m.title.toLocaleLowerCase())||0;const detail=[m.edition,m.location].filter(Boolean).join(" · ");return `<div class="item"><div><div class="title">${esc(m.title)}</div>${detail?`<div class="detail">${esc(detail)}</div>`:""}</div>${n>1?`<span class="tag">× ${n} copies</span>`:""}</div>`}).join("");
}
fetch(`movies.json?v=${Date.now()}`,{cache:"no-store"}).then(r=>{if(!r.ok)throw Error(`movies.json could not be loaded (HTTP ${r.status})`);return r.json()}).then(data=>{
 movies=data;movies.forEach(m=>{const k=m.title.toLocaleLowerCase();counts.set(k,(counts.get(k)||0)+1)});
 $("total").textContent=movies.length;$("unique").textContent=counts.size;$("dupes").textContent=[...counts.values()].filter(n=>n>1).length;render();
}).catch(err=>{loadFailed=true;$("count").textContent="Unavailable";$("empty").hidden=true;list.textContent="Could not load the movie inventory. Check your connection and reload the page.";console.error(err)});
q.addEventListener("input",render);$("clear").addEventListener("click",()=>{q.value="";render();q.focus()});sort.addEventListener("change",render);only.addEventListener("change",render);
})();