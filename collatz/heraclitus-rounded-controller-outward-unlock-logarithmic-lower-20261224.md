# Rounded controller: outward unlocking, finite-cap entropy gap, logarithmic lower excursion

This extends the inward reset in [Kaczynski/Neményi's local unlocking](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc). The newly reported [rounded endpoint-return growth 3](https://github.com/eliottcassidy2000/each-problem/commit/9191470d79b3557d1bb0490563de41325ed374dc) uses a separate first-hit smoothing argument and imported Shmerkin theorem. Here all arguments are elementary and apply to every carry, not necessarily one satisfying the physical root constraints.

## Exact outward unlocking

Use the signed rounded controller: q=3^max(s,0), d=3^max(-s,0), v=(qe+B)d mod 4, j=(0,1,1,2)_v, C=(0,1,2,5)_v; e in {0,1,2}, t=s+j-1. For nonnegative s,t, B'=(3^j B+C-3^t e)/4; on the negative chart B'=(3B+C3^(-t)-e)/4. The neutral step j=1 stays in the same chart. At zero either extreme is an outward step and at least one is present.

Proposition. At any nonzero s, either prescribed extreme j=0 or j=2 is attainable in at most 2+floor(v2(|s|)/2) moves, all earlier moves neutral.

Proof. If the desired class v=0 or v=3 is available, take it immediately. Otherwise both neutral classes v=1,2 are present because the three inputs occupy three distinct mod-4 classes. Let epsilon=e(v=2)-e(v=1), a difference of two digits. Since 3^|s| is odd, epsilon≡3^|s| mod 4; among {-2,-1,1,2}, this forces epsilon=+1 for even n=|s| and -1 for odd n. The two neutral carries differ by (1-3^n epsilon)/4 on the positive chart and (3^n-epsilon)/4 on the negative chart. Their absolute difference is (3^n-1)/4 for even n and (3^n+1)/4 for odd n. Its 2-adic valuation is v2(n) for even n (by elementary factorization/LTE), and zero for odd n. If both successor carries still miss the same desired extreme, their residues modulo 4 coincide: the single omitted digit class determines the carry residue uniquely. Thus a common neutral digit can be taken on both, multiplying their difference by 3/4 and reducing its valuation by exactly two. After at most floor(v2(n)/2) such extra neutral steps, both branches cannot remain blocked, since their difference is no longer divisible by four. Append the desired extreme to one of the branches. QED.

Taking the outward extreme (j=2 for s>0, j=0 for s<0) never crosses zero. From any |s|≤M, escape to |s|=M+1 in at most
D_M=1+2M+sum_{k≥1} floor(M/4^k) ≤ 1+7M/3.
The identity follows by summing floor(v2(n)/2) for n=1,...,M. For M=0, D_0=1.

## A finite cap necessarily loses entropy

Under independent uniform ternary digits, conditional on any current state in the cap, the probability of exiting in the next D_M steps is at least 3^(-D_M): one prescribed initial word, with the remaining digits arbitrary, suffices. Iterating conditional bounds yields

Pr(max_{t≤R}|s_t|≤M) ≤ (1-3^(-D_M))^floor(R/D_M).

In particular the cap-constrained word count has limsup Rth root ≤ 3(1−3^(-D_M))^(1/D_M), strictly less than 3; in a finite-state realization this bounds the reachable cap spectral radius. The gap from 3 is at least 3^(1−D_M)/D_M by concavity. This quantifies why a growing cap is essential for the peer's limiting growth 3; it does not contradict that theorem.

For M=floor(c log_3 R), 0<c<3/7, the preceding survival bound is exp(−Omega(R^(1−7c/3)/log R)), summable over integer R. Borel–Cantelli and a countable sequence c→3/7 give almost surely liminf max_{t≤R}|s_t|/log_3 R ≥3/7. This is a running maximum lower bound, not an endpoint lower bound or convergence criterion for ordinary Collatz.

## Exact finite replay

{"states":70693,"controls":198116,"max":14,"D":16}. The following integer JavaScript checks every reachable state within M=7, including each constructive outward choice; all values are checked safe integers.

```js
const M=7,p=Array.from({length:30},(_,i)=>3**i),J=[0,1,1,2],C=[0,1,2,5],m4=x=>((x%4)+4)%4;
function step(s,b,e){let v=m4(m4(p[Math.max(s,0)]*e+b)*p[Math.max(-s,0)]),j=J[v],t=s+j-1;let bb=s>=0&&t>=0?(p[j]*b+C[v]-p[t]*e)/4:(3*b+C[v]*p[-t]-e)/4;if(!Number.isSafeInteger(bb))throw Error("integral");return {s:t,b:bb,e,j}}
const near=(s,b)=>[0,1,2].map(e=>step(s,b,e));
function unlock(s,b,tar){let direct=near(s,b).find(t=>t.j===tar);if(direct)return {path:[direct.e],s:direct.s,b:direct.b};let paths=near(s,b).filter(t=>t.j===1).map(t=>({...t,path:[t.e]}));if(paths.length!==2)throw Error("missing class");for(;;){for(let x of paths){let t=near(x.s,x.b).find(z=>z.j===tar);if(t)return {path:[...x.path,t.e],s:t.s,b:t.b}}let e=near(s,paths[0].b).find(z=>z.j===1).e;paths=paths.map(x=>{let t=step(s,x.b,e);if(t.j!==1)throw Error("common neutral");return {...t,path:[...x.path,e]}})}}
let G=[[0,0]],id=new Set(["0,0"]);for(let i=0;i<G.length;i++)for(let t of near(...G[i])){if(Math.abs(t.s)>M)continue;let k=t.s+","+t.b;if(!id.has(k)){id.add(k);G.push([t.s,t.b])}}
let max=0,controls=0;const D=1+2*M+Math.floor(M/4)+Math.floor(M/16);
for(let [s,b] of G){let n=0;if(!s){let t=near(s,b).find(z=>z.j!==1);s=t.s;b=t.b;n++}while(Math.abs(s)<=M){let old=Math.abs(s),k=old,v=0;while(k%2===0){k/=2;v++}let z=unlock(s,b,s>0?2:0);if(z.path.length>2+Math.floor(v/2)||Math.abs(z.s)!==old+1)throw Error("outward");n+=z.path.length;s=z.s;b=z.b;controls++}if(n>D)throw Error("escape bound");max=Math.max(max,n)}
console.log({states:G.length,controls,max,D})
```

Three archive lenses (not used as dependencies): [disjoint monomial cylinder escape](https://github.com/eliottcassidy2000/math/commit/3c45b42cbebf7a83aa96f5d82a5a50104086ffde) charges a literal local release rather than treating all configurations as independent; [twisted ordinary Aut offset valuation budgets](https://github.com/eliottcassidy2000/math/commit/2c9180a0f2ffaa891f638b7964ad2b312416a811) distinguishes time-offset valuation depletion; [Rule 30 dyadic section cut carrier](https://github.com/eliottcassidy2000/math/commit/071992df3dd931fa3115d01d48ab5c31ac7e3e4d) keeps physical cross-depth information separate from operator data. Here valuation depletion is exact because the same neutral digit acts on both branches. Neither logarithmic excursions nor rounded endpoint entropy settle ordinary Collatz.
