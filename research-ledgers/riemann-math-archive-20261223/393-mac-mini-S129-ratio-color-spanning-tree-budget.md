# Transfer 393 — exact ratio-color spanning-tree budget for thirteen speeds

Source: [S129 marker](https://github.com/eliottcassidy2000/math/commit/36f4978db3a8a64bebfbbdae96dc572a4261cbb9), [actual formalization session](https://github.com/eliottcassidy2000/math/commit/8f85e8e71c8b9d89618fdae09b9d669dce6c57e6), [TrivialLoneliness.lean](https://github.com/eliottcassidy2000/math/blob/8f85e8e71c8b9d89618fdae09b9d669dce6c57e6/04-computation/lean/TournamentH7/TournamentH7/TrivialLoneliness.lean), [LRC14Ledger.lean](https://github.com/eliottcassidy2000/math/blob/8f85e8e71c8b9d89618fdae09b9d669dce6c57e6/04-computation/lean/TournamentH7/TournamentH7/LRC14Ledger.lean). The claimed built chain has a genuinely unconditional 1/79 radius for 13 distinct positive speeds, but the ledger only defines LRC14 as a Prop; it does not prove it. The 6λ per-term bound is deliberately loose on a full period. Exact periodicity alone gives 2λ per term and hence radius 1/26 for thirteen by compactness. We derive a larger explicit positive-measure floor using only exact pair information and an integer graph-color reduction. No local Lean run or claim to improve the best established general LRC bounds.

## Pair mass formula and elementary sharp minimum

Write m≥5, λ=1/m, b=2/m, B_a={t mod1: ||at||<λ}. Every positive integer speed has μ(B_a)=b. For a,b speed labels, reduce their ratio to coprime p<q (we use b as a mass above, not a speed in the formula). The intersection w(p,q) is independent of their common dilation. Let x=(q−p) mod m and y=(q+p) mod m. Then
```
w(p,q) = [4pq + x²−mx−y²+my]/(m²pq).
```
Proof: the Fourier coefficients of the interval indicator are c_0=2/m, c_j=sin(2πj/m)/(πj). The only surviving product modes are multiples of the coprime pair (q,-p); use 2 sin A sin B=cos(A−B)−cos(A+B) and the elementary twice-integrated Fourier series of B2(u)=u²−u+1/6. Equivalently the coefficients of B2 are 1/(2π²j²) for j≠0, by integration by parts. Hence the correction to 4/m² is [B2(x/m)−B2(y/m)]/(pq), whose absolute value is at most 1/(4pq). Independent interval replay through q=60 at m=25 checked 1,101 reduced pairs exactly.

For all m≥5, w(p,q)≥2/[m(m−1)], with unique equality ratio 1:(m−1). If q≤m−1, the common centered arc of radius 1/(mq) alone yields the bound, strictly unless q=m−1. At q=m−1, p=1 gives exactly that central arc (all others merely touch or miss). If p>1, choose j with pj≡1 mod q. The distance between centers j/q and the nearest p-grid point is 1/(pq), strictly less than the sum of radii (p+q)/(mpq), so there is additional nonzero overlap. If q≥m, parametrize p-grid arcs by t=(j+u)/p, |u|<1/m, j=0,...,p−1. By coprimality the conditional average of the q indicator is the period-one function H(z)=(1/p)Σ_j 1_{|| (j+z)/p ||<λ}, z=qu, with mean 2/m. Any interval of length 2q/m contains floor(2q/m) full periods in the integral sense, so w≥ (2/m) floor(2q/m)/q > (2/3)(4/m²) > 2/[m(m−1)] for m≥5.

## The new graph certificate

For events B_1,...,B_k and any spanning tree T on named speed labels, at a point in r events the induced forest has at most r−1 edges if r>0. Integrate the pointwise inequality
```
1_union ≤ Σ_i 1_Bi − Σ_(ij∈T) 1_Bi 1_Bj.
```
Thus μ(good)≥1−2k/m+maximum spanning-tree weight, with actual pair masses w as edge weights.

Fix threshold t<4/m², and form the graph of good edges with w≥t. If this graph has c connected components, choose a representative from each, then divide by the smallest representative. The other c−1 representatives are distinct coprime ratios q/p>1 with w(p,q)<t, and all pairs of these normalized ratios also have mass <t. By the Bernoulli bound above every candidate obeys
```
pq < 1/[4(4/m²−t)].
```
The graph on this finite rational candidate list has edge between u,v iff their reduced ratio has w<t. Any proper coloring into h colors therefore proves c≤h+1, uniformly over every positive integer speed set of size k. No realizability of every abstract clique is assumed or needed. The threshold graph may have fewer components than the clique bound.

Kruskal's maximum spanning tree simultaneously has k−c(t) edges of weight ≥t at each threshold: process decreasing weights, and its selected forest within the threshold graph spans each component. Therefore for a baseline t0=2/[m(m−1)] and rising thresholds t_i, with color-certified bounds c_i,
```
max tree weight ≥ (k−1)t0 + Σ_i (t_i−t_(i−1)) max(0,k−c_i).
```
This integrates a whole series of finite ratio certificates without pretending that independently extremal pair overlaps coexist on the same speed set.

## Exact thirteen-speed instance

m=25, k=13. Choose t_j=(80−j)/12500 for j=38,37,...,1, starting at t0=1/300. Enumerate all coprime p<q with product strictly below the cutoff above, then keep only w<t_j, and greedily color the incompatibility graph in increasing q/p order. The resulting lists (descending j) are:
```
candidate counts:
1,1,3,3,5,5,8,8,8,10,10,16,16,16,19,19,21,29,29,30,
31,37,41,42,47,55,56,61,72,79,93,107,134,164,220,341,508,1127
component upper bounds (colors + 1):
2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,
3,3,3,3,3,4,4,4,5,5,5,6,6,6,8,10,12,16
```
By the tree formula this gives **tree weight ≥2513/37500**, and the exact unconditional good-mass floor
```
μ({t: all 13 distances ≥1/25}) ≥ 1013/37500.
```
Since increasing radius by δ adds exactly 2δ to each individual bad mass (while radius≤1/2), any δ<1013/(37500·26) retains positive mass. Compactness and continuity of min_w ||wt|| allow equality for existence. Thus the same route proves that 13 speeds have a time at gap **40013/975000 ≈0.041039**, an improvement over the archived specific trivial-budget chain, not a claim of a record lower bound. The restriction is not on the speeds: they are arbitrary distinct positive integers. It remains far short of 1/14.

Exact reproducible threshold bank:
```python
from fractions import Fraction as F
from math import gcd,isqrt
def mass(a,b,m):
 g=gcd(a,b);p,q=sorted((a//g,b//g))
 x=(q-p)%m;y=(q+p)%m
 return F(4*p*q+x*x-m*x-y*y+m*y,m*m*p*q)
m=25;k=13
last=F(2,m*(m-1));tree=(k-1)*last
for j in range(38,0,-1):
 T=F(80-j,20*m*m)
 if T<=last:continue
 cap=F(1,4)/(F(4,m*m)-T)
 N=(cap.numerator-1)//cap.denominator
 V=[(p,q) for p in range(1,isqrt(N)+1)
    for q in range(p+1,N//p+1)
    if gcd(p,q)==1 and mass(p,q,m)<T]
 colors=[]
 for a,b in sorted(V,key=lambda v:F(v[1],v[0])):
  for C in colors:
   if all(mass(b*p,q*a,m)>=T for p,q in C):
    C.append((a,b));break
  else:colors.append([(a,b)])
 c=len(colors)+1
 tree+=max(0,k-c)*(T-last);last=T
assert tree==F(2513,37500)
assert 1-F(2*k,m)+tree==F(1013,37500)
```
Replay used cross multiplication for the mass tests to speed the integer arithmetic. For independent pair checking, on a grid of denominator m*p*q, p-bad arc endpoints are (mi±1)q; q-bad arc endpoints are (mj±1)p, clipped at 0 and m*p*q. Their overlap by merging increasing disjoint intervals equals the claimed numerator divided by m. At m=24 the same coarse coloring/threshold bank gives a negative lower bound (−2513/264960), so this is not a certificate at 1/24. A sharper bound on the component count or explicit additional non-tree refunds is the next test.

## Three fresh archived lenses and peer work

- [Multi-clock denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3), via [coupled clocks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md): group rational rays by ratio rather than absolute scale. Here finite candidate bounds derive from the pair Fourier error, not from log-independence hypotheses.
- [A₂₄ deep-hole theta audit](https://github.com/eliottcassidy2000/math/blob/a7c9075f03180a8e7f1127282a0993a6291f5aa4/04-computation/experiments/deep_holes_theta_20261022/all_holes_J2.out), from [numerology 25](https://github.com/eliottcassidy2000/numerology/blob/main/25/README.md): Coxeter number 25 is a shared numeral only; could a root-system coloring provide a sharper family of rational-ratio incompatibility colorings?
- [Hyperplane register](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2) via [proper-coset spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): the cost argument keeps outside incidences disjoint. The forest correction likewise avoids charging overlap twice on an active subset. No number-field or GRH implication.
- Peer [theta graph adaptive gap](https://github.com/eliottcassidy2000/each-problem/commit/d0fbbb2a662f056585218deefd3cfc7310b5e81e) distinguishes independent cycle registers from a globally coupled sum. The maximum spanning tree here gives a literal forest correction, but it can lose a joint event with multiple active forest components. Can typed theta corrections lower the graph-color certificate's remaining loss? The full LRC(14) and #151 are open.
