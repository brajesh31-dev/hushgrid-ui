(() => {
  'use strict';
  const controls=[
    {slug:'packet-route',title:'Packet Route',category:'Routing',description:'Recompute a weighted path as relays go offline; reverse endpoints and restore the route.'},
    {slug:'memory-vault',title:'Memory Vault',category:'Capacity',description:'Allocate a fixed 20-unit bank without exceeding capacity or stealing existing allocations.'},
    {slug:'data-mask',title:'Data Mask',category:'Privacy preview',description:'Redact selected text patterns, inspect the local preview and export redacted text.'},
    {slug:'replay-buffer',title:'Replay Buffer',category:'Event history',description:'Scrub and reconstruct recorded queue and relay state, then play or step through changes.'},
    {slug:'checksum-lens',title:'Checksum Lens',category:'Integrity',description:'Calculate a real SHA-256 digest and compare it with a reference, all locally.'},
    {slug:'permission-lattice',title:'Permission Lattice',category:'Policy preview',description:'Activate role grants, override individual capabilities and inspect effective decisions.'},
    {slug:'dispatch-queue',title:'Dispatch Queue',category:'Job management',description:'Reorder waiting jobs, process one at a time, pause, cancel or requeue.'},
    {slug:'schema-forge',title:'Schema Forge',category:'Validation',description:'Edit a JSON payload, validate four rules, format and download the accepted payload.'}
  ];
  const $=id=>document.getElementById(id);
  const cards=[];
  for(const item of controls){
    const card=document.createElement('article');card.className='card';card.dataset.slug=item.slug;
    const head=document.createElement('header'),description=document.createElement('div'),tag=document.createElement('span');tag.className='category';tag.textContent=item.category;
    const title=document.createElement('h3');title.textContent=item.title;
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
