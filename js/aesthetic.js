(function(){var g=['❀','♡','✿','·','❁'];for(var i=0;i<16;i++){var s=document.createElement('span');s.className='petal';s.textContent=g[i%g.length];
s.style.left=Math.random()*100+'vw';s.style.fontSize=(10+Math.random()*14)+'px';s.style.animationDuration=(9+Math.random()*10)+'s';
s.style.animationDelay=(-Math.random()*14)+'s';s.style.setProperty('--dx',(Math.random()*120-60)+'px');document.body.appendChild(s);}})();
