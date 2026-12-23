(() => {
  'use strict';
  const root=document.querySelector('#permission-lattice');if(!root)return;
  const $=id=>root.querySelector('#'+id);
  const roles={Viewer:['read'],Operator:['read','dispatch','retry'],Auditor:['read','inspect','export']};
  const caps={read:'Read messages',dispatch:'Dispatch jobs',retry:'Retry jobs',inspect:'Inspect history',export:'Export logs'};
  const active=new Set(['Viewer']),overrides={},outputs={},selects={},checks={};
  for(const [role,grants] of Object.entries(roles)){
    const label=document.createElement('label');label.className='keycard';
    const input=document.createElement('input');input.type='checkbox';input.checked=active.has(role);
    const name=document.createElement('span');name.textContent=role;
    const detail=document.createElement('small');detail.textContent=grants.length+' grants';
    label.append(input,name,detail);$('roles').append(label);checks[role]=input;
    input.addEventListener('change',()=>{if(input.checked)active.add(role);else active.delete(role);render()});
  }
  for(const [key,name] of Object.entries(caps)){
    overrides[key]='inherit';
    const row=document.createElement('section');row.className='permission';row.dataset.capability=key;
    const label=document.createElement('label');label.textContent=name;label.htmlFor='override-'+key;
    const select=document.createElement('select');select.id=label.htmlFor;select.setAttribute('aria-label',name+' override');
    for(const [value,text] of [['inherit','Inherit'],['allow','Allow'],['deny','Deny']])select.add(new Option(text,value));
    const output=document.createElement('div');output.className='decision';
    select.addEventListener('change',()=>{overrides[key]=select.value;render()});
    row.append(label,select,output);$('permissions').append(row);selects[key]=select;outputs[key]=output;
  }
  function render(){
    let allowed=0;const decisions={};
    for(const key of Object.keys(caps)){
      const granting=[...active].filter(role=>roles[role].includes(key)),override=overrides[key];
      const allow=override==='allow'||(override==='inherit'&&granting.length>0);
      const reason=override!=='inherit'?'Explicit '+override:(granting.length?granting.join(', '):'Default deny');
      if(allow)allowed++;
      const decision=outputs[key];decision.dataset.allowed=String(allow);
      const badge=document.createElement('strong');badge.textContent=allow?'ALLOW':'DENY';
      const source=document.createElement('small');source.textContent=reason;decision.replaceChildren(badge,source);
      selects[key].value=override;
      decisions[key]={allowed:allow,reason};
    }
    for(const [role,input] of Object.entries(checks)){input.checked=active.has(role);input.parentElement.classList.toggle('active',input.checked)}
    $('role-count').textContent=active.size+' ACTIVE';$('effective-count').textContent=allowed+' of '+Object.keys(caps).length+' capabilities allowed.';
    $('story-line').textContent=allowed===0?'“No gate may open.”':allowed===5?'“Every gate is open!”':'“'+allowed+' of 5 gates are open.”';
    root.dispatchEvent(new CustomEvent('hushgrid-policy-change',{bubbles:true,detail:{roles:[...active],overrides:{...overrides},decisions}}));
  }
  function clear(){for(const key of Object.keys(overrides))overrides[key]='inherit';}
  $('clear').addEventListener('click',()=>{clear();render()});
  $('reset').addEventListener('click',()=>{active.clear();active.add('Viewer');clear();render()});
  render();
})();
