# Transfer 3193 — exact full-window and damped L_y census
Source Klein S95 b4971d161fb205fe83fb63bd1577ed0c080f97d6; actual 04-computation/ly_full_window_census_klein.py was floating scan with exact top-eight confirmation (not an exhaustive exact proof). Replace all rows by exact integer computation. For each t, track the set of occupied sectors of frac(e t), e∈E including 0. If m of six nonzero sectors are missing, the number of r-subsets A avoided is binom(m,r). All moments evaluated together from a single cell mask. Endpoints j/(7e) lie on D=5045040 lattice for e≤16; 560 cells. No approximation, no need to select floating candidates. Functionals are scaled by 90 and 630 for damped. All comparisons are integers <2^53. Results:
[{"k":8,"s":16,"D":5045040,"cells":560,"count":11440,"ov":0,"max":[2633,7350],"damp":[20698,46305],"ar":[[1,2,3,4,5,6,7],[2,4,6,8,10,12,14]],"ad":[[1,2,3,4,5,6,7],[2,4,6,8,10,12,14]]},{"k":9,"s":15,"D":5045040,"cells":560,"count":6435,"ov":0,"max":[26083,52920],"damp":[923,1764],"ar":[[1,2,3,4,5,6,7,8]],"ad":[[1,2,3,4,5,6,7,8]]}]
[{"k":10,"s":14,"ct":2002,"ov":0,"max":[45253,79380],"damp":[23347,35280],"av":[[1,2,3,4,5,6,7,8,9]],"ad":[[2,4,5,6,7,8,10,12,14]]},{"k":11,"s":13,"ct":286,"ov":0,"max":[12073,17640],"damp":[12407,17640],"av":[[1,2,3,4,5,6,7,8,10,12]],"ad":[[1,2,3,4,5,6,7,8,10,12]]},{"k":12,"s":12,"ct":12,"ov":0,"max":[688,945],"damp":[6868,9261],"av":[[1,2,3,4,5,6,7,8,9,10,12]],"ad":[[1,2,3,4,5,6,7,8,9,10,12]]}]
For k13 spread12, only consecutive set; exact L_y=871879/1164240<1.
The k8/9 maxima agree with archive, now every row checked exactly. Extend to k10 spread14, k11 spread13, k12 spread12 and k13 minimal spread12; no over-cap. This does not resolve arbitrary spread, nor the renormalization tower. Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a, D=5045040;
let b=new Set([0,D]);for(let a=1;a<=16;a++)for(let j=0;j<=7*a;j++)b.add(j*D/(7*a));
let x=[...b].sort((a,b)=>a-b),cells=x.slice(0,-1).map((v,i)=>[x[i+1]-v,Array.from({length:17},(_,e)=>1<<(Math.floor((v+x[i+1])*7*e/(2*D))%7))]);
let pop=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length), C=(n,k)=>k>n?0:k===0?1:C(n-1,k-1)*n/k;
let dual={8:[-90,90,-81,54],9:[-65,40,-15],10:[-65,40,-15],11:[-45,15],12:[-45,15],13:[-45,15]}, cap={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[78,91],13:[1,1]};
for(let k=8;k<=13;k++){let s=Math.max(k-1,24-k),ct=0,over=0,mx=-Infinity,md=-Infinity;
let w=Array.from({length:7},(_,m)=>dual[k].reduce((a,y,j)=>a+y*C(m,j+1),0));
let v=Array.from({length:7},(_,m)=>(dual[k+1]??[]).reduce((a,y,j)=>a+y*(6-j)*C(m,j+1),0));
function go(i,L){if(L.length===k-1){let u=90*D,t=630*D;ct++;for(let [len,r]of cells){let mask=1;for(let e of L)mask|=r[e];let m=7-pop[mask];u+=len*w[m];t+=len*v[m]}if(u*cap[k][1]>cap[k][0]*90*D)over++;mx=Math.max(mx,u);md=Math.max(md,t);return}
for(let e=i;e<=s-(k-2-L.length);e++){L.push(e);go(e+1,L);L.pop()}}go(1,[]);let f=(a,b)=>[a/gcd(a,b),b/gcd(a,b)];console.log(k,s,ct,over,f(mx,90*D),f(md,630*D));}
```
