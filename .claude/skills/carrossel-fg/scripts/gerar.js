// Uso: node gerar.js <pasta-da-peca> [outra-pasta ...]
// Lê index.html de cada pasta, confere margens e legibilidade, exporta PNG 2x e PDF vetorial.
const path=require('path'),fs=require('fs');
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch();let erros=0;
  await Promise.all(process.argv.slice(2).map(async dir=>{
    dir=path.resolve(dir);const nome=path.basename(dir),out=path.join(dir,'png');fs.mkdirSync(out,{recursive:true});
    const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
    await p.goto('file://'+dir+'/index.html');await p.evaluate(()=>document.fonts.ready);
    const avisos=await p.evaluate(()=>{const a=[];
      document.querySelectorAll('.slide').forEach((s,i)=>{const r=s.getBoundingClientRect(),mg=60;
        const w=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);let n;
        while(n=w.nextNode()){if(!n.textContent.trim()||n.parentElement.closest('[data-livre]'))continue;
          const g=document.createRange();g.selectNodeContents(n);const t=n.textContent.trim().slice(0,30);
          const f=parseFloat(getComputedStyle(n.parentElement).fontSize),d=f*.16;
          for(const q of g.getClientRects())if(q.left<r.left+mg-1||q.right>r.right-mg+1||q.top+d<r.top+30||q.bottom-d>r.bottom-30){a.push(`slide ${i+1}: "${t}" fora da margem`);break}
          if(f<32)a.push(`slide ${i+1}: "${t}" pequeno (${f}px)`)}
        const cx=[...s.querySelectorAll('h1,h2,p,.t,fg-logo')].filter(e=>!e.closest('[data-livre]')).map(e=>{const g=document.createRange();g.selectNodeContents(e);
          const q=g.getBoundingClientRect(),f=parseFloat(getComputedStyle(e).fontSize)*(e.tagName==='FG-LOGO'?0:.16);return{e,l:q.left,r:q.right,t:q.top+f,b:q.bottom-f}});
        cx.forEach((x,j)=>cx.slice(j+1).forEach(y=>{if(x.e.contains(y.e)||y.e.contains(x.e))return;
          if(x.l<y.r&&y.l<x.r&&x.t<y.b&&y.t<x.b)a.push(`slide ${i+1}: "${x.e.textContent.trim().slice(0,20)||'logo'}" encosta em "${y.e.textContent.trim().slice(0,20)||'logo'}"`)}));
      });return a});
    avisos.forEach(x=>console.log('AVISO',nome,x));erros+=avisos.length;
    const s=await p.$$('.slide');
    for(let i=0;i<s.length;i++)await s[i].screenshot({path:path.join(out,String(i+1).padStart(2,'0')+'.png')});
    const h=await s[0].evaluate(e=>e.offsetHeight);
    await p.pdf({path:path.join(dir,nome+'.pdf'),width:'1080px',height:h+'px',printBackground:true});
    console.log('ok',nome,s.length,'lâminas');
  }));
  await b.close();process.exitCode=erros?1:0;
})();
