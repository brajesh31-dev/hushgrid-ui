(() => {
  'use strict';
  const root=document.querySelector('#dispatch-queue');if(!root)return;
  const $=id=>root.querySelector('#'+id),duration=3000;
  let queue=[],history=[],current=null,remaining=duration,running=false,paused=false,frame=0,last=0,nextId=0;
  const sample=()=>['Index archive','Render thumbnail','Verify manifest'].map(name=>({id:++nextId,name}));
  function action(text,label,id,fn,disabled=false){
    const button=document.createElement('button');button.type='button';button.textContent=text;button.setAttribute('aria-label',label);button.dataset.focus=id;button.disabled=disabled;button.addEventListener('click',fn);return button;
  }
  function restoreFocus(){const id=document.activeElement?.dataset.focus;return ()=>{if(id){const target=[...root.querySelectorAll('[data-focus]')].find(b=>b.dataset.focus===id&&!b.disabled);(target||(!$('run').disabled?$('run'):$('name'))).focus()}}}
  function announce(text){$('status').textContent=text}
  function refresh(){
    const refocus=restoreFocus();const list=$('jobs');list.replaceChildren();
    queue.forEach((job,index)=>{
      const row=document.createElement('li');row.dataset.job=job.id;const name=document.createElement('span');name.className='job-name';name.textContent=job.name;
      const buttons=document.createElement('div');buttons.className='job-actions';
      buttons.append(action('↑','Move '+job.name+' up',job.id+'-up',()=>{[queue[index-1],queue[index]]=[queue[index],queue[index-1]];refresh();announce(job.name+' moved up.')},index===0),action('↓','Move '+job.name+' down',job.id+'-down',()=>{[queue[index],queue[index+1]]=[queue[index+1],queue[index]];refresh();announce(job.name+' moved down.')},index===queue.length-1),action('×','Cancel '+job.name,job.id+'-cancel',()=>{queue.splice(index,1);history.push({...job,state:'Cancelled'});refresh();announce(job.name+' cancelled.')}));
      row.append(name,buttons);list.append(row);
    });
    if(!queue.length){const empty=document.createElement('li');empty.className='empty';empty.textContent='No jobs waiting.';list.append(empty)}
    const log=$('history');log.replaceChildren();
    for(const job of history){
      const row=document.createElement('li');const name=document.createElement('span');name.className='job-name';name.textContent=job.name;const state=document.createElement('span');state.className='history-state';state.textContent=job.state;
      row.append(name,state);
      if(job.state==='Cancelled')row.append(action('Requeue','Requeue '+job.name,job.id+'-requeue',()=>{history=history.filter(j=>j.id!==job.id);queue.push({id:job.id,name:job.name});refresh();announce(job.name+' returned to waiting.')}));
      log.append(row);
    }
    if(!history.length){const empty=document.createElement('li');empty.className='empty';empty.textContent='No recorded outcomes.';log.append(empty)}
    $('waiting').textContent=queue.length+' waiting';
    $('run').disabled=running||paused||queue.length===0;
    $('pause').disabled=!current;$('pause').textContent=paused?'Resume':'Pause';
    $('cancel-active').disabled=!current;
    $('current').textContent=current?.name||'No active job';
    $('worker-state').textContent=paused?'Paused':running?'Processing':'Idle';
    root.dataset.worker=paused?'paused':running?'running':'idle';
    $('story-line').textContent=paused?'“Hold the letter!”':running?'“Dispatch in motion!”':queue.length?'“Which letter goes first?”':'“All done for now.”';
    paintProgress();refocus();
    root.dispatchEvent(new CustomEvent('hushgrid-queue-change',{bubbles:true,detail:{waiting:queue.map(j=>({...j})),current:current?{...current}:null,history:history.map(j=>({...j})),running,paused}}));
  }
  function paintProgress(){const value=current?Math.min(100,Math.floor((1-remaining/duration)*100)):0;$('progress').value=value;$('percent').value=value+'%';const capsule=root.querySelector('.capsule');capsule.hidden=!current;capsule.style.left=(15+69*value/100)+'%';capsule.style.top=(38-18*value/100)+'%'}
  function clearTimer(){cancelAnimationFrame(frame);last=0}
  function beginNext(){
    current=queue.shift()||null;remaining=duration;paused=false;last=0;running=Boolean(current);
    refresh();if(running){announce('Processing '+current.name+'.');frame=requestAnimationFrame(tick)}else announce('Queue finished.');
  }
  function tick(now){
    if(!running||!current)return;
    if(last)remaining=Math.max(0,remaining-(now-last));last=now;paintProgress();
    if(remaining===0){history.push({...current,state:'Completed'});current=null;beginNext();return}
    frame=requestAnimationFrame(tick);
  }
  $('run').addEventListener('click',beginNext);
  $('pause').addEventListener('click',()=>{if(!current)return;if(paused){running=true;paused=false;last=0;refresh();frame=requestAnimationFrame(tick)}else{running=false;paused=true;clearTimer();refresh();announce('Worker paused.')}});
  $('cancel-active').addEventListener('click',()=>{if(!current)return;const wasRunning=running;clearTimer();history.push({...current,state:'Cancelled'});current=null;paused=false;running=false;remaining=duration;if(wasRunning&&queue.length)beginNext();else{refresh();announce('Active job cancelled.')}});
  $('add').addEventListener('submit',event=>{event.preventDefault();const name=$('name').value.trim();if(!name)return;if(queue.length+history.length+(current?1:0)>=20){announce('Model limited to 20 total jobs. Reset to clear the history.');return}queue.push({id:++nextId,name});$('name').value='';refresh();announce(name+' queued.')});
  $('reset').addEventListener('click',()=>{clearTimer();running=false;paused=false;current=null;remaining=duration;history=[];queue=sample();$('name').value='';refresh();announce('Example restored.')});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){running=false;paused=true;clearTimer();refresh();announce('Worker paused while tab is hidden.')}});
  queue=sample();refresh();
})();
