const D=2522520; const den={8:40,9:36,10:36,11:12,12:12,13:12};const g=(k,t)=>k===8?(t-1)*(t-2)*(t-4)*(t-5):k<=10?-(t-2)*(t-3)*(t-6):(t-3)*(t-4);
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c;}return a<0?-a:a};const frac=(n,d)=>{let h=gcd(n,d);return n/h+"/"+d/h}; const pop=x=>{let n=0;while(x){n++;x&=x-1;}return n};
const wall=(E)=>[...new Set([0,D,...[...new Set(E.flatMap(a=>E.map(b=>Math.abs(a-b))))].filter(x=>x).flatMap(i=>Array.from({length:7*i-1},(_,j)=>D*(j+1)/(7*i)))])].sort((a,b)=>a-b);
function calc(E,k=E.length){let W=wall(E),P=Array(8).fill(0),bad=0,limP=0,limL=0,limGap=0n;for(let i=1;i<W.length;i++){let a=W[i-1],b=W[i],m=a+b,len=b-a,phase=E.map(e=>((e*m)%(2*D)+2*D)%(2*D)),mask=0;for(let x of phase) mask|=1<<Math.floor(7*x/(2*D));let t=7-pop(mask);P[t]+=len;let X=phase.sort((a,b)=>a-b),G=X.map((x,j)=>(j===X.length-1?X[0]+2*D:X[j+1])-x),large=G.filter(x=>7*x>2*D);if(large.length)bad+=len;let z=large.length===0?2*D:large.length===1?Math.max(0,4*D/7-large[0]):0;limGap+=BigInt(len)*BigInt(z);if(t===0)limP+=7*len;else if(t===1)limP+=len;limL+=len*((7-t)*g(k,t)+(t? t*g(k,t-1):0))}
let L=P.reduce((a,v,t)=>a+v*g(k,t),0);return{P,L,bad,limP,limL,limGap:limGap.toString()}}
const W=wall(Array.from({length:14},(_,i)=>i)),T=2*D/7;
const cells=W.slice(1).map((b,i)=>{let a=W[i],m=a+b,phase=Array.from({length:14},(_,e)=>e*m%(2*D)),s=phase.map(x=>Math.floor(x/T)),r=phase.map(x=>T-x%T),order=Array.from({length:14},(_,e)=>e).sort((a,b)=>r[a]-r[b]);return {len:b-a,s,r,order}});
function sym(E,k=E.length){let P=Array(7).fill(0),sum=0,mask=E.reduce((s,e)=>s|(1<<e),0),counts=Array(7).fill(0);for(let {len,s,r,order} of cells){counts.fill(0);let hits=0,last=0;for(let e of E){if(counts[s[e]]++===0)hits++}for(let e of order){if(!(mask>>e&1))continue;P[7-hits]+=len*(r[e]-last);last=r[e];if(--counts[s[e]]===0)hits--;if(counts[(s[e]+1)%7]++===0)hits++}P[7-hits]+=len*(T-last)}
return {P,L:P.reduce((a,v,t)=>a+v*g(k,t),0)}}
function symDirect(E,k=E.length){let P=Array(7).fill(0),W=wall(E);for(let i=1;i<W.length;i++){let a=W[i-1],b=W[i],m=a+b,phase=E.map(e=>e*m%(2*D)),Ys=[...new Set([0,2*D,...phase.flatMap(x=>Array.from({length:7},(_,j)=>(j*T-x+2*D)%(2*D)))])].sort((a,b)=>a-b);for(let j=1;j<Ys.length;j++){let u=Ys[j-1],v=Ys[j],mask=0;for(let x of phase)mask|=1<<Math.floor(((2*x+u+v)%(4*D))/(2*T));P[7-pop(mask)]+=(b-a)*(v-u)}}return P}
const expected=[[8,"2633/7350",256,256,64,["839227/5045040","2633/7350"],1],[9,"26083/52920",432,432,32,["94112/315315","26083/52920"],1],[10,"45253/79380",400,240,16,["288875/756756","45253/79380"],1],[11,"12073/17640",220,132,8,["4397773/7567560","12049/17640"],1],[12,"688/945",72,72,4,["36147/56056","118781/166320"],1],[13,"1037591/1375920",13,13,2,["5341307/7567560","871879/1164240"],1]];
const expectedSym=[[8,"372/1225","397/1470",1,0],[9,"1153/2520","747/1960",1,0],[10,"4243/7938","589/1260",1,0],[11,"23531/35280","247/441",1,1],[12,"272791/388080","29753/48510",2,2],[13,"141773/194040","126491/194040",1,0]];
function assert(a,msg){if(!a)throw Error(msg)}
let n=0;
for(let [k,exp,exFull,exAff,exProfile,exactRange,exCount] of expected){
 let A=Array.from({length:k},(_,i)=>i),ap=calc(A),aps=sym(A),apkey=A.reduce((s,e)=>s+(1<<(2*(e%7))),0),orbit=new Set();
 for(let a=1;a<7;a++)for(let b=0;b<7;b++)orbit.add(A.reduce((s,e)=>s+(1<<(2*((a*e+b)%7))),0));
 let full=0,aff=0,profile=0,low=Infinity,high=-Infinity,best=-Infinity,ties=0,sbest=-Infinity,pm=-Infinity,sties=0,beat=0;
 for(let m=0;m<8192;m++){
  if(pop(m)!==k-1)continue;
  let E=[0,...Array.from({length:13},(_,i)=>i+1).filter((x,i)=>m>>i&1)],r=calc(E),s=sym(E),p=E.reduce((v,e)=>v+(1<<(2*(e%7))),0);
  n++;if(pop(E.reduce((v,e)=>v|(1<<(e%7)),0))===7)full++;
  if(orbit.has(p))aff++;
  if(p===apkey){profile++;low=Math.min(low,r.L);high=Math.max(high,r.L)}
  if(r.L>best){best=r.L;ties=1}else if(r.L===best)ties++;
  if(s.L>sbest){sbest=s.L;sties=1}else if(s.L===sbest)sties++;
  pm=Math.max(pm,s.P[0]);if(s.L>aps.L)beat++;
 }
 const arow=[k,frac(best,D*den[k]),full,aff,profile,[frac(low,D*den[k]),frac(high,D*den[k])],ties];
 const srow=[k,frac(sbest,D*T*den[k]),frac(pm,D*T),sties,beat];
 console.log(arow,srow);
 assert(JSON.stringify(arow)===JSON.stringify([k,exp,exFull,exAff,exProfile,exactRange,exCount]),"anchored");
 assert(JSON.stringify(srow)===JSON.stringify(expectedSym[k-8]),"symmetrized");
}
console.log("bounded shapes",n);
let dc=0;for(let E of [[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7],[0,1,2,3,4,7,9,12],[0,2,3,8,9,11,12,13],[0,3,7,8,9,11,12,13],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7,8],[0,1,2,3,4,5,6,7,8],[0,1,3,4,8,9,10,11,13],[0,1,2,5,8,10,11,12,13],[0,1,2,7,8,10,11,12,13],[0,1,2,3,4,5,6,7,8],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,5,8,9,10,12,13],[0,1,2,3,5,8,10,11,12,13],[0,1,2,3,7,8,9,11,12,13],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9,10],[0,2,3,4,5,6,7,8,9,10,12],[0,1,2,3,4,5,9,10,11,12,13],[0,1,2,3,5,8,9,10,11,12,13],[0,1,2,3,7,8,9,10,11,12,13],[0,1,2,3,4,5,6,7,8,10,12],[0,1,2,3,4,5,6,7,8,9,10,11],[0,1,2,3,4,5,6,7,8,9,10,12],[0,1,2,3,4,5,8,9,10,11,12,13],[0,1,2,3,4,5,8,9,10,11,12,13],[0,1,2,3,4,7,8,9,10,11,12,13],[0,1,2,3,4,5,6,7,8,9,10,12],[0,1,2,3,4,5,6,7,8,9,10,11,12],[0,1,2,3,4,5,6,7,8,9,10,11,12],[0,1,2,3,4,5,6,8,9,10,11,12,13],[0,1,2,3,4,5,6,8,9,10,11,12,13],[0,1,2,3,4,5,7,8,9,10,11,12,13],[0,1,2,3,4,5,6,7,8,9,10,12,13]]){let a=sym(E).P,b=symDirect(E);for(let t=0;t<7;t++){assert(a[t]*7===b[t],"direct sweep");dc++}}
console.log("full-circle direct histogram checks",dc);
console.log("AP / one-far limit");
for(let k=8;k<=13;k++){let A=Array.from({length:k},(_,i)=>i),a=calc(A),b=calc(A.slice(0,-1),k),minus=calc(A.map(e=>e-1)),w=wall(A.slice(0,-1)).length-1,delta=(7*a.L-b.limL)/(7*D*den[k]);console.log(k,frac(a.P[0],D),frac(a.L,D*den[k]),frac(minus.P[0],D),frac(minus.L,D*den[k]),frac(b.limP,7*D),frac(b.limL,7*D*den[k]),frac(Number(b.limGap),2*D*D),w,Math.floor(w/(4*delta))+1)}
{
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a},lcm=(a,b)=>a/gcd(a,b)*b;
const j=r=>{r=((r%7)+7)%7;return r*(2*r-7)*(r-7)};
function Q(d,e,z){let h=[-e,d+e,-d],s=0;for(let m=0;m<8;m++){let r=z,n=0;for(let i=0;i<3;i++)if(m>>i&1){n++;r+=h[i]}s+=(n%2?-1:1)*j(r)}return s}
function direct(d,e){const D=lcm(lcm(7*d,7*e),7*(d+e)),T=2*D/7, W=[...new Set([0,D,...[d,e,d+e].flatMap(i=>Array.from({length:7*i-1},(_,j)=>D*(j+1)/(7*i)))])].sort((a,b)=>a-b),P=Array(343).fill(0);for(let k=1;k<W.length;k++){let a=W[k-1],b=W[k],m=a+b,pos=[0,d*m%(2*D),(d+e)*m%(2*D)],ys=[...new Set([0,2*D,...pos.flatMap(x=>Array.from({length:7},(_,i)=>(i*T-x+2*D)%(2*D)))])].sort((a,b)=>a-b);for(let i=1;i<ys.length;i++){let u=ys[i-1],v=ys[i],z=pos.map(x=>Math.floor(((2*x+u+v)%(4*D))/(2*T)));P[z[0]*49+z[1]*7+z[2]]+=(b-a)*(v-u)}}return {D,P}}

let checks=0,modZero=0;
for(let d=1;d<=20;d++)for(let e=1;e<=20;e++){
 let {D,P}=direct(d,e),g=gcd(d,e),a=d/g,b=e/g,prod=a*b*(a+b),d0=BigInt(2*D*D),en=BigInt(12*343*prod),iid=true;
 for(let s=0;s<7;s++)for(let t=0;t<7;t++)for(let u=0;u<7;u++){
 let z=-b*s+(a+b)*t-a*u,q=Q(a,b,z),num=BigInt(12*prod+q),pp=BigInt(P[49*s+7*t+u]);
 assert(pp*en===num*d0,"triple exact cell");if(q!==0)iid=false;checks++;
 }
 assert(iid===(prod%7===0),"iid criterion");if(iid)modZero++;
}
let norms=new Set();for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if((a+b)%7){let q=Array.from({length:7},(_,z)=>Q(a,b,z));norms.add(q.reduce((a,b)=>a+Math.abs(b),0))}
console.log("triple named cell checks",checks,"iid rows",modZero,"norms",Array.from(norms).sort((a,b)=>a-b));
}
