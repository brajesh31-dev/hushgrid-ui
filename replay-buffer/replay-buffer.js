(() => {
  'use strict';
  const root=document.querySelector('#replay-buffer');if(!root)return;
  const $=id=>root.querySelector('#'+id);
  const duration=24,format=t=>'00:'+String(t).padStart(2,'0');
  const events=[
    {time:2,text:'Three packets arrived',queue:3},{time:5,text:'One packet processed',queue:-1,processed:1},
    {time:8,text:'Relay disconnected',relay:false},{time:10,text:'Four packets arrived',queue:4},
    {time:13,text:'Relay restored',relay:true},{time:16,text:'Two packets processed',queue:-2,processed:2},
    {time:19,text:'Two packets arrived',queue:2},{time:22,text:'Five packets processed',queue:-5,processed:5}
  ];
  let time=0,playing=false,frame=0,last=0,accumulator=0;
  const eventButtons=[];
  for(const event of events){
    const button=document.createElement('button');button.type='button';button.className='event';
    const stamp=document.createElement('span');stamp.textContent=format(event.time);
    const label=document.createElement('span');label.textContent=event.text;
    button.append(stamp,label);button.addEventListener('click',()=>{pause();seek(event.time)});$('events').append(button);eventButtons.push(button);
  }
  function snapshot(){
    const state={queued:0,processed:0,online:true,latest:'Beginning of recording'};
    for(const event of events){
      if(event.time>time)break;
      state.queued+=event.queue||0;state.processed+=event.processed||0;
      if(event.relay!==undefined)state.online=event.relay;state.latest=event.text;
    }return state;
  }
  function render(){
    const s=snapshot();
    $('reel').style.setProperty('--reel-angle',(time * 32)+'deg');
    $('clock').value=format(time);$('position').value=String(time);$('position').setAttribute('aria-valuetext',format(time)+' of '+format(duration));
    $('queued').textContent=s.queued;$('processed').textContent=s.processed;$('relay').textContent=s.online?'Online':'Offline';root.dataset.online=String(s.online);
    $('queue-meter').style.width=(s.queued/8*100)+'%';
    if($('current').textContent!==s.latest)$('current').textContent=s.latest;
    let latest=-1;for(let i=0;i<events.length;i++)if(events[i].time<=time)latest=i;
    eventButtons.forEach((button,i)=>{button.classList.toggle('past',i<=latest);if(i===latest)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current')});
    $('previous').disabled=time===0;$('next').disabled=time>=duration;
    root.dispatchEvent(new CustomEvent('hushgrid-replay-change',{bubbles:true,detail:{time,duration,queued:s.queued,processed:s.processed,online:s.online,playing}}));
  }
  function reflectTransport(){ $('play').textContent=playing?'Pause':'Play';$('play').setAttribute('aria-pressed',String(playing));root.dataset.playing=String(playing); }
  function pause(){playing=false;cancelAnimationFrame(frame);accumulator=0;last=0;reflectTransport();}
  function seek(next){time=Math.max(0,Math.min(duration,Math.round(next)));render();}
  function tick(now){
    if(!playing)return;
    if(last)accumulator+=(now-last)*Number($('speed').value);
    last=now;
    if(accumulator>=1000){const steps=Math.floor(accumulator/1000);accumulator-=steps*1000;seek(time+steps);}
    if(time>=duration){pause();render();return}
    frame=requestAnimationFrame(tick);
  }
  $('play').addEventListener('click',()=>{
    if(playing){pause();render();return}
    if(time>=duration)seek(0);
    playing=true;reflectTransport();render();frame=requestAnimationFrame(tick);
  });
  $('position').addEventListener('input',()=>{pause();seek(Number($('position').value))});
  $('previous').addEventListener('click',()=>{pause();seek([...events].reverse().find(e=>e.time<time)?.time??0)});
  $('next').addEventListener('click',()=>{pause();seek(events.find(e=>e.time>time)?.time??duration)});
  $('reset').addEventListener('click',()=>{pause();$('speed').value='1';seek(0)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){pause();render()}});
  render();
})();
