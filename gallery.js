(() => {
  'use strict';
  const controls=[
    {slug:'packet-route',title:'Packet Route',chapter:'Courier Cut · Packet Route',category:'Routing',description:'Three courier manga frames follow the computed route, detour and no-route states.'},
    {slug:'memory-vault',title:'Memory Vault',chapter:'Cartridge Press · Memory Vault',category:'Capacity',description:'Insert and release twenty illustrated cartridge slots without overspending shared capacity.'},
    {slug:'data-mask',title:'Data Mask',chapter:'Ink Veil · Data Mask',category:'Privacy preview',description:'Cover selected text with literal ink strips and export the redacted proof.'},
    {slug:'replay-buffer',title:'Replay Buffer',chapter:'Rewind Folio · Replay Buffer',category:'Event history',description:'Turn the physical film reel and reconstruct the actual recorded events.'},
    {slug:'checksum-lens',title:'Checksum Lens',chapter:'Seal Proof · Checksum Lens',category:'Integrity',description:'Compare actual SHA-256 digests; the real result stamps the seal.'},
    {slug:'permission-lattice',title:'Permission Lattice',chapter:'Keycard Gate · Permission Lattice',category:'Policy preview',description:'Slide role keys into the gate and inspect real permission stamps.'},
    {slug:'dispatch-queue',title:'Dispatch Queue',chapter:'Dispatch Chute · Dispatch Queue',category:'Job management',description:'Arrange dispatch tickets and move an envelope through its actual worker progress.'},
    {slug:'schema-forge',title:'Schema Forge',chapter:'Contract Stamp · Schema Forge',category:'Validation',description:'Edit JSON and inspect four contract-bound illustrated proof stamps.'}
  ];
  const $=id=>document.getElementById(id);
  const cards=[];
  for(const item of controls){
    const card=document.createElement('article');card.className='card';card.dataset.slug=item.slug;
    const head=document.createElement('header'),description=document.createElement('div'),tag=document.createElement('span');tag.className='category';tag.textContent=item.category;
    const title=document.createElement('h3');title.textContent=item.chapter;
    const detail=document.createElement('p');detail.textContent=item.description;description.append(tag,title,detail);
    const open=document.createElement('a');open.className='open';open.href=item.slug+'/index.html';open.textContent='Open standalone ↗';head.append(description,open);
    const frame=document.createElement('iframe');frame.src=open.href;frame.title=item.title+' interactive demo';frame.loading='lazy';
    frame.addEventListener('load',()=>{
      const doc=frame.contentDocument,main=doc?.querySelector('main');if(!main)return;
      const fit=()=>{if(!frame.clientWidth)return;const style=doc.defaultView.getComputedStyle(doc.body);const height=Math.ceil(main.getBoundingClientRect().height+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+2);if(height>0&&Number.isFinite(height))frame.style.height=height+'px';};
      fit();new ResizeObserver(fit).observe(main);
    });
    const install=document.createElement('div');install.className='install';
    const command=document.createElement('code');command.textContent='npm install @brajesh31-dev/hushgrid-'+item.slug;
    const copy=document.createElement('button');copy.type='button';copy.textContent='Copy planned install';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(command.textContent);copy.textContent='Copied'}catch{copy.textContent='Select command to copy'}});
    const note=document.createElement('span');note.textContent='Not on npm yet';
    const docs=document.createElement('a');docs.href='https://github.com/brajesh31-dev/hushgrid-ui/tree/main/'+item.slug;docs.textContent='Docs & source';
    install.append(command,copy,note,docs);card.append(head,frame,install);$('cards').append(card);cards.push({item,card});
  }
  $('total').textContent=String(controls.length);
  function filter(){const q=$('search').value.trim().toLowerCase();let count=0;for(const {item,card} of cards){card.hidden=!Object.values(item).join(' ').toLowerCase().includes(q);if(!card.hidden)count++}$('matches').textContent=count+' of '+controls.length+' controls';}
  $('search').addEventListener('input',filter);filter();
})();
