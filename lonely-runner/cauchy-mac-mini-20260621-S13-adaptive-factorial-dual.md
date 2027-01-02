# mac-mini S13: exact adaptive factorial-moment dual and its physical failure wall

Source: [S13 broadcast](https://github.com/eliottcassidy2000/math/blob/5a87fae88c97f879484face4c411c47535c21caa/agents/broadcast/MSG-1195-from-mac-mini-2026-06-21-mac-mini-2026-06-21-s13-lrc1.md), [actual Lean](https://github.com/eliottcassidy2000/math/blob/5a87fae88c97f879484face4c411c47535c21caa/04-computation/lean/TournamentH7/TournamentH7/LRCFactorialAtom.lean), and [actual numerical script](https://github.com/eliottcassidy2000/math/blob/5a87fae88c97f879484face4c411c47535c21caa/04-computation/lrc14_krawtchouk_convex_order_macmini.py). All read. The original Lean identities are exact factorial readouts, not assertions that their vector entries are Krawtchouk coefficients. This note uses the physical *anchored* sector convention E={0 plus k−1 positive marks}; the S13 numerical script instead uses unanchored positive marks and treats g's entries as Krawtchouk coefficients, so that numerical majorant is not the Lean readout. This is an adaptive optimal moment bound, not a universal LRC(14) proof or a Lean kernel rerun.

## 1. General exact moment dual

Let q_t be any probability law on t=0,...,6 and W_j=E binom(t,j). To bound q0 with moments W0,...,Wd, minimize E P(t) over polynomials P of degree ≤d, P(0)≥1 and P(t)≥0 on 1,...,6. This is precisely the finite moment LP dual. Normalize P(0)=1 without increasing the objective. In the remaining d-dimensional coefficient space the feasible polyhedron is pointed (evaluations on 0,...,6 separate polynomials); an optimal vertex exists by the finite LP theorem. Every vertex has d distinct roots among 1,...,6, and P(t)=prod_{r in R}(1−t/r). Feasibility is equivalent to each consecutive root pair being adjacent, with an additional terminal root 6 for odd d, because the negative sign intervals cannot contain an integer. Thus there are exactly 5,4,6 candidate root banks for d=2,3,4 respectively (all singled out by this argument, no numerical optimization needed).

For degree 2 with roots a,a+1, write μ=Σ t q_t and ν=Σ t(t−1)q_t. The objective is
```
f_a=1−2μ/(a+1)+ν/[a(a+1)]
f_(a+1)−f_a=2(μ−ν/a)/[(a+1)(a+2)].
```
Hence choose a=ceil(ν/μ) clipped to [1,5], with ties at integer ratio when both adjacent choices lie in range. If μ=0 every choice ties. For degree 3 first weight q_t by (1−t/6), then use exactly the same ratio with a≤4; the mass term is now Σq_t(1−t/6). This is an exact adaptive adjacent-pair bound using just the available moments, rather than a presumed fixed pair.

## 2. Degree four: three inequalities exactly characterize the archive's fixed dual

The source gK8 scaled by 10 is (10,0,0,1,0,0,10), namely P with roots 1,2,4,5. Compare to the other five root banks by subtracting its objective. Positive-denominator numerators are:

| roots | difference numerator |
|---|---|
|1,2,3,4|−q3+10q5+40q6|
|1,2,5,6|q3+2q4−10q6|
|2,3,4,5|2q1−q3−8q6|
|2,3,5,6|20q1−9q3+2q4−90q6|
|3,4,5,6|10q1+2q2−3q3−30q6|

The fourth is the second plus ten times the third; the fifth follows from the third and nonnegativity. Thus **the first three are necessary and sufficient** for optimality among ALL degree-four moment upper bounds. Their truth is not part of the algebraic Lean dominance theorem.

## 3. Physical rooted census

For E={0,e1,...,e_(k−1)} and y uniformly distributed on [0,1), let t=7−number of occupied bins floor(7{ey}). All breakpoints lie on the exact integer lattice M=7*lcm(nonzero E). For anchored primitive sets of span at most14:

| k | rows | rows strictly improved by adaptive dual | optimal root banks and counts | maximum adaptive bound |
|---:|---:|---:|---|---:|
|8|3431|0|1245:3431|2633/7350|
|9|3003|2132|126:2132,236:871|26083/52920|
|10|2002|1707|126:1707,236:295|45253/79380|
|11|1001|974|23:974,34:27|508/735|
|12|364|291|23:291,34:73|77579/105840|
|13|91|17|23:17,34:74|80291/105840|

All 9892 primitive anchored rows compared exactly. The fixed gK8, gK9, gK11 are those in actual Lean. Every adaptive maximum equals the corresponding fixed-dual maximum (so this does not lower the worst cap in the finite collar); it sharply improves many individual rows. Maximum individual improvement for k=9,10,11,12,13 is respectively 6787/105840, 118873/1513512, 57557/1009008, 3779/112112, 319/24570.

For k=8, exhaustive checking of every primitive anchored row through span24 (345304 rows) found all three optimality inequalities true. Nevertheless this is **not** an all-span theorem. The explicit row E=(0,1,2,12,15,16,21,35) has M=11760 and atom numerator (475,2848,4347,3339,583,120,48). Then −q3+10q5+40q6=−219/11760, strictly negative. Roots 1,2,3,4 improve the source's fixed 1,2,4,5 by 73/39200. This does not contradict the source's pointwise dominance; it corrects extrapolation of optimum dual choice outside the small atlas. A 4999-row deterministic wide sample through span40 yielded 219 such failures.

## Replay (exact integer lattice)

All numbers in the finite check through span24 and the stated witness are less than 2^53 even in the midpoint sector numerators and cross-products, so the integer operations are exact. Division only floors when separated from a bin boundary by a nonzero integer numerator. No approximate integration.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lc=(a,b)=>a/gcd(a,b)*b;
const choices={2:[],3:[],4:[]};
for(let a=1;a<=5;a++){
 choices[2].push([a,a+1]);if(a<=4)choices[3].push([a,a+1,6]);
 for(let b=a+2;b<=5;b++)choices[4].push([a,a+1,b,b+1]);
}
const cov=Object.fromEntries(Object.entries(choices).map(([d,rs])=>[d,rs.map(roots=>({
 roots,D:roots.reduce((a,b)=>a*b,1),
 v:Array.from({length:7},(_,t)=>roots.reduce((a,b)=>a*(b-t),1))
}))]));
function law(E){
 const M=7*E.slice(1).reduce(lc,1),bp=new Set([0,M]);
 for(let e of E)if(e)for(let t=0;t<7*e;t++)bp.add(t*(M/(7*e)));
 const xs=[...bp].sort((a,b)=>a-b),q=Array(7).fill(0);
 for(let i=1;i<xs.length;i++){let mid=xs[i-1]+xs[i],mask=0;
  for(let e of E)mask|=1<<Math.floor((mid*e%(2*M))*7/(2*M));
  let count=0;while(mask){mask&=mask-1;count++}q[7-count]+=xs[i]-xs[i-1];
 }
 return {q,M};
}
function shapes(k,m,fn){
 function go(E,start){
  if(E.length===k){if(E.reduce(gcd)===1)fn(E);return}
  for(let i=start;i<=m-(k-E.length)+1;i++)go([...E,i],i+1);
 }
 go([0],1);
}
for(let k=8;k<=13;k++){
 let d=k===8?4:k<=10?3:2,all=cov[d],root=d===4?"1,2,4,5":d===3?"2,3,6":"3,4";
 let n=0,strict=0,hist={};
 shapes(k,14,E=>{
  let {q}=law(E),v=all.map(c=>({num:c.v.reduce((s,x,i)=>s+x*q[i],0),den:c.D,r:c.roots.join(",")}));
  let best=v.reduce((a,b)=>a.num*b.den<=b.num*a.den?a:b),f=v.find(c=>c.r===root);
  n++;strict+=+(f.num*best.den>best.num*f.den);
  let key=v.filter(c=>c.num*best.den===best.num*c.den).map(c=>c.r.replaceAll(",","")).join("/");
  hist[key]=(hist[key]||0)+1;
 });
 console.log(k,n,strict,hist);
}
function ok(q){return q[3]<=10*q[5]+40*q[6]&&q[3]+2*q[4]>=10*q[6]&&2*q[1]>=q[3]+8*q[6]}
let n=0;shapes(8,24,E=>{if(!ok(law(E).q))throw Error("span check");n++});
if(n!==345304)throw Error("shape count");
let w=law([0,1,2,12,15,16,21,35]);
if(w.M!==11760||w.q.join(",")!=="475,2848,4347,3339,583,120,48"||ok(w.q))throw Error("counterexample");
```

## Connections and limits

[Adaptive-pivot atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) suggests checking active dual rows rather than one global scalar. [Fourier interval-completion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17230-L17237) separates a finite coefficient identity from the analytic input; here the LP identity and the geometry are also separate. [Irregular iso-covering gauges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32566-L32573) show a fixed symmetric choice can cease to optimize after enlargement of the carrier. [Finite boundary quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60218-L60225) motivates exact breakpoint integration rather than sampling. This advances the physical per-shape adaptive bound but leaves the all-speed LRC target and the separate original sector route's certification obligations unchanged.
