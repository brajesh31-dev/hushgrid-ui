(() => {
  'use strict';
  const root=document.querySelector('#data-mask');if(!root)return;
  const $=id=>root.querySelector('#'+id);
  const sample='Sample dispatch\nContact: operator@example.test\nReference: ID-7XC21\nAccess note: Night shift only.';
  const source=$('source'),phrase=$('phrase'),preview=$('preview');
  const checks=[...root.querySelectorAll('fieldset input')];
  let exported='';
  const rules={
    email:/[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+/gi,
    id:/\bID-[A-Z0-9]{3,}\b/gi
  };
  const escapeRegex=s=>s.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
  function update(){
    const matches=[];
    for(const check of checks){
      if(!check.checked)continue;
      const key=check.value;
      const pattern=key==='custom'?(phrase.value?new RegExp(escapeRegex(phrase.value),'g'):null):rules[key];
      if(!pattern)continue;
      for(const m of source.value.matchAll(pattern))matches.push({start:m.index,end:m.index+m[0].length});
    }
    matches.sort((a,b)=>a.start-b.start||b.end-a.end);
    const ranges=[];
    for(const match of matches){
      const last=ranges.at(-1);
      if(last&&match.start<last.end)last.end=Math.max(last.end,match.end);else ranges.push({...match});
    }
    let cursor=0;const fragment=document.createDocumentFragment(),parts=[];
    for(const range of ranges){
      const text=source.value.slice(cursor,range.start);fragment.append(document.createTextNode(text));parts.push(text);
      const mask=document.createElement('span');mask.className='mask';mask.textContent='[REDACTED]';
      fragment.append(mask);parts.push('[REDACTED]');cursor=range.end;
    }
    const rest=source.value.slice(cursor);parts.push(rest);fragment.append(document.createTextNode(rest));
    preview.replaceChildren(fragment);exported=parts.join('');
    $('masked').textContent=ranges.length+' '+(ranges.length===1?'MATCH':'MATCHES');
    $('status').textContent=ranges.length+' redaction '+(ranges.length===1?'region':'regions')+'. Review before export.';
    root.dataset.masked=String(ranges.length>0);
    $('story-line').textContent=ranges.length===0?'“No ink strips yet.”':ranges.length===1?'“One region covered.”':'“'+ranges.length+' regions covered.”';
    root.dispatchEvent(new CustomEvent('hushgrid-mask-change',{bubbles:true,detail:{redacted:exported,count:ranges.length}}));
  }
  $('download').addEventListener('click',()=>{
    const url=URL.createObjectURL(new Blob([exported],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='redacted-dispatch.txt';root.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    $('status').textContent='Redacted text download requested.';
  });
  $('reset').addEventListener('click',()=>{
    source.value=sample;phrase.value='';checks.forEach(c=>c.checked=c.value!=='custom');update();
  });
  for(const input of [source,phrase,...checks])input.addEventListener('input',update);
  source.value=sample;update();
})();
