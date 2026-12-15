{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)');
$('.brk a').onclick=e=>{e.preventDefault();$('#dove').scrollIntoView({behavior:calm.matches?'auto':'smooth'})};
const ico='<svg viewBox="0 0 16 18" aria-hidden="true"><path d="M5 4.800V1.500H14.500V13H11M1.500 5H11V16.500H1.500Z"/></svg>';
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}};
for(const b of document.querySelectorAll('.row')){const i=b.querySelector('i');const base=()=>i.innerHTML=ico+'Copia';base();let t;
 b.onclick=async()=>{const ok=await copy(b.dataset.c);if(!ok){const r=document.createRange();r.selectNodeContents(b.querySelector('b'));getSelection().removeAllRanges();getSelection().addRange(r)}
 i.textContent=ok?'Copiato!':'Selezionato, ora copialo';$('#say').textContent=i.textContent;clearTimeout(t);t=setTimeout(base,2200)}}
}
