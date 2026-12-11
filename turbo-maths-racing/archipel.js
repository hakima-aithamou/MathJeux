/* Independent island scenery, in world coordinates. */
const Archipel=(()=>{
 const islands=Array.from({length:16},(_,i)=>({z:i*300+140,side:i%2?1:-1,offset:5+Math.sin(i*7)*1.8,height:210+100*Math.sin(i*3.7)**2}));
 function sky(){const s=g.createLinearGradient(0,0,0,HY);s.addColorStop(0,'#238bdc');s.addColorStop(1,'#d6f6ff');g.fillStyle=s;g.fillRect(0,0,W,HY);const sea=g.createLinearGradient(0,HY,0,H);sea.addColorStop(0,'#52c5df');sea.addColorStop(1,'#075f9e');g.fillStyle=sea;g.fillRect(0,HY,W,H-HY);for(let i=0;i<7;i++){const x=mod(i*217-bend(pos)*.3,1500)-150,y=55+i%3*37;g.fillStyle='#ffffffb0';g.beginPath();g.ellipse(x,y,85,14,0,0,7);g.ellipse(x+25,y-12,43,20,0,0,7);g.fill();}}
 function mountain(o,d){const p=project(d,o.side*o.offset),w=190*p.t*3,h=o.height*p.t*3;const x=p.x,y=p.y+50*p.t;const pts=[{x:x-w,y},{x:x-w*.8,y:y-h*.38},{x:x-w*.35,y:y-h*.88},{x:x+w*.12,y:y-h},{x:x+w*.65,y:y-h*.57},{x:x+w,y}];polygon(pts,'#d6ded6');polygon([pts[1],pts[2],pts[3],{x:x-w*.05,y:y-h*.35},pts[0]],'#a1b2ae');polygon([pts[3],pts[4],pts[5],{x:x+w*.12,y:y-h*.22}], '#859b99');polygon([pts[1],pts[2],pts[3],pts[4],{x:x+w*.3,y:y-h*.49},{x:x-w*.25,y:y-h*.57}], '#398d48');if(o.side<0){polygon([{x:x+w*.12,y:y-h*.65},{x:x+w*.24,y:y-h*.59},{x:x+w*.3,y},{x:x+w*.08,y}], '#baf6ff');}g.fillStyle='#a5f8ed';g.beginPath();g.ellipse(x,y,w,Math.max(1,w*.08),0,0,7);g.fill();}
 function background(){sky();for(const v of islands.map(o=>({o,d:mod(o.z-pos,LOOP)})).filter(v=>v.d>35&&v.d<FAR).sort((a,b)=>b.d-a.d))mountain(v.o,v.d);}
 return {background};
})();
