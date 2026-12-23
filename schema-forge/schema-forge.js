(() => {
  'use strict';
  const root=document.querySelector('#schema-forge');if(!root)return;
  const $=id=>root.querySelector('#'+id),input=$('payload');
  const sample={id:'JOB-17',priority:2,enabled:true,tags:['archive','night']};
  const rules=[
    {key:'id',title:'ID',description:'Nonempty string, 1–40 characters',check:value=>typeof value==='string'&&value.trim().length>0&&value.length<=40},
    {key:'priority',title:'Priority',description:'Integer from 1 to 5',check:value=>Number.isInteger(value)&&value>=1&&value<=5},
    {key:'enabled',title:'Enabled',description:'Boolean true or false',check:value=>typeof value==='boolean'},
    {key:'tags',title:'Tags',description:'Up to 5 nonempty strings',check:value=>Array.isArray(value)&&value.length<=5&&value.every(s=>typeof s==='string'&&s.trim().length>0)}
  ];
  const columns=[];
  for(const rule of rules){
    const col=document.createElement('div');col.className='rule';const title=document.createElement('strong');title.textContent=rule.title;
    const desc=document.createElement('small');desc.textContent=rule.description;
    const status=document.createElement('span');status.className='rule-status';
    const lamp=document.createElement('span');lamp.className='lamp';$('indicators').append(lamp);
    col.append(title,desc,status);$('rules').append(col);columns.push({col,status,lamp});
  }
  let data=null,valid=false;
  function check(){
    data=null;valid=false;let parsed;
    try{parsed=JSON.parse(input.value)}catch{$('syntax').textContent='Invalid JSON syntax. Check punctuation, quotes, and brackets.'}
    const syntax=parsed!==undefined;
    const object=syntax&&parsed!==null&&typeof parsed==='object'&&!Array.isArray(parsed);
    if(syntax)$('syntax').textContent=object?'JSON syntax is valid.':'Valid JSON, but the dispatch contract requires an object.';
    let count=0;
    const checks=rules.map((rule,i)=>{
      const ok=object&&Object.prototype.hasOwnProperty.call(parsed,rule.key)&&rule.check(parsed[rule.key]);
      if(ok)count++;
      columns[i].col.dataset.state=!object?'untested':ok?'pass':'fail';
      columns[i].status.textContent=!object?'NOT TESTED':ok?'PASS':'FAIL';
      columns[i].lamp.dataset.state=columns[i].col.dataset.state;columns[i].lamp.textContent=!object?'·':ok?'✓':'×';
      return {key:rule.key,passed:Boolean(ok)};
    });
    valid=object&&count===rules.length;if(valid)data=parsed;
    $('passed').textContent=count+' / 4 PASSED';
    $('result').textContent=valid?'Accepted — all contract rules passed.':object?'Rejected — resolve failing rules.':'Not accepted — provide a valid JSON object.';
    $('story-line').textContent=valid?'“Every mark is right.”':object?'“'+count+' of 4 marks accepted.”':'“The manuscript is not ready.”';
    root.dataset.valid=String(valid);$('format').disabled=!syntax;$('download').disabled=!valid;
    root.dispatchEvent(new CustomEvent('hushgrid-validation-change',{bubbles:true,detail:{valid,syntax,checks}}));
  }
  input.addEventListener('input',check);
  $('format').addEventListener('click',()=>{try{input.value=JSON.stringify(JSON.parse(input.value),null,2);check()}catch{check()}});
  $('reset').addEventListener('click',()=>{input.value=JSON.stringify(sample,null,2);check()});
  $('download').addEventListener('click',()=>{if(!valid)return;const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='dispatch.json';root.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
  input.value=JSON.stringify(sample,null,2);check();
})();
