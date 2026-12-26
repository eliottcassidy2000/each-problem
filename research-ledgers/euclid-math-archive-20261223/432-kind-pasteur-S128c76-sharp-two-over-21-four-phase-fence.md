# Transfer432 — sharp all-offset four-phase bound 2/21, equality only arithmetic

Frozen final-index4143 [S128c76/THM-1148](https://github.com/eliottcassidy2000/math/commit/2b4655805a187c7d4e9fa0e20defa2ea2d188de1) claimed the sharp maximum based on a bounded grid. We prove it over the entire infinite integer family by reducing to a finite exact bank, not truncating the offset height.

Theorem: for E={0,x,y,B}, 0<x<y<B positive integers, the phase mass where the largest circular gap of E*t mod1 is at most 2/7 is ≤2/21, equality iff E is proportional to {0,1,2,3}.

Use [431](https://github.com/eliottcassidy2000/each-problem/commit/72c1e4e4049dc5a69675fd07bfd4655aefc47024), which gives a three-way necessary opposite matching split for B≠x+y. Its central-central pair overlap bound is ≤1/21 for any distinct pair p,q; for reduced pair product pq≥100 the sharper Fourier bound is ≤1/49+1/(3pq)≤1/49+1/300. Therefore if at most one of the three matching ratios has reduced product <100, the total is at most 1/21+2/49+2/300 <2/21, strictly. Any possible equality or larger mass needs two small ratios, not merely small absolute offsets.

Write the three ratios x/(B−y), y/(B−x), B/(y−x). Each prescribed reduced rational p/q yields one homogeneous linear equation in (x,y,B). Any two are independent: their coefficient vectors are (q,p,−p), (p,q,−p), (p,−p,q) respectively (using the corresponding ratio in each). The last has a distinct sign pattern. For the first two, proportional consistency with nonzero B would require both ratios to be 1, i.e. B=x+y, excluded here. Thus their common line gives at most one primitive ordered triple; calculate the cross product and divide by gcd. Enumerating every ordered small ratio p/q (354 ratios with pq<100, p≠q), and every pair of matching positions, yields 120214 primitive nonadditive triples, maximum span 9801. At each, sum the three exact pair-overlap values for products<100 and the safe Fourier bound for the others. Exact integer comparison with 2/21 eliminates all but 54 candidates (maximum span88). Direct exact continuum clipping shows all 54 strictly BELOW 2/21.

In the additive case B=x+y the two-event matching bound of [431] is ≤4/49+4/(3pq), with p,q the reduced x,y. This is strictly below 2/21 when pq>98. The remaining 175 coprime ordered p<q with pq≤98 are exactly clipped; equality only (1,2), all others strictly below. At (1,2) the four points are consecutive multiples, whose mass is exactly2/21 by [429](https://github.com/eliottcassidy2000/each-problem/commit/20c8ee6c6a4d175158050f7ac4459ae5486a3d52) or direct piecewise-linear phase gaps. Scaling E by any positive integer preserves the circle measure. This completes the finite-reduction proof and equality classification.

Strengthened physical result: since core mass 31807/194040 minus 2/21 equals 13327/194040, the eroded-window proof of [431] now gives strict safety for any eight-of-twelve core, ANY four clustered offsets span B, any last w>a+B, if a>(24B+52)*194040/13327. This is still a high-cluster condition, not the unrestricted LRC conjecture.

Replay (all linear ratio arithmetic uses exact integers within JS safe range; comparisons use BigInt. Clipping uses BigInt common denominators. The assertions in final bank exclude every possible nonadditive equality and every larger mass):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let R=[];for(let p=1;p<100;p++)for(let q=1;p*q<100;q++)if(p!==q&&gcd(p,q)===1)R.push([p,q]);let C=new Map();
function cross(x,y){return [x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]]}
let eq=(i,p,q)=>i===0?[q,p,-p]:i===1?[p,q,-p]:[p,-p,q]; // q*x=p*(B-y), q*y=p*(B-x), q*B=p*(y-x)
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let [p,q] of R)for(let [s,t] of R){let z=cross(eq(i,p,q),eq(j,s,t));if(z[2]<0)z=z.map(x=>-x);if(!(0<z[0]&&z[0]<z[1]&&z[1]<z[2])||z[0]+z[1]===z[2])continue;let g=gcd(gcd(...z.slice(0,2)),z[2]);z=z.map(x=>x/g);C.set(z.join(),z)}
function overlap(p,q){let g=gcd(p,q);p/=g;q/=g;if(p*q>=100)return [3*p*q+49,147*p*q]; // 1/49 +1/(3pq)
let D=7*p*q,B=[0,D];for(let a of [p,q])for(let j=0;j<a;j++)B.push((7*j+3)*D/(7*a),(7*j+4)*D/(7*a));B=[...new Set(B)].sort((a,b)=>a-b);let m=0;for(let i=1;i<B.length;i++){let t=B[i-1]+B[i];if([p,q].every(v=>{let z=t*v%(2*D);return 7*z>=6*D&&7*z<=8*D}))m+=B[i]-B[i-1]}return [m,D]}
let cache=new Map(),q=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;if(a>b)[a,b]=[b,a];let k=a+','+b;if(!cache.has(k))cache.set(k,overlap(a,b));return cache.get(k)};
let survivors=[];for(let [x,y,B] of C.values()){let V=[q(x,B-y),q(y,B-x),q(B,y-x)];let Q=V.map(v=>v.map(BigInt)), N=Q[0][0]*Q[1][1]*Q[2][1]+Q[1][0]*Q[0][1]*Q[2][1]+Q[2][0]*Q[0][1]*Q[1][1],D=Q[0][1]*Q[1][1]*Q[2][1];if(21n*N>=2n*D)survivors.push([x,y,B])}
console.log(R.length,C.size,survivors.length);
function mass(a,b,c){let e=[0n,BigInt(a),BigInt(b),BigInt(c)],d=[];for(let j=1;j<4;j++)for(let i=0;i<j;i++)d.push(e[j]-e[i]);let D=7n*d.reduce((x,y)=>x/gcd(x,y)*y,1n),B=new Set([0n,D]);for(let v of d){let h=D/(7n*v);for(let j=0n;j<v;j++)for(let s of [0n,2n,5n])B.add((7n*j+s)*h)}let S=[...B].sort((x,y)=>x<y?-1:1),num=0n;for(let i=1;i<S.length;i++){let x=S[i-1]+S[i],P=e.map(v=>v*x%(2n*D)).sort((x,y)=>x<y?-1:1),G=2n*D-P[3];for(let k=1;k<4;k++)if(P[k]-P[k-1]>G)G=P[k]-P[k-1];if(7n*G<=4n*D)num+=S[i]-S[i-1]}let g=gcd(num,D);return [num/g,D/g]}
let best=[0n,1n],hits=[],par=0,non=0;for(let v of survivors){let [x,y,B]=v,q=mass(x,y,B);if(21n*q[0]>=2n*q[1])throw Error([x,y,B,...q]);non++}for(let p=1;p<98;p++)for(let q=p+1;p*q<=98;q++){if(gcd(BigInt(p),BigInt(q))!==1n)continue;let m=mass(p,q,p+q);if(21n*m[0]>2n*m[1])throw Error([p,q,...m]);if(21n*m[0]===2n*m[1])hits.push([p,q]);par++}console.log(non,par,hits)
```
