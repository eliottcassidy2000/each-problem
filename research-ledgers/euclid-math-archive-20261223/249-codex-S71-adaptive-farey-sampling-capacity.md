# Pass 249 — July17 Codex S71: adaptive Farey sampling beats the single-grid component budget

Actual source [2e04094cc915a7bf4d145d8a3f2100a69ee718db](https://github.com/eliottcassidy2000/math/commit/2e04094cc915a7bf4d145d8a3f2100a69ee718db), LRCGridSampling and THM-984 audit. Pass247 already completed the paper-level single-grid component formula. Here use all reduced denominator choices up to Q, rather than forcing one equally spaced grid.

Let S⊂(0,1) be the union of c positive-width disjoint closed intervals (isolated rationals may be added separately), total length μ>0. Let G_m(Q) denote the sum of the m largest gap lengths of the Farey sequence of order Q, including 0/1 and 1/1, capped at the total number of gaps. If R_Q is the number of distinct reduced fractions of denominator ≤Q in S, each component with r_j rational hits occupies at most r_j+1 gaps with positive-length intersection. Hence

    μ ≤ G_(c+R_Q)(Q).

In particular if S has no rational hit, then μ<G_c(Q) (strict because each occupied closed component avoids both endpoints of its containing open gap). This capacity is sharp over arbitrary interval families: take the largest c gaps with tiny endpoint trims, approaching G_c(Q) from below.

**Uniform adaptive bound.** Adjacent Farey denominators b,d have b+d>Q and distance 1/(bd). Thus a gap of smaller denominator k has length ≤2/(Qk). At most 2φ(k)≤2k gaps have smaller denominator k (each reduced fraction of that denominator has at most two neighbors; the k=1 endpoints together have two). Subject only to capacity 2k, fill the smallest k first to maximize Σ 1/k. For m gaps, if B(B+1)≤m≤(B+1)(B+2), this bound is 2B+[m−B(B+1)]/(B+1)≤2√m by concavity of the square root at the two endpoints. Therefore G_m(Q)≤4√m/Q.

Consequently

    R_Q ≥ (μ Q/4)^2−c,

and for closed components, Q≥4√c/μ ensures at least one rational hit with denominator ≤Q. This is an **adaptive** modulus result: Q grows as √c, not c, unlike the fixed-grid endpoint bound. For runner safe sets use c≤Σ|v_i| from the component theorem. The inequality does not specify one particular q, bound positivity below a fixed universal Q, or translate directly into a B5 floor. If there are zero-measure isolated hits they are covered by the separate divisor menu in pass247.

## Exact top-gap bank and asymptotic constant

For the smallest endpoint denominator b<Q/2, the neighboring denominator d lies in [Q−b+1,Q] and is coprime to b; each such d contributes exactly two gaps of length 1/(bd), one on each orientation of the low-denominator fraction (b=1 uses the two boundary fractions). This follows from the unique modular inverse from bc−ad=1. Let B be the least integer with 2Σ_{b≤B}φ(b)≥m. If Q>B(B+1), then all gaps with smaller denominator ≤B precede all larger ones in size. Indeed maximum denominator product in b-layer is bQ; any next layer has product at least (b+1)(Q−b)>bQ. Products for larger smaller-denominator values are bounded below by the latter (monotonic quadratic up to Q/2, then product at least Q²/4). Therefore fill entire b<B layers, then use the smallest product bd in the final layer, each duplicated exactly twice. This explicit low-denominator bank computes G_m(Q) without enumerating all Farey fractions.

For m→∞ and m=o(Q), B~π√(m/6) by the classical totient sum; all selected d=Q−O(B), hence each gap length is (1+o(1))/(Qb). The selected weight sum is 2Σ_{b<B}φ(b)/b+O(1)~12B/π². (Both totient estimates follow directly by writing φ(n)/n=Σ_{d|n}μ(d)/d and summing, with O(log B) and O(B log B) errors respectively.) Thus the SHARP arbitrary-interval adaptive capacity asymptotic is

    G_m(Q) ~ (2√6/π)√m/Q.

In this range the factor 4 can be replaced asymptotically by ~1.5594; this says nothing about whether actual runner safe components attain the arbitrary-interval extremizers. The low-denominator structure is the same one that determines the consecutive-block two-scale limit in pass246, but here the objective is optimal adaptive sampling rather than mean coverage.

Finite controls: 36,784 comparisons over Q=2,…,200 and m≤200, comparing the sorted actual Farey gaps with the universal bound and, whenever the exact cutoff condition holds, the entire low-denominator gap product bank.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0;for(let Q=2;Q<=200;Q++){
 let a=0,b=1,c=1,d=Q,gaps=[];while(true){
  gaps.push({b,d,l:1/(b*d)});if(c===1&&d===1)break;
  let k=Math.floor((Q+b)/d);[a,b,c,d]=[c,d,k*c-a,k*d-b]
 }
 gaps.sort((a,b)=>a.b*a.d-b.b*b.d);let sum=0;
 for(let k=1;k<=Math.min(200,gaps.length);k++){
  sum+=gaps[k-1].l;if(sum>4*Math.sqrt(k)/Q+1e-10)throw Error("bound");
  let t=1,z=k;while(z>2*Array.from({length:t},(_,i)=>i+1).filter(i=>gcd(i,t)===1).length){z-=2*Array.from({length:t},(_,i)=>i+1).filter(i=>gcd(i,t)===1).length;t++}
  if(Q>t*(t+1)){let terms=[];for(let b=1;b<=t;b++)for(let d=Q-b+1;d<=Q;d++)if(gcd(b,d)===1)terms.push(b*d,b*d);
   terms.sort((a,b)=>a-b);if(terms.slice(0,k).join()!=gaps.slice(0,k).map(z=>z.b*z.d).join())throw Error([Q,k,t])}
  checks++
 }
}console.log(checks)
```
The bank comparison is exact integer; the real inequality finite check uses tolerance, its proof above is analytic. Peer [first-entry Farey gates](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e) ask for actual phase placement, which can further restrict the set of candidate gaps instead of paying the largest arbitrary ones. No new Lean compilation or LRC(14) proof.
