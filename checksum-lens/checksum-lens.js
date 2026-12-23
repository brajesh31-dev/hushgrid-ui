(() => {
  'use strict';
  const root=document.querySelector('#checksum-lens');if(!root)return;
  const $=id=>root.querySelector('#'+id);
  const reference='2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824';
  const maxBytes=8*1024*1024;
  let revision=0,digest='',length=0,running=false;
  const mode=()=>root.querySelector('input[name=mode]:checked').value;
  function status(text,state){$('match').textContent=text;root.dataset.state=state;
    const stamps={match:'MATCH',mismatch:'DIFFER',working:'CHECK',error:'REVIEW',ready:'READY',idle:'WAIT'};
    const lines={match:'“These seals agree.”',mismatch:'“Something does not match.”',working:'“Checking the seal…”',error:'“Give me a valid reference.”',ready:'“One seal is ready.”',idle:'“Let me check the seal.”'};
    $('seal-stamp').textContent=stamps[state]||'WAIT';$('story-line').textContent=lines[state]||lines.idle;
  }
  function compare(){
    const expected=$('expected').value.trim().toLowerCase();
    $('reference').value=expected||'No reference';
    if(!digest)return;
    if(!expected)status('Digest calculated. Enter a reference to compare.','ready');
    else if(!/^[a-f0-9]{64}$/.test(expected))status('Expected digest must contain 64 hexadecimal characters.','error');
    else if(expected===digest)status('Match — both digests are identical.','match');
    else status('Mismatch — digests differ.','mismatch');
    root.dispatchEvent(new CustomEvent('hushgrid-checksum-change',{bubbles:true,detail:{digest,bytes:length,comparison:expected&&/^[a-f0-9]{64}$/.test(expected)?expected===digest:null}}));
  }
  function invalidate(){
    $('reference').value=$('expected').value.trim().toLowerCase()||'No reference';
    revision++;digest='';length=0;running=false;$('digest').value='';$('bytes').textContent='0 BYTES';$('copy').disabled=true;$('calculate').disabled=false;
    status('Input changed. Calculate again.','idle');
  }
  function changeMode(){const file=mode()==='file';$('file-box').hidden=!file;$('text-box').hidden=file;invalidate();}
  async function calculate(){
    if(running)return;
    const ticket=++revision;digest='';length=0;$('digest').value='';$('bytes').textContent='0 BYTES';$('copy').disabled=true;$('calculate').disabled=true;running=true;status('Calculating SHA-256…','working');
    try{
      if(!globalThis.crypto?.subtle)throw new Error('SHA-256 requires HTTPS or localhost.');
      let bytes;
      if(mode()==='file'){
        const file=$('file').files[0];if(!file)throw new Error('Choose a local file first.');
        if(file.size>maxBytes)throw new Error('File exceeds the 8 MiB limit.');
        bytes=await file.arrayBuffer();
      }else{
        bytes=new TextEncoder().encode($('text').value);
        if(bytes.byteLength>maxBytes)throw new Error('Text exceeds the 8 MiB limit.');
      }
      const hash=await crypto.subtle.digest('SHA-256',bytes);
      if(ticket!==revision)return;
      length=bytes.byteLength;digest=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
      $('digest').value=digest;$('bytes').textContent=length+' '+(length===1?'BYTE':'BYTES');$('copy').disabled=false;compare();
    }catch(e){if(ticket===revision)status(e.message,'error')}
    finally{if(ticket===revision){running=false;$('calculate').disabled=false}}
  }
  for(const radio of root.querySelectorAll('input[name=mode]'))radio.addEventListener('change',changeMode);
  $('text').addEventListener('input',invalidate);$('file').addEventListener('change',invalidate);$('expected').addEventListener('input',compare);
  $('calculate').addEventListener('click',calculate);
  $('sample').addEventListener('click',()=>{root.querySelector('input[value=text]').checked=true;$('text').value='hello';$('file').value='';$('expected').value=reference;changeMode();void calculate()});
  $('copy').addEventListener('click',async()=>{if(!digest)return;try{await navigator.clipboard.writeText(digest);status('Digest copied.',root.dataset.state)}catch{status('Clipboard unavailable; select and copy the digest.',root.dataset.state)}});
  $('expected').value=reference;void calculate();
})();
