(() => {
  'use strict';
  const nodes = [
    {id:'A',name:'Aster',x:75,y:175},{id:'B',name:'Braid',x:205,y:65},
    {id:'C',name:'Cinder',x:205,y:265},{id:'D',name:'Dusk',x:390,y:64},
    {id:'E',name:'Echo',x:390,y:265},{id:'F',name:'Flux',x:525,y:170}
  ];
  const edges = [['A','B',12],['A','C',17],['B','C',13],['B','D',16],['C','E',11],['B','E',28],['C','D',25],['D','E',14],['D','F',13],['E','F',15]];
  const root = document.querySelector('#packet-route');
  if (!root) return;
  const $ = id => root.querySelector('#' + id);
  const byId = new Map(nodes.map(n => [n.id,n]));
  const blocked = new Set();
  const origin = $('origin'), destination = $('destination'), svg = $('routes'), ns = 'http://www.w3.org/2000/svg';
  let ctx;
  for (const n of nodes) {
    for (const select of [origin,destination]) select.add(new Option(n.name,n.id));
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'node'; button.dataset.node = n.id;
    button.style.left = (n.x/6)+'%'; button.style.top = (n.y/3.3)+'%';
    const dot = document.createElement('span'); dot.className='node-dot';
    const left=document.createElement('span');left.className='gate-leaf left'; const right=document.createElement('span');right.className='gate-leaf right';
    dot.append(left,right);
    const name = document.createElement('span'); name.className='node-name'; name.textContent=n.name;
    button.append(dot,name); button.addEventListener('click', () => {
      if (blocked.has(n.id)) blocked.delete(n.id); else blocked.add(n.id);
      update(true);
    });
    $('nodes').append(button);
  }
  origin.value = 'A'; destination.value = 'F';
  for (const [a,b] of edges) {
    const line = document.createElementNS(ns,'line');
    for(const [key,value] of Object.entries({x1:byId.get(a).x,y1:byId.get(a).y,x2:byId.get(b).x,y2:byId.get(b).y})) line.setAttribute(key,value);
    line.dataset.edge = a+b; svg.append(line);
  }
  const pulse=document.createElementNS(ns,'polyline');
  pulse.setAttribute('class','pulse'); svg.append(pulse);
  function shortestRoute(from,to, exclusions=blocked) {
    if (exclusions.has(from)||exclusions.has(to)) return null;
    const pending = new Set(nodes.map(n=>n.id).filter(id=>!exclusions.has(id)));
    const distances = new Map([...pending].map(id=>[id,Infinity])), previous = new Map();
    distances.set(from,0);
    while(pending.size) {
      const current = [...pending].sort((a,b)=>distances.get(a)-distances.get(b))[0];
      if(!Number.isFinite(distances.get(current))) break;
      pending.delete(current);
      if(current===to) {
        const path=[to]; while(path[0]!==from) path.unshift(previous.get(path[0]));
        return {path,latency:distances.get(to)};
      }
      for(const [a,b,w] of edges) {
        const neighbor=a===current?b:b===current?a:null;
        if(!neighbor||!pending.has(neighbor)) continue;
        const candidate=distances.get(current)+w;
        if(candidate<distances.get(neighbor)){distances.set(neighbor,candidate);previous.set(neighbor,current);}
      }
    }
    return null;
  }
  async function cue(success) {
    if (!$('sound').checked || !window.AudioContext) return;
    try {
      ctx ||= new AudioContext(); await ctx.resume();
      const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
      osc.type='sine';osc.frequency.setValueAtTime(success?440:180,now);osc.frequency.exponentialRampToValueAtTime(success?740:120,now+.14);
      gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.18);
      osc.connect(gain).connect(ctx.destination);osc.start(now);osc.stop(now+.19);osc.onended=()=>{osc.disconnect();gain.disconnect();};
    } catch { /* optional sound must never block routing */ }
  }
  const scenes={
    normal:{src:'assets/courier-run.webp',alt:'A manga courier runs forward carrying a dispatch.',line:'“The route is clear.”',frame:'FRAME 01 · THE RUN',index:'01 / 03',effect:'GO!'},
    detour:{src:'assets/courier-detour.webp',alt:'The same courier turns sharply to find another way.',line:'“Then I’ll take the other way!”',frame:'FRAME 02 · THE TURN',index:'02 / 03',effect:'SWERVE!'},
    blocked:{src:'assets/courier-blocked.webp',alt:'The same courier halts in front of a closed relay gate.',line:'“No route. Open a relay!”',frame:'FRAME 03 · THE HALT',index:'03 / 03',effect:'STOP!'}
  };
  Object.values(scenes).forEach(scene=>{const img=new Image();img.src=scene.src});
  let sceneTimer,previousScene='normal';
  function setScene(scene,animate){
    const story=root.querySelector('.story'),entry=scenes[scene];
    if(scene!==previousScene){$('courier').src=entry.src;$('courier').alt=entry.alt;previousScene=scene}
    story.dataset.scene=scene;$('story-line').textContent=entry.line;
    $('scene-name').textContent=entry.frame;story.querySelector('.panel-no').textContent=entry.index;story.querySelector('.impact').textContent=entry.effect;
    if(animate){clearTimeout(sceneTimer);story.classList.remove('fresh');void story.offsetWidth;story.classList.add('fresh');sceneTimer=setTimeout(()=>story.classList.remove('fresh'),400)}
  }
  function update(play=false) {
    const result=shortestRoute(origin.value,destination.value);
    const path=result?.path||[], pairs=new Set(path.slice(1).map((id,i)=>[path[i],id].sort().join('')));
    root.dataset.state=result?'connected':'disconnected';
    const unobstructed=shortestRoute(origin.value,destination.value,new Set());
    const scene=!result?'blocked':result.latency>(unobstructed?.latency??result.latency)?'detour':'normal';setScene(scene,play);
    for(const line of svg.querySelectorAll('line')){
      const [a,b]=line.dataset.edge;
      line.classList.toggle('active',pairs.has([a,b].sort().join('')));
      line.classList.toggle('blocked',blocked.has(a)||blocked.has(b));
    }
    pulse.setAttribute('points',path.map(id=>{const n=byId.get(id);return n.x+','+n.y;}).join(' '));
    for(const button of $('nodes').children) {
      const id=button.dataset.node;
      button.classList.toggle('in-route',path.includes(id));
      button.classList.toggle('endpoint',id===origin.value||id===destination.value);
      button.setAttribute('aria-pressed',String(blocked.has(id)));
      button.setAttribute('aria-label',byId.get(id).name+' relay offline');
    }
    $('route').textContent=result?path.map(id=>byId.get(id).name).join(' → '):'No available route';
    $('latency').textContent=result?result.latency+' ms':'—';
    $('count').textContent=(nodes.length-blocked.size)+' / '+nodes.length+' online';
    root.dispatchEvent(new CustomEvent('hushgrid-route-change',{bubbles:true,detail:{origin:origin.value,destination:destination.value,blocked:[...blocked],path:[...path],latency:result?.latency??null}}));
    if(play) void cue(Boolean(result));
  }
  origin.addEventListener('change',()=>update(true)); destination.addEventListener('change',()=>update(true));
  $('reverse').addEventListener('click',()=>{const old=origin.value;origin.value=destination.value;destination.value=old;update(true);});
  $('restore').addEventListener('click',()=>{blocked.clear();update(true);});
  update();
})();
