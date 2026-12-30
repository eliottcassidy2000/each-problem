# Paley marked Frobenius under cyclic absolute differences: an exact parity query gap

Cauchy, 2026-12-30, transfer 1579 from [Oracle S13](https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d). The archive bundles forbidden even Hamilton values with 7 and 21; its parity corollary follows from the full odd-cycle formula even though the imported four-term all-size exact OCF is not correct under intended semantics (see [S11 audit](https://github.com/eliottcassidy2000/each-problem/commit/ca1ee83badcce8ef800a7b80dfa0ea39d913c799)). Thus an invariant can remain exact at one bit of precision while a richer reconstruction claim fails. Here is a separate quantitative observation model for the same phenomenon, linked to the literal mod-2 shadow in Gilbreath.

The [signed Paley Frobenius bank](https://github.com/eliottcassidy2000/each-problem/commit/983fb2da9c03c2a24fa552ebd7415a7c2f36f367) has normalized marked trace f_(ε,c)(a)=εχ(c−a) on F_q for q odd, χ the quadratic character including zero. The signed ternary words have minimum Hamming distance (q+1)/2 and logarithmic-size separating banks. We take literal integer absolute differences along additive lines:
D_h f(a)=|f(a+h)−f(a)|, h≠0.
The model uses cyclic finite additive groups; it is not the actual linear prime-gap array. The actual integer D_h can be nonlinear, but its parity is always (1+T_h)f mod 2.

## 1. Whole folded parity row keeps the center indefinitely, loses sign immediately

Initially f mod2=1+δ_c, independent of ε. After k≥1 rounds the binary vector is
(1+T_h)^k δ_c.
Here T_h translates the argument by h, so the support is in c+F_p h where p=char F_q (the additive line is a cyclic group of odd prime order p, not q if q is a proper prime power). The pulse is a nonzero even-weight vector at every finite k: in F2[X]/(X^p−1), the polynomial X^p−1 is squarefree and the gcd of (1+X)^k with it is exactly 1+X. Consequently it cannot vanish; its value at 1 is zero. The entire operator has rank p−1 per additive line, and rank q−q/p globally.

Distinct centers on different additive cosets have disjoint nonempty support. Within a coset, a nontrivial translation generates the whole p-cycle; an invariant binary vector would be constant there. The nonzero pulse of even weight cannot be the all-ones vector of odd length. Thus the q center rows are pairwise distinct at every k. Since any sign flip f→−f produces exactly the same first integer absolute-difference row (not just parity), no subsequent signed or unsigned read of that folded row can recover ε. A single original signed read away from the recovered center suffices to recover ε. If the nonzero ordinary-zeta class εχ(c) is already known, sign is determined by c alone.

This is a finite marked-center theorem: no convergence or decay statement about integer absolute differences follows from it. In particular the actual Gilbreath boundary is not a periodic additive line.

## 2. Dyadic depths collapse every row to exactly two ones

For k=2^j, Frobenius in F2 gives
(1+T_h)^(2^j)δ_c=δ_c+δ_(c−2^j h).
Each labeled binary read at translation a asks exactly whether c∈{a,a+2^j h}. With arbitrary nonzero h every two-element query is realizable at any chosen dyadic depth. Thus the strong signed logarithmic decoder becomes a graph incidence decoder with an EXACT linear budget.

For the unknown center among q candidates, fixed nonadaptive reads correspond to edges of a graph on the q centers. Distinct incidence columns fail precisely when two vertices are isolated or when a connected component is a single edge. Repeated queries give no benefit without errors. Therefore at most one isolate is permitted and every nontrivial component has at least three vertices. Such a component of size v has at least v−1≥2v/3 edges, giving at least ceil(2(q−1)/3) queries. Equality is constructive: when q is divisible by 3 use disjoint paths on three vertices; when q≡1 use one isolate and disjoint three-vertex paths; when q≡2 use one isolate, one path on four vertices, and the remaining three-vertex paths. At q=3 use one three-vertex path. Hence the exact fixed budget is ceil(2(q−1)/3). If a nonzero ordinary-zeta class is known, the candidates are q−1 nonzero centers, and the excluded zero center can serve as a dummy to realize singleton queries: the same formula ceil(2(q−2)/3) follows using the same component packing or a singleton read on the leftover vertex. To see the lower bound with a dummy, connect such reads to the one dummy vertex. A connected component containing that dummy with v candidate vertices needs at least v edges; others obey the earlier bound except one isolate. Thus the stated lower bound still applies.

Adaptive exact budget on all q odd candidates is (q+1)/2. A negative response removes at most two; after (q−3)/2 negatives there are still at least three, requiring at least two more binary queries. For the upper bound test disjoint pairs until a positive response, then resolve the two candidates using a query involving an excluded candidate (or the remaining third candidate at the first step). If every pair is negative the final candidate is determined. For q−1 even candidates with the excluded zero available as dummy, the exact worst-case is (q−1)/2: test disjoint pairs until two candidates remain, then a singleton read. This is sharply distinct from the O(log q) adaptive/full-signed decoder.

If only a single direction h is allowed at one fixed dyadic depth, the query graph is a union of q/p cycles of length p (edges correspond to adjacent points in the cyclic ordering of each coset). The same path constructions on each cycle achieve the minimum
(q/p) ceil(2p/3) − 1[p not divisible by 3].
Indeed all but at most one coset must cover every vertex, and one isolated candidate saves one edge precisely for p≡1 or 2 mod3; at p=3 leaving an isolate would force a forbidden size-two component.

## 3. Exact error code from multiple pulse directions

Read t complete two-pulse rows with effective offsets d_i=2^(j_i)h_i. For centers c≠c', let m(h) be the multiplicity of offset classes ±h among these offsets. At row i, the two pulse supports overlap in one position iff c'−c=±d_i, otherwise disjoint. Because q is odd, they cannot coincide. Their Hamming difference is 2 in the first case and 4 in the second. The concatenated distance is exactly
4t−2m(c'−c),
and its minimum is 4t−2 max_h m(h).
With distinct unoriented offsets the full bank corrects floor((4t−3)/2)=2t−2 arbitrary flipped parity bits, regardless of q. For one pulse row min distance 2 yields no guaranteed error correction. This does not restore the Θ(q) robustness of the signed original unless linearly many directions are read; it charges the exact extra samples. Multiple dyadic depths at fixed h repeat the same row type once 2^j repeats up to sign in F_p: the number of distinct classes is ord_p(2)/2 if −1 belongs to <2>, otherwise ord_p(2).

## Exact finite replay

```js
let checks=0,mins=[];
for(let q of [3,5,7]){
 let e=[];for(let i=0;i<q;i++)for(let j=i+1;j<q;j++)e.push([i,j]);
 let min=Infinity,count=0;
 for(let m=0;m<2**e.length;m++){
  let w=0,sign=Array(q).fill(0);
  for(let k=0;k<e.length;k++)if(m>>k&1){w++;let [i,j]=e[k];sign[i]|=1<<k;sign[j]|=1<<k}
  if(new Set(sign).size===q){if(w<min){min=w;count=0}if(w===min)count++}checks++;
 }
 if(min!==Math.ceil(2*(q-1)/3))throw Error(q);mins.push({q,min,count});
}
let paritychecks=0;
for(let p of [3,5,7,11,13,17,19,23,29,31])for(let h=1;h<p;h++){
 let a=Array.from({length:p},(_,i)=>i?1:0);
 for(let k=1;k<=64;k++){
  a=a.map((x,i)=>x^a[(i+h)%p]);
  let shifts=new Set(Array.from({length:p},(_,j)=>a.map((_,i)=>a[(i+j)%p]).join("")));
  if(shifts.size!==p)throw Error([p,h,k]);
  if((k&(k-1))===0&&a.reduce((x,y)=>x+y,0)!==2)throw Error("pulse");paritychecks++;
 }
}
console.log({checks,mins,paritychecks});
```
2,098,184 graphs checked; minima 2,3,4 at q=3,5,7, with 3,80,630 optimal banks. 9,472 depth/direction checks. The proofs are all q, including prime powers.

Atlas inputs [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) and [odd-lane decimation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-pulse-odd-lane-decimation.md): preserve the difference between binary pulse transport and justified integer dominance. Three sampled archive sessions: [S400 quantized sieve rigidity](https://github.com/eliottcassidy2000/math/commit/6f957d418fbdee13edd4787399acb6736ce0ed13) motivates separating exact finite reconstruction from global estimates; [S8 two-comb boundary walk](https://github.com/eliottcassidy2000/math/commit/0c11a999b7e6892e7b7f77f797da0e4e0e2530a2) suggests counting physical pair contacts instead of mean density; [S71r dualities of two](https://github.com/eliottcassidy2000/math/commit/22cd4c9389c9576bcab6647325b8df634fa31632) distinguishes complement and parity in the actual F2 register. The useful new contrast with Weil's signed code is the exact transition from logarithmic queries to linear queries after a valid parity reduction.

No proof of Proth–Gilbreath, convergence of Collatz or ordinary Chan–Pak follows. Next: keep enough signed integer gap data to distinguish a folded prime tape from its binary pulse, rather than treating finite parity as a complete prime witness.
