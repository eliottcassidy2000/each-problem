# Degree six arc-phase census: 3,697 phases, Paley sign at 13, same infinite decimal survivors

Source [degree-five 135-phase census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md). Extend its cubic-wrap and prime bound to degree d=6. S_d consists of anchored rational Newton phases f(j) with circle norm <=3/25 for every integer j, as in the source. Rationality and primary reduction are the inherited premises. This is a finite exact computer certificate, not an analytical no-census theorem.

The cubic-wrap bound gives t<=2 at p=2, t<=1 at p=3,5 and all larger primes. The inherited denominator bound a<=t+floor((d-1)/(p-1)) now permits q=128,27,25 at p=2,3,5 respectively, and q=p otherwise. For p>6, Weil's additive-character bound is 5 sqrt(p); the real part bound p cos(6pi/25)>p/sqrt(2) excludes p>=50. Thus all potentially active larger primes are 7,11,13,17,19,23,29,31,37,41,43,47.

Exact cyclic differences and Newton scans give the following table (including the zero phase):
| q | candidates | admitted |
|---|---:|---:|
|128|29791|31|
|27|49|49|
|25|2401|99|
|7|1|1|
|11|729|3|
|13|729|3|
|17,19,23|15625 each|1 each|
|29,31|117649 each|1 each|
|37,41|531441 each|1 each|
|43,47|1771561 each|1 each|

In particular the 13-prime part is now active, with the two Legendre phases ±j^6/13. This is the quadratic-character row of the Paley graph (q≡1 mod4), as opposed to the already active directed Paley(11) sign at the previous degree. At q=128 the actual 31 tapes all have shape (0,a,0,b)/128 for a∈[-15,15], where b=a if a even and b=a−16 sign(a) otherwise (choose the unique odd residue congruent to a mod16 with opposite sign). At q=27 all (0,a,b)/27 with a,b∈[-3,3] work. At q=25 the 99 tapes are exactly the pointwise permitted lifts of reduced quadratics vanishing at zero; alternatively simply apply seven cyclic differences, as the replay does.

For mixed parts, the CRT independently chooses each input residue modulo its p-power period, including zero for every other part. Hence each primary part is in the permitted arc. The entire sum is in the arc iff the sum of positive maxima and sum of magnitudes of negative minima are each <=3/25. This necessity does **not** need a bound on the total of all candidate primary magnitudes: if a sum of positive maxima exceeds 3/25, take the shortest prefix of those maxima exceeding the threshold, putting all other parts at zero. Each summand <=3/25, so this prefix lies in (3/25,6/25] and cannot wrap back into the arc. Likewise for negative minima. Sufficiency is immediate. This closes the extra-primary wrap issue at degree six.

The exact resulting support histogram, written by primary modulus, is
none 1; 128 30; 27 48; 25 98; 11 2; 13 2;
128+27 500; 128+25 440; 128+11 4; 128+13 8;
27+25 788; 27+13 16; 25+13 4;
128+27+25 1732; 128+27+13 24. Every other support has zero. Total **3697**.

Decimal multiplication: exactly 21 of these phases remain in the arc after one step, 13 after two, 11 after three. Those last 11 are precisely the source's degree-five infinite survivors: all nine (0,a,b)/9 with a,b∈{-1,0,1}, and the two nonzero ±Legendre/11 phases. They remain forever since multiplication by 10 fixes the 3-primary part and negates the 11-primary part. The newly active Legendre/13 fails immediately (10/13 is -3/13 modulo one). Therefore the enlarged phase inventory supplies no additional infinite decimal survivor. The source's J-seam unipotent argument continues to exclude all nonzero phases of this final survivor set.

## Exact replay
```javascript
function periodic(d,q,T){
 let A=Array.from({length:q},(_,i)=>i).filter(i=>25*Math.min(i,q-i)<=3*q),out=[],n=0,v=[0];
 function dfs(){if(v.length===T){n++;let row=v.slice();
 for(let k=0;k<=d;k++)row=row.map((x,i)=>(row[(i+1)%T]-x+q)%q);
 if(row.every(x=>x===0))out.push(v.map(x=>2*x>q?x-q:x));return}
 for(let x of A){v.push(x);dfs();v.pop()}}dfs();return {q,n,out};
}
function coeffScan(d,q){
 let A=Array.from({length:q},(_,i)=>i).filter(i=>25*Math.min(i,q-i)<=3*q),out=[],n=0,v=[];
 function dfs(){if(v.length===d){n++;let row=[0,...v],c=[];
 while(row.length>1){row=row.slice(1).map((x,i)=>(x-row[i]+q)%q);c.push(row[0])}
 let s=[0,...c],vals=[];for(let j=0;j<q;j++){
 if(25*Math.min(s[0],q-s[0])>3*q)return;vals.push(s[0]);
 for(let i=0;i<d;i++)s[i]=(s[i]+s[i+1])%q}
 if(s[0]===0&&c.every((x,i)=>s[i+1]===x))out.push(vals.map(x=>2*x>q?x-q:x));return}
 for(let x of A){v.push(x);dfs();v.pop()}}dfs();return {q,n,out};
}
let all=[periodic(6,128,4),periodic(6,27,3),periodic(6,25,5),
 ...[7,11,13,17,19,23,29,31,37,41,43,47].map(q=>coeffScan(6,q))];
console.log(all.map(x=>[x.q,x.n,x.out.length]));
let ps=all.filter(x=>x.out.length>1),Q=ps.reduce((a,x)=>a*x.q,1),survivors=[],by={};
function dfs(i,hi,lo,vs){
 if(i===ps.length){let supp=vs.map((v,j)=>v.some(Boolean)?ps[j].q:0).filter(Boolean).join(",")||"none";
 by[supp]=(by[supp]||0)+1;survivors.push(vs.slice());return}
 for(let v of ps[i].out){let h=hi+Math.max(...v)*(Q/ps[i].q),l=lo+Math.min(...v)*(Q/ps[i].q);
 if(25*Math.max(h,-l)<=3*Q){vs.push(v);dfs(i+1,h,l,vs);vs.pop()}}
}
dfs(0,0,0,[]);console.log(survivors.length,by);
function valid(v){let hi=0,lo=0;
 for(let i=0;i<v.length;i++){let q=ps[i].q,a=v[i].map(x=>{let t=(x%q+q)%q;return 2*t>q?t-q:t});
 hi+=Math.max(...a)*(Q/q);lo+=Math.min(...a)*(Q/q)}
 return 25*Math.max(hi,-lo)<=3*Q}
let rest=survivors;for(let j=1;j<=3;j++){
 rest=rest.filter(v=>valid(v.map((a,i)=>a.map(x=>x*10**j%ps[i].q))));
 console.log(j,rest.length)}
```

Three archive lenses: [Paley/Legendre Seidel trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64), [prime-power quadratic phases](https://github.com/eliottcassidy2000/math/commit/55d7b74f3417f8658b67c6432cacf0f1b24178bc), [golden clock and Legendre transport](https://github.com/eliottcassidy2000/math/commit/f38a9fb64a372a0340dfac241c3d1d4b951f5ac7). Weil's [Paley elliptic torsion row](https://github.com/eliottcassidy2000/each-problem/commit/9e8bca723aed44f91a24f746333cb009e6f67ca4) also distinguishes the 1 mod4 unsigned graph regime from the 3 mod4 signed tournament. Here the Paley(13) phase is a genuine new degree-six polynomial, but not a new surviving decimal clock. No pi-specific conclusion.
