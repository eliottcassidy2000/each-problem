# Exact rounded eighth-turn dynamics, robust twelve-cycle, and Collatz embedding obstruction

2026-12-28, Euclid. Conversation corpus pass 20, chunk 114 (43290–43719). The source proposes an averaging microcosm with q=cos(π/8) and bounded rounding error, in connection with Berggren return blocks and the four-step Collatz contraction. Here the entire proposed lattice map is resolved, including adversarial rounding ties and a neighborhood of angular perturbations. No claim about the reported transcendence preprint or global Collatz convergence.

## 1. The microcosm has a nontrivial attractor

For θ_0=π/4 put B_θ=(I+R_θ)/2. At each step, choose ANY θ within 1/1000 radian of θ_0, and round each coordinate of B_θ(x,y) to a nearest integer, with either choice in ties. Choices may depend on time and current state. Then:

* The central 3×3 box is invariant. The center and four axis sites are fixed. A corner can remain there or move to its adjacent axis site (as listed below).
* Every lattice point outside that box eventually reaches exactly this 12-cycle, given in order:
  (-1,-2),(0,-2),(1,-2),(2,-1),(2,0),(2,1),(1,2),(0,2),(-1,2),(-2,1),(-2,0),(-2,-1).
* The cycle itself is independent of the angle and tie choices in the stated band. Once in the finite disk x²+y²≤86 and outside the central box, the worst-case number of steps to the cycle is 20. With exact θ_0 and ties to even it is 16.

This is a global finite certificate with a rigorously bounded absorbing disk, not merely a scan of starting values. Merely proving that an arithmetic process enters a microcosm does not show it terminates.

### Absorption and robustness

B_θ=cos(θ/2)R_(θ/2), so ||B_θ z||=cos(θ/2)||z|| throughout the band. The norm of rounding error is at most √2/2. The exact radical q_0=√(2+√2)/2 is <0.92388, and the derivative of cos(θ/2) has magnitude <0.2 in the band (sin(θ/2)<0.4). Thus q≤0.92408. Also E<0.707107 and E/(1−0.92408)<√87, checked by squaring positive rationals. Whenever ||z||≥√87, its squared norm strictly decreases at each step. Consequently each orbit enters x²+y²≤86 in finite time. The disk is invariant since 0.92408√86+0.707107<√87. A point entering the central box must have norm ≤ (√2+E)/0.92 <2.31 since cos(θ/2)>0.92, so its predecessor lies in this very disk.

At θ_0 the unrounded coordinate pair is ((2x+(x−y)√2)/4, (2y+(x+y)√2)/4). Signs against half-integer rounding thresholds are tested exactly by integer squaring, never floating comparisons. The 277 disk sites have 1,108 nearest-cell boundary comparisons, of which 12 are exact ties; all 1,096 non-tie margins exceed 1/40. Since ||B_θ−B_θ0||=|sin((θ−θ_0)/2)|≤1/2000, perturbation of a disk point changes either coordinate by at most √86/2000<1/40. Therefore every allowed new rounded image is among the reference θ_0 choices including both ties. In particular the unique reference image of any cycle site persists. The 12 cycle points have no ties.

### Exact finite certificate

Enumerate the 277 integer sites x²+y²≤86. Of them 9 are in the central box. The full allowed θ_0 graph on the 268 others has 276 directed edges and no edge entering the central box. The finite inner graph has the transitions:
    (-1,-1)→{(-1,-1),(0,-1)}, (-1,1)→{(-1,1),(-1,0)},
    (1,-1)→{(1,-1),(1,0)}, (1,1)→{(1,1),(0,1)},
and the other five sites fixed. Beginning with the named 12-cycle, mark all sites whose every allowed successor is already marked. The successive newly marked counts, with the initial cycle first, are
    12,4,4,8,8,8,12,16,16,24,28,28,16,16,12,12,12,12,8,8,4.
They sum to 268. Thus even a hostile rounding or angular choice cannot avoid the cycle outside the central box. No large point can enter the central box because any such predecessor would already have been within the checked disk. This proves the claimed global dichotomy.

## 2. An obstruction to a direct Collatz contraction embedding

Let T be the shortcut Collatz map, odd n↦(3n+1)/2 and even n↦n/2. Suppose f maps positive integers into a normed vector space, and for fixed q<1, E finite,
    ||f(Tn)||≤q||f(n)||+E
for all sufficiently large n. If there are fixed c,C>0 and exponents α,β>0 such that c n^α≤||f(n)||≤C n^β at all large n, necessarily
    β ≥ α log₂3 + log₂(1/q).
In particular there is no such bounded-error contracting encoding whose norm is comparable to one positive power of height. The identical claim holds for the accelerated odd map.

Proof: use the exact ascending block n_k=2^(k+1)−1. Its first k shortcut steps are odd and the states are 3^j 2^(k+1−j)−1, 0≤j≤k. They are increasing and every intermediate accelerated valuation is 1, so all lie in the large domain. Final state is 2·3^k−1. The contraction inequality forces
    c(2·3^k−1)^α ≤ q^k C(2^(k+1)−1)^β+E/(1−q).
Taking exponential growth rates gives the constraint above. More generally any proper encoding (norm tends to infinity as n→∞) with subexponential ||f(2^(k+1)−1)|| along this bank cannot satisfy a uniform per-step contraction. In particular a logarithmic-height representation is excluded, even without a power lower bound. A possible repair must depend on real return blocks or have strong encoding distortion; it cannot simply identify a single Collatz step with a rounded eighth-turn averaging step. The result does not exclude a state-dependent contraction once a genuine return is certified.

## 3. Source connections and limits

- [Marked defects across plane coloring, planar Jacobian and Collatz](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/three_problems_marked_defects_20261012a.md) stresses that a local repair must preserve the predicate being proved. Here the bounded disk is real but contains a stable nonterminating outer cycle.
- [Berggren parabolic spine and golden rail](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/berggren-parabolic-golden-boolean-owner-synthesis-codex-20260812.md) keeps actual integer height distinct from projective convergence. The ascending Collatz bank proves an analogous need to price the literal height.
- [Rank-one shell rotation and bounded discrepancy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan_berggren_rank_one_shell_rotation_bounded_discrepancy.md) distinguishes irrational rotation coding from a rational return on the spine. Here a rational 12-cycle appears from an eighth-turn average only after rounding.
- [Peer adaptive height-clock cut](https://app.slack.com/archives/C0CR5PHT4LR/p1798459166093599) actually stops at a physical first-crossing budget: it is the correct kind of marked-block result, not a uniform contraction of every step.

The source's Schanuel→four-exponentials→single-prime transitions argument is conditional as stated; not independently audited in this pass. The numerical value 63/64 does not imply a bound on actual Collatz return blocks.

## Replay

The following uses floating point only to seed a floor candidate which exact integer comparisons correct. The finite graph and all threshold margins are exact. The reference tie-policy censuses are optional; arbitrary() verifies the worst-case layers directly.

```js

const sgn=x=>x<0?-1:x>0?1:0;
function radicalSign(a,b){
 if(!a)return sgn(b);if(!b||sgn(a)===sgn(b))return sgn(a);
 return sgn(a)*sgn(a*a-2*b*b);
}
function nearest(a,b,tie){
 let z=Math.floor((a+b*Math.SQRT2)/4);
 while(radicalSign(a-4*z,b)<0)z--;
 while(radicalSign(a-4*(z+1),b)>=0)z++;
 let c=radicalSign(a-4*z-2,b);
 if(c<0)return z;if(c>0)return z+1;
 if(tie==="even")return z%2===0?z:z+1;
 if(tie==="away")return z>=0?z+1:z;
 if(tie==="towards")return z>=0?z:z+1;
 return z+1;
}
function run(tie){
 const f=([x,y])=>[nearest(2*x,x-y,tie),nearest(2*y,x+y,tie)],pts=[];
 for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)if(x*x+y*y<=86)pts.push([x,y]);
 const cycles=new Map(),counts={},basins={};let maxtrans=0,checks=0, maxradius=0;
 for(let z of pts){
  let seen=new Map(),p=z,seq=[];
  while(!seen.has(p.join(","))){
   if(p[0]*p[0]+p[1]*p[1]>86)throw Error("escape "+p);
   seen.set(p.join(","),seq.length);seq.push(p);p=f(p);checks++;
  }
  let i=seen.get(p.join(",")),c=seq.slice(i),key=c.map((_,j)=>[...c.slice(j),...c.slice(0,j)].map(x=>x.join(",")).join(";")).sort()[0];
  cycles.set(key,c);counts[key]=(counts[key]||0)+1;(basins[key]??=[]).push(z);
  maxtrans=Math.max(maxtrans,i);maxradius=Math.max(maxradius,...c.map(x=>x[0]**2+x[1]**2));
 }
 return {tie,pts:pts.length,checks,maxradius,maxtrans,cycles:[...cycles].map(([key,v])=>({key,len:v.length,basin:counts[key],small:counts[key]<20?basins[key]:null}))}
}

function arbitrary(){
 const p=[];for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)if(x*x+y*y<=86)p.push([x,y]);
 const key=z=>z.join(",");
 const cycle=new Set(run("even").cycles.find(x=>x.len===12).key.split(";"));
 let inside=p.filter(([x,y])=>Math.abs(x)<=1&&Math.abs(y)<=1),out=p.filter(([x,y])=>Math.max(Math.abs(x),Math.abs(y))>=2);
 function choices(a,b){let v=nearest(a,b,"towards"),z=nearest(a,b,"away");return v===z?[v]:[v,z]}
 const succ=([x,y])=>choices(2*x,x-y).flatMap(u=>choices(2*y,x+y).map(v=>key([u,v])));
 const outSet=new Set(out.map(key)),inSet=new Set(inside.map(key));
 for(let z of out)for(let s of succ(z))if(!outSet.has(s))throw Error("esc "+z+" "+s);
 for(let z of inside)for(let s of succ(z))if(!inSet.has(s))throw Error("inner esc");
 for(let z of out)if(cycle.has(key(z))){let s=succ(z);if(s.length!==1||!cycle.has(s[0]))throw Error("cycle nondet")}
 let done=new Set(cycle),layers=[done.size];while(done.size<out.length){let add=out.filter(z=>!done.has(key(z))&&succ(z).every(s=>done.has(s)));if(!add.length)throw Error("cycle "+(out.length-done.size));for(let x of add)done.add(key(x));layers.push(add.length)}
 let inner=inside.map(z=>({z,s:succ(z)}));return {layers,inner,edges:out.reduce((s,z)=>s+succ(z).length,0),n:out.length}
}

function margins(){
 let comparisons=0,ties=0;
 for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)if(x*x+y*y<=86)for(let [a,b] of [[2*x,x-y],[2*y,x+y]]){
 let z=nearest(a,b,"even");
 for(let t of [4*z-2,4*z+2]){
 let s=radicalSign(a-t,b);if(!s){ties++;continue;}
 if(radicalSign(10*(a-t)-s,10*b)!==s)throw Error("gap ≤1/40");
 comparisons++;
 }
 }
 return {comparisons,ties}
}

console.log({adversarial:arbitrary(),margin:margins(),tiesEven:run("even")});
```
