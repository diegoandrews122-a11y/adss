(() => {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W=900,H=420,FLOOR=360, keys={};
  const levels=[
    {title:'O começo — no tatame', sky:'#dcecf8', floor:'#a9c2d2', goal:'Colete os 3 símbolos do tatame e chegue ao final.', items:[[245,310],[475,260],[700,310]], platforms:[[185,330,115,12],[410,280,125,12],[640,330,115,12]], hazards:[[335,342,54,18],[555,342,54,18]], finish:830, theme:'dojo', item:'belt'},
    {title:'Nossa caminhada', sky:'#f7e9e8', floor:'#d8b7c1', goal:'Salte pelas plataformas e pegue as 4 lembranças.', items:[[175,300],[365,245],[570,285],[745,220]], platforms:[[110,320,125,12],[300,265,130,12],[500,305,140,12],[680,240,130,12]], hazards:[[255,342,52,18],[450,342,58,18],[640,342,50,18]], finish:835, theme:'garden', item:'star'},
    {title:'Fortaleza — nossa primeira praia juntos', sky:'#cde8f6', floor:'#e8d1a9', goal:'Encontre as 4 conchinhas e chegue até a Vitória.', items:[[150,310],[350,250],[565,290],[745,245]], platforms:[[90,330,120,12],[285,270,130,12],[500,310,130,12],[680,255,130,12]], hazards:[[245,342,45,18],[455,342,50,18],[650,342,42,18]], finish:835, theme:'beach', item:'shell'}
  ];
  const player={x:45,y:300,w:26,h:48,vx:0,vy:0,onGround:false};
  let level=0, collected=[], won=false, lost=false, frame=0;
  const $=id=>document.getElementById(id);
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
  function drawPerson(x,y,kind){
    const girl=kind==='girl', hair=girl?'#171719':'#211b1a';
    rect(x+6,y+2,16,15,hair);rect(x+4,y+8,20,14,'#b87958');
    if(girl){rect(x+2,y+3,5,39,hair);rect(x+22,y+3,6,43,hair)} else {rect(x+5,y+1,18,7,hair)}
    rect(x+9,y+14,3,2,'#27212a');rect(x+18,y+14,3,2,'#27212a');
    rect(x+8,y+23,16,15,girl?'#e7b6c6':'#f5f5f2');rect(x+6,y+38,20,5,girl?'#d99bad':'#315b83');
    rect(x+8,y+43,6,5,'#31445b');rect(x+19,y+43,6,5,'#31445b');
  }
  function background(){
    const L=levels[level]; rect(0,0,W,H,L.sky);
    if(L.theme==='dojo'){
      rect(0,70,W,260,'#e9e0d4'); for(let i=0;i<9;i++)rect(i*110+10,70,2,260,'#d6c8b8');
      rect(0,330,W,30,'#b5c8d0'); rect(45,110,130,12,'#c8a78b'); rect(70,90,78,18,'#fffaf2');
    } else if(L.theme==='garden'){
      rect(0,240,W,120,'#d8e5d3'); for(let i=0;i<8;i++){rect(i*130+20,205,20,55,'#8fb59b');rect(i*130+8,190,45,30,'#a7c7a7');}
      rect(0,330,W,30,'#c7b2a6');
    } else {
      rect(0,220,W,140,'#e8f5fb');rect(0,300,W,60,'#7ebbd5');rect(0,330,W,30,'#e8d1a9');
      ctx.fillStyle='#fff0c9';ctx.beginPath();ctx.arc(730,85,38,0,Math.PI*2);ctx.fill();
      for(let i=0;i<5;i++)rect(25+i*190,285+(i%2)*10,75,3,'#d9f0f7');
    }
    rect(0,FLOOR,W,H-FLOOR,L.floor);
    L.platforms.forEach(p=>{rect(...p,'#7897a9');rect(p[0],p[1],p[2],4,'#f7f2e9')});
    L.hazards.forEach((h,i)=>{const move=Math.sin((frame+i*45)/18)*14;rect(h[0]+move,h[1],h[2],h[3],'#b97879');rect(h[0]+move+8,h[1]-5,8,5,'#f4d8d8')});
    rect(L.finish,FLOOR-90,4,90,'#fffdf9');rect(L.finish+4,FLOOR-90,45,24,'#315b83');rect(L.finish+4,FLOOR-90,45,4,'#d99bad');
  }
  function drawItem(x,y,type){
    if(type==='belt'){rect(x-11,y-4,22,8,'#edcf62');rect(x-2,y-5,5,10,'#fff3c4')}
    else if(type==='shell'){ctx.fillStyle='#fff6e8';ctx.beginPath();ctx.arc(x,y,10,Math.PI,0);ctx.lineTo(x+10,y+6);ctx.lineTo(x-10,y+6);ctx.fill();for(let a=-6;a<=6;a+=4)rect(x+a,y-2,1,8,'#d7a98f')}
    else {rect(x-8,y-8,16,16,'#fff0c9');rect(x-4,y-12,8,4,'#fff0c9');rect(x-12,y-4,4,8,'#fff0c9')}
  }
  function draw(){
    background();
    levels[level].items.forEach((it,i)=>{if(!collected.includes(i))drawItem(it[0],it[1],levels[level].item)});
    drawPerson(levels[level].finish+15,FLOOR-48,'girl');drawPerson(player.x,player.y,'boy');
    ctx.fillStyle='#385a78';ctx.font='bold 13px sans-serif';ctx.fillText('DIEGO',player.x-5,player.y+62);ctx.fillText('VITÓRIA',levels[level].finish+5,FLOOR-27);
    if(won||lost){ctx.fillStyle='rgba(255,253,249,.86)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#315b83';ctx.textAlign='center';ctx.font='bold 30px sans-serif';ctx.fillText(won?(level===2?'Vocês chegaram juntos! ♡':'Desafio concluído!'):'Ops! Tente mais uma vez.',W/2,185);ctx.font='17px sans-serif';ctx.fillText(won?'Uma lembrança desbloqueada.':'Você encostou em um obstáculo.',W/2,220);ctx.textAlign='left'}
  }
  function reset(){player.x=45;player.y=FLOOR-player.h;player.vx=0;player.vy=0;player.onGround=true;collected=[];won=false;lost=false;$('game-next').hidden=true;$('level-number').textContent=level+1;$('level-title').textContent=levels[level].title;$('objective').textContent=levels[level].goal;$('game-message').textContent=levels[level].goal;updateScore()}
  function updateScore(){$('game-score').textContent=collected.length+' / '+levels[level].items.length}
  function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
  function step(){
    frame++;
    if(!won&&!lost){
      const oldY=player.y;player.vx=((keys.right?1:0)-(keys.left?1:0))*3.7;player.x=Math.max(0,Math.min(W-player.w,player.x+player.vx));
      if(keys.jump&&player.onGround){player.vy=-10.8;player.onGround=false}
      player.vy=Math.min(12,player.vy+.48);player.y+=player.vy;player.onGround=false;
      const L=levels[level];
      if(player.y+player.h>=FLOOR){player.y=FLOOR-player.h;player.vy=0;player.onGround=true}
      L.platforms.forEach(p=>{if(player.vy>=0&&oldY+player.h<=p[1]+5&&player.y+player.h>=p[1]&&player.x+player.w>p[0]&&player.x<p[0]+p[2]){player.y=p[1]-player.h;player.vy=0;player.onGround=true}});
      L.hazards.forEach((h,i)=>{const move=Math.sin((frame+i*45)/18)*14;const hazard={x:h[0]+move,y:h[1]-5,w:h[2],h:h[3]+5};if(overlaps(player,hazard))lost=true});
      L.items.forEach((it,i)=>{if(!collected.includes(i)&&overlaps(player,{x:it[0]-11,y:it[1]-12,w:22,h:24})){collected.push(i);updateScore()}});
      if(player.x> L.finish-28){if(collected.length===L.items.length){won=true;$('game-message').textContent='Você conseguiu! Desafio concluído. ♡';$('game-next').hidden=false}else{player.x=L.finish-30;$('game-message').textContent='Ainda faltam lembranças para coletar!'}}
      if(lost){$('game-message').textContent='Você encontrou um obstáculo. Tente novamente!';$('game-next').hidden=true}
    }
    draw();requestAnimationFrame(step)
  }
  function set(k,v){keys[k]=v}
  document.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')set('left',true);if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')set('right',true);if(e.key===' '||e.key==='ArrowUp'||e.key.toLowerCase()==='w')set('jump',true)});
  document.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')set('left',false);if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')set('right',false);if(e.key===' '||e.key==='ArrowUp'||e.key.toLowerCase()==='w')set('jump',false)});
  const hold=(id,k)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();set(k,true);b.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>set(k,false)))};
  hold('left-btn','left');hold('right-btn','right');hold('jump-btn','jump');
  $('game-restart').addEventListener('click',reset);
  $('game-next').addEventListener('click',()=>{if(level<2){level++;reset()}else{$('game-message').textContent='Vocês completaram a aventura! Obrigado por jogar. 💙';level=0;reset()}});
  reset();step();
})();
