(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const messageEl = document.getElementById('game-message');
  const startBtn = document.getElementById('start-button');
  const pauseBtn = document.getElementById('pause-button');
  const restartBtn = document.getElementById('restart-button');
  const cell = 20, cols = canvas.width / cell, rows = canvas.height / cell;
  let snake, food, direction, nextDirection, score, timer, running = false, over = false;
  const initialSnake = () => [{x:6,y:9},{x:5,y:9},{x:4,y:9}];
  function reset() { clearInterval(timer); snake=initialSnake(); direction={x:1,y:0}; nextDirection={x:1,y:0}; score=0; running=false; over=false; scoreEl.textContent='000'; food=randomFood(); messageEl.textContent='Press start when you’re ready.'; draw(); }
  function randomFood(){let p;do{p={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)}}while(snake.some(s=>s.x===p.x&&s.y===p.y));return p}
  function draw(){ctx.fillStyle='#10110f';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#1b1c18';ctx.lineWidth=1;for(let x=0;x<=cols;x++){ctx.beginPath();ctx.moveTo(x*cell,0);ctx.lineTo(x*cell,canvas.height);ctx.stroke()}for(let y=0;y<=rows;y++){ctx.beginPath();ctx.moveTo(0,y*cell);ctx.lineTo(canvas.width,y*cell);ctx.stroke()}ctx.fillStyle='#d8ff52';ctx.beginPath();ctx.arc(food.x*cell+cell/2,food.y*cell+cell/2,cell*.31,0,Math.PI*2);ctx.fill();snake.forEach((part,i)=>{ctx.fillStyle=i===0?'#eaffaa':'#9ab936';ctx.beginPath();ctx.roundRect(part.x*cell+2,part.y*cell+2,cell-4,cell-4,5);ctx.fill()})}
  function tick(){direction=nextDirection;const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||snake.some((p,i)=>i>0&&p.x===head.x&&p.y===head.y)){clearInterval(timer);running=false;over=true;messageEl.textContent=`Game over — score ${score}. Press restart to play again.`;return}snake.unshift(head);if(head.x===food.x&&head.y===food.y){score++;scoreEl.textContent=String(score).padStart(3,'0');food=randomFood()}else snake.pop();draw()}
  function start(){if(over)return;if(running)return;running=true;messageEl.textContent='Nice and steady. Keep going.';timer=setInterval(tick,125)}
  function pause(){if(!running)return;clearInterval(timer);running=false;messageEl.textContent='Paused. Press start to continue.'}
  function turn(x,y){if(x!==-direction.x||y!==-direction.y)nextDirection={x,y}}
  window.addEventListener('keydown',e=>{const map={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};const key=e.key.length===1?e.key.toLowerCase():e.key;if(map[key]){e.preventDefault();turn(...map[key])}if(e.code==='Space'){e.preventDefault();running?pause():start()}});
  let touchX=0,touchY=0;canvas.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});canvas.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;if(Math.abs(dx)>Math.abs(dy))turn(dx>0?1:-1,0);else turn(0,dy>0?1:-1);if(!running&&!over)start()},{passive:true});
  startBtn.addEventListener('click',start);pauseBtn.addEventListener('click',pause);restartBtn.addEventListener('click',reset);reset();
})();
