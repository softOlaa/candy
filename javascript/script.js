function createFloating(){
  const symbols=["❤️","🌸","💖","🌹"];
  const el=document.createElement("div");
  el.className="floating";
  el.innerHTML=symbols[Math.floor(Math.random()*symbols.length)];
  el.style.left=Math.random()*100+"vw";
  el.style.animationDuration=(3+Math.random()*5)+"s";
  document.body.appendChild(el);
  setTimeout(()=>{el.remove()},8000);
}
setInterval(createFloating,500);


const noBtn=document.getElementById('noBtn');
noBtn.addEventListener('mouseenter',()=>{
  const x=Math.random()*80+10;
  const y=Math.random()*50+30;
  noBtn.style.position='absolute';
  noBtn.style.left=x+'vw';
  noBtn.style.top=y+'vh';
});
function sayYes(){
  document.getElementById('firstPage').classList.add('hidden');
  document.getElementById('mainPage').classList.remove('hidden');
  document.getElementById('bgMusic').play();
  typeLoveLetter();
}
function typeLoveLetter(){
  const p=document.getElementById('loveText');
  const text=p.innerHTML;
  p.innerHTML='';
  p.style.opacity=1;
  let i=0;
  function type(){
    if(i<text.length){
      p.innerHTML+=text.charAt(i);
      i++;
      setTimeout(type,20);
    }
  }
  type();
}

