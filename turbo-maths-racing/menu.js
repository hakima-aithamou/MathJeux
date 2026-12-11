const front=document.getElementById('front');
const place=(tag,x,y,w,h,cls,label)=>{let e=document.createElement(tag);e.className=cls;e.style.cssText=`left:${x/16.48}%;top:${y/9.28}%;width:${w/16.48}%;height:${h/9.28}%`;if(tag==='button')e.setAttribute('aria-label',label);front.append(e);return e};
const balance=place('div',1362,22,118,54,'counter');const best=place('div',125,55,103,36,'counter');
const note=place('div',570,780,570,34,'notice');
const cards=[];const namesMenu=[['Turbo','Luna','Panda','Foxy','Robo','Dino'],['Kart classique','Éclair rose','Turbo bleu','Buggy jungle','Kart doré','Galaxy']];
for(let t=0;t<2;t++)for(let i=0;i<6;i++){const x=(t?[379,588,787,985,1184,1382]:[390,584,771,960,1147,1335])[i],y=t?563:232;const b=place('button',x,y,t?186:180,t?190:244,'hit cardhit',namesMenu[t][i]);const s=document.createElement('span');b.append(s);b.onclick=()=>{const result=garage.choose(t,i);note.textContent=result;refreshMenu()};cards.push({t,i,b,s});}
function refreshMenu(){const d=garage.snapshot();balance.textContent=d.stars;best.textContent=localStorage.getItem('turboBest')||'0';for(const {t,i,b,s} of cards){const selected=d.selected[t]===i,owned=d.owned[t].includes(i);b.classList.toggle('chosen',selected);s.textContent=selected?'✓ Sélectionné':owned?'Choisir':'⭐ '+garage.price(t,i);s.className=selected?'selected':'';b.setAttribute('aria-pressed',String(selected));} }
function enterRace(){front.hidden=true;document.querySelector('main').hidden=false;if(state==='pause')pause();else if(state!=='loading'&&state!=='play'){state='menu';listeNiveaux();maths()?panel('Défi mathématique',$('message').dataset.regle,'▶ C’est parti !'):panel('🌴 Promenade tropicale','Explore le circuit à ton rythme, sans questions.','▶ C’est parti !',false)}}
function showMenu(){if(state==='play')pause();document.querySelector('main').hidden=true;front.hidden=false;refreshMenu();}
function hit(x,y,w,h,label,fn){const b=place('button',x,y,w,h,'hit',label);b.onclick=fn;return b;}
hit(15,180,250,88,'Accueil',()=>{note.textContent='Choisis ton personnage et ton kart.'});hit(15,282,250,88,'Boutique',()=>{note.textContent='Gagne des étoiles en jouant !'});hit(15,382,250,88,'Récompenses',()=>{note.textContent='+10 ★ par bonne réponse · +5 ★ toutes les 3 de suite · aucune étoile perdue par erreur · +10 ★ en fin de course.'});hit(15,478,250,88,'Scores',()=>{note.textContent='Meilleur score : '+(localStorage.getItem('turboBest')||0)});hit(15,574,250,88,'Paramètres',()=>document.getElementById('menuSettings').showModal());hit(1545,15,85,85,'Paramètres',()=>document.getElementById('menuSettings').showModal());hit(1470,20,60,60,'Comment gagner des étoiles',()=>{note.textContent='Les étoiles se gagnent uniquement en jouant.'});const levelsButton=hit(710,795,380,110,'Niveaux',showLevels);levelsButton.id='openLevels';levelsButton.innerHTML='<span>▶ NIVEAUX</span>'; 
for(const [x,y,t] of [[325,320,0],[1515,320,0],[325,625,1],[1580,625,1]])hit(x,y,45,65,'Parcourir les choix',()=>{const a=cards.filter(c=>c.t===t);const i=a.findIndex(c=>c.b===document.activeElement);a[(i+1)%6].b.focus()});
document.getElementById('returnMenu').onclick=showMenu;document.getElementById('menuSpeed').onchange=e=>$('speed').value=e.target.value;document.getElementById('menuMode').onchange=e=>$('mode').value=e.target.value;document.getElementById('menuSound').onchange=e=>{sound=e.target.checked;$('sound').textContent=sound?'🔊 Sons':'🔇 Muet'};refreshMenu();


const levelsPage=document.getElementById('levelsPage');let chosenCircuit=1;
function showLevels(){front.hidden=true;levelsPage.hidden=false;document.getElementById('levelPlay').focus();}
function chooseLevel(n){chosenCircuit=n;levelsPage.querySelectorAll('[data-level]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.level)===n)));}
levelsPage.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>chooseLevel(Number(b.dataset.level)));
document.getElementById('levelsBack').onclick=()=>{levelsPage.hidden=true;showMenu();levelsButton.focus();};
document.getElementById('levelPlay').onclick=()=>{levelsPage.hidden=true;if(chosenCircuit===2){location.href='circuit2.html';return;}selectCircuit(1,false);enterRace();};

if(location.hash==="#levels"){chooseLevel(2);showLevels();history.replaceState(null,"",location.pathname+location.search);}
