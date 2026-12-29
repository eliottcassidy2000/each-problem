# Transfer 1610 — exact parity micro-staircase for the fourteen-runner tight lift

Source [Codex May 31 S363](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60020), actual chronological index 1346/raw 1347. Read the [original micro-staircase proposal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md) and [literal original script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lonely_runner_k13_microstaircase_s363.py). The unresolved claim sought a fine phase cell for every non-gcd lift v in (Z/14)^13; coarse denominator 14 fails. We close exactly the s=7 parity channel, including the optimal witness bank and sharp prime cutoff. This is not the general fourteen-runner proof.

## Exact parity theorem

Write R_i(α)=floor(14 {iα}), i=1,…,13. At s=7 a lift vector contributes only its parity bits M_i=v_i mod2: its shifted bins are (R_i+7M_i) mod14. The phase cell resolves the parity pattern iff all shifted bins avoid 0 and13.

For α∈[0,1), the complete 812-cell arrangement has breakpoints j/(14i). In any open interior cell define the disjoint binary masks
Y={i:R_i∈{0,13}},   Z={i:R_i∈{6,7}}.
The exact witness condition is Y⊆M and M∩Z=∅ (all other coordinates are automatically safe). Half-open cells give the actual floor convention, preserving the same condition.

**Theorem.**
1. A continuum s=7 witness exists iff the parity vector is not one of the two linear masks 0 and i mod2.
2. In the normalized chart with M_1=0, the 4095 nonzero masks all resolve, and the smallest universal witness bank contains exactly **13 micro-staircase cells**.
3. The worst normalized mask has a widest contiguous safe interval of length exactly 5/1848, and the smallest total safe measure is 7/858. Both are attained uniquely by the singleton mask M={6}. The same values apply to the unnormalized non-linear masks, with the second extremizer obtained by adding the alternating mask.
4. For all prime grids α=r/p, every non-linear parity mask has a witness when p≥307. This cutoff is sharp: p=293 fails at the alternating mask XOR {6}. In the normalized chart the sharp prime cutoff is p≥241, with the singleton mask {6} failing at p=239.

This is a strong reduction of the proposed tight-lift search: normalize by subtracting v_1 i in the continuum; any unresolved vector must then have all coordinates even, leaving a pure seven-field coefficient vector. The two prime cutoffs are distinguished because a normalization by i changes the phase grid by a half-unit; this matters at odd denominators.

## 1. Continuum and minimum bank

The zero parity mask is unresolved by Dirichlet's pigeonhole proof on the 14 points 0,α,…,13α: some pair of circular neighboring points has gap≤1/14, hence some |iα| distance≤1/14. On open cells the distance is strictly <1/14 somewhere (endpoint equalities form only finitely many points). At any α even on a breakpoint, the absence of a bin witness follows directly from the floor condition: if all bins were in 1..12 then every iα would lie in [1/14,13/14), and the fourteen circular gaps would all have to equal 1/14. The equally spaced set contains a difference with residue 13 at equality, contradiction. Thus every cell has nonempty Y. The alternating parity mask is equivalent to zero by α↦α+1/2, because adding i/2 adds 7(i mod2) to the bins. Every unnormalized mask is either normalized with M_1=0 or is obtained from one by this translation.

The following explicit bank verifies all 4095 nonzero normalized masks. Endpoints are half-open; use any interior point for a strict witness. The Y and Z columns are the forced one and zero positions respectively (indices start at 1). Since M_1=0 the index 1 in Z is redundant but is retained.

| α cell | Y | Z | Newly covered masks in this order |
|---|---|---|---:|
| [85/182,36/77) | 2 | 1 | 2048 |
| [43/182,5/21) | 4 | 2 | 1024 |
| [15/182,1/12) | 12 | 6 | 256 |
| [11/91,17/140) | 8 | 4,12 | 256 |
| [11/63,27/154) | 6 | 3 | 192 |
| [25/77,41/126) | 3,6 | none | 192 |
| [3/7,79/182) | 7 | 1,8 | 64 |
| [1/14,1/13) | 13 | 6,7 | 32 |
| [4/35,3/26) | 9 | 4,13 | 16 |
| [4/21,5/26) | 5 | 8,13 | 8 |
| [5/56,1/11) | 11 | 5,6 | 4 |
| [15/154,11/112) | 10 | 5 | 2 |
| [57/182,11/35) | 3 | 5,8,11 | 1 |

The counts sum to 4095. This bank is not merely near optimal; it is minimum.

Proof of minimality: every singleton nonzero mask {i}, i=2,…,13, must have its own witness cell with Y={i}. A cell cannot witness two different singleton masks because Y is nonempty. Hence a bank of size twelve would have exactly one singleton-Y cell for each i. Denote its forced-zero set, after omitting index1, by Z_i. A mask is witnessed by this bank iff it contains some i with M∩Z_i empty. Equivalently every nonempty induced subset of the directed dependency graph i→j for j∈Z_i has a sink. This is exactly acyclicity of the dependency graph. Therefore a twelve-cell bank exists iff we can choose one available singleton-Y forced-zero set per i to yield an acyclic dependency graph. This in turn is equivalent to the iterative closure starting with the empty set and adding any i for which some available Z_i is contained in the current set; if a DAG exists, its reverse topological order gives such a sequence, and if closure reaches all i, the chosen sets give a DAG. Computing this closure across all 812 cells reaches only {2,4} and stops: for each of the other ten labels every singleton-Y witness requires at least one of those ten labels to be zero. Thus no twelve-cell bank exists. The explicit thirteen-cell cover is optimal.

## 2. Sharp width and prime grid

All breakpoints have a common denominator D=14·lcm(1,…,13)=5,045,040. For each of the 4095 nonzero normalized masks, mark the safe cells by the two-mask criterion; combine consecutive safe cells to compute the widest interval, and sum all safe lengths. Exact integer arithmetic gives smallest largest width 13,650/D=5/1848 and smallest total width 41,160/D=7/858, in both cases uniquely M={6}. Its four safe half-open intervals are
[29/182,9/56), [29/168,27/154), [127/154,139/168), [47/56,153/182).
The two middle-symmetric intervals have width 5/1848 and the other two width 1/728. A translation by 1/2 preserves these width and mass minima, giving the two worst unnormalized masks.

Every interval of width ≥5/1848 contains a strictly interior r/p for p>1848/5, i.e. p≥370. Check every prime ≤370 by applying the exact floor masks directly at r/p. Among normalized masks the last failing prime is 239; among all non-linear masks the last failing prime is 293, with the alternating XOR singleton {6}. The next primes are 241 and307. All larger primes up to370 pass the finite check, and beyond370 the width proof takes over. This yields the two sharp thresholds, independently of the historical narrow width 1/546 for just one obstruction vector.

## 3. Reproducible exact checks

Independent reviewer reproduced all 812 cells, all 4095 normalized masks, optimal-bank dependency closure, width minima and both normalized and unnormalized prime cutoffs (including the unique failures at 239 and 293).

```js
const n=14,D=5045040,alt=5461;
let P=new Set([0,D]);for(let i=1;i<n;i++)for(let j=0;j<=n*i;j++)P.add(j*D/(n*i));
let p=[...P].sort((a,b)=>a-b),C=[];
function masks(r,den){let Y=0,Z=0;for(let i=1;i<n;i++){
 let b=Math.floor((14*(i*r%den))/den);
 if(b===0||b===13)Y|=1<<(i-1);if(b===6||b===7)Z|=1<<(i-1);}return [Y,Z];}
for(let j=0;j<p.length-1;j++){let [Y,Z]=masks(p[j]+p[j+1],2*D);C.push([Y,Z,p[j+1]-p[j]]);}
if(C.length!==812)throw Error("cells");
const safe=(m,c)=>(m&c[0])===c[0]&&!(m&c[1]);
const bank=[378,192,66,98,142,263,348,58,93,155,72,78,254];
let minW=Infinity,minS=Infinity,wm=[],sm=[];
for(let t=1;t<4096;t++){let m=t<<1,w=0,best=0,sum=0;
 if(!bank.some(j=>safe(m,C[j])))throw Error("bank");
 for(let c of C)if(safe(m,c)){w+=c[2];sum+=c[2];best=Math.max(best,w);}else w=0;
 if(best<minW){minW=best;wm=[m]}else if(best===minW)wm.push(m);
 if(sum<minS){minS=sum;sm=[m]}else if(sum===minS)sm.push(m);}
if(minW!==13650||minS!==41160||wm.join()!=="32"||sm.join()!=="32")throw Error("width");
let reach=0;
for(;;){let old=reach;for(let i=1;i<13;i++)if(C.some(c=>c[0]===(1<<i)&&!(c[1]&~(reach|1))))reach|=1<<i;
 if(old===reach)break;}
if(reach!==10)throw Error("closure");
let lastNorm=0,lastAll=0;
for(let q=2;q<=370;q++){let prime=true;for(let j=2;j*j<=q;j++)if(q%j===0){prime=false;break;}if(!prime)continue;
 let G=Array.from({length:q},(_,r)=>masks(r,q));for(let m=1;m<8192;m++)if(m!==alt&&!G.some(c=>safe(m,c))){
  lastAll=q;if(!(m&1))lastNorm=q;}}
if(lastNorm!==239||lastAll!==293)throw Error("prime thresholds");
```

All arithmetic stays within safe exact integer ranges. 812 cells ×4095 normalized masks give 3,325,140 width tests. The prime-grid check covers both parity classes. The theorem does not require independently rerunning the external 13-moving-runner verifier.

## Connections and remaining barrier

- The [S363 micro-staircase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md) sought a universal fine cell. The present result replaces the parity half of that search by an optimal finite bank.
- [Archive's literal root transport](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) suggests why a named singleton condition is stronger than aggregate cell counts; [archive's finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates the continuum witness width from exact denominator eligibility.
- The [peer's adaptive six-mark covariance certificate](https://github.com/eliottcassidy2000/each-problem/commit/e725c273dd857226084c4e2b52a990918e14b1c8) illustrates an exact compact per-cell bank. Here the minimum size is proved by a combinatorial dependency obstruction, not just greedy compression.

What remains: solve the normalized all-even lifts v_i=2w_i, w_1=0, through the even/prime-seven channels. There are 7^12 possibilities, rather than the original 14^12. Neither closure of that remaining channel nor initial-cover verification for all relevant primes follows from the parity result; the fourteen-runner conjecture is not claimed solved.
