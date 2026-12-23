(() => {
  'use strict';
  const root=document.querySelector('#memory-vault');if(!root)return;
  const $=id=>root.querySelector('#'+id);
  const capacity=20,defaults={capture:3,analysis:3,cache:2};
  const names={capture:'Capture',analysis:'Analysis',cache:'Cache'},codes={capture:'C',analysis:'A',cache:'K'};
  const values={...defaults},inputs={},outputs={},release={};
  const used=()=>Object.values(values).reduce((a,b)=>a+b,0);
  for(const key of Object.keys(values)){
    const block=document.createElement('section');block.className='channel '+key;
    const label=document.createElement('label');label.htmlFor='allocate-'+key;label.textContent=names[key];
    const output=document.createElement('output');output.id=key+'-units';output.htmlFor=label.htmlFor;
    const input=document.createElement('input');input.type='range';input.id=label.htmlFor;input.min='0';input.step='1';
    input.setAttribute('aria-describedby',key+'-units');
    const button=document.createElement('button');button.type='button';button.textContent='Release';button.setAttribute('aria-label','Release '+names[key]+' units');
    input.addEventListener('input',()=>{const max=capacity-(used()-values[key]);values[key]=Math.min(max,Math.max(0,Number(input.value)));render()});
    button.addEventListener('click',()=>{values[key]=0;render();if(button.disabled)input.focus()});
    inputs[key]=input;outputs[key]=output;release[key]=button;
    block.append(label,output,input,button);$('controls').append(block);
  }
  for(let i=0;i<capacity;i++){const cell=document.createElement('span');cell.className='cell';$('cells').append(cell)}
  function render(){
    const free=capacity-used();
    const layout=Object.entries(values).flatMap(([key,value])=>Array(value).fill(key));
    for(const [i,cell] of [...$('cells').children].entries()){
      const key=layout[i]||'free';if(cell.dataset.kind!==key){cell.dataset.kind=key;cell.textContent=codes[key]||'·'}
    }
    for(const key of Object.keys(values)){
      const max=values[key]+free;inputs[key].max=String(max);inputs[key].value=String(values[key]);
      inputs[key].setAttribute('aria-valuetext',values[key]+' units, up to '+max+' available');
      outputs[key].textContent=values[key]+' / '+max+' units';release[key].disabled=values[key]===0;
    }
    $('available').textContent=free+' UNITS FREE';$('summary').textContent=used()+' / '+capacity+' allocated. '+free+' remaining.';
    root.dataset.full=String(free===0);
    $('story-line').textContent=free===0?'“Full rack! Release a cartridge.”':free===1?'“One slot left. Choose wisely!”':'“'+free+' slots still free!”';
    root.dispatchEvent(new CustomEvent('hushgrid-allocation-change',{bubbles:true,detail:{capacity,used:used(),free,allocation:{...values}}}));
  }
  $('reset').addEventListener('click',()=>{Object.assign(values,defaults);render()});
  render();
})();
