# The marked Collatz tree as a heptagonal cover: sharp Banach-growth exponent versus 7/4 credit

31 December 2026. Triggered by Eliott's screenshots of the pentagon collapse, in which 2,300 triangles fold away and the surviving tree contracts to its root. A topological retraction does not determine the integer parent map. The following is an exact metric bridge and an obstruction to a uniformly cheap contraction, not a proof of Collatz.

## 1. The literal graph dictionary

Use T(1)=1, T(n)=n/2 for even n, T(n)=(3n+1)/2 for odd n>1. The basin B={n: some T^j(n)=1}, with the root self-loop removed, is a rooted tree. Its two possible reverse branches at v are D(v)=2v and E(v)=(2v-1)/3, latter only when v=2 mod 3. The root has just the even child; every nonroot has one parent and at most two children. Distinct legal reverse words from the root cannot give the same integer, by the unique forward trajectory and first-hit time.

The cubic one-skeleton of the regular {7,3} hyperbolic tiling has a trivalent universal graph cover, the infinite cubic tree. The same holds for the ordinary graph covers of the {5,3} spherical and {6,3} Euclidean maps, regardless of their different surface curvatures. Choose an oriented lift of a root edge in that cubic tree, and at every nonroot order the remaining two edges by the lifted cyclic rotation. Map legal even-reverse and odd-reverse children into these two slots; prune all illegal words. Recursion gives an exact marked rooted graph isomorphism from B to that pruned subtree. It is not a graph isomorphism to the heptagonal tiling itself, whose face cycles would identify addresses, nor does it say that every positive integer is in B. The old surface-curvature trichotomy is [geometry 5/6/7](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/geometry_567_collatz_observers_20261004.md): curvature alone cannot distinguish graph universal covers.

This is the precise analogue of the photographed tree after removing physical triangular faces: the rooted tree survives only after preserving literal connections. Collatz's missing statement is that all positive labels enter that one tree.

## 2. Minimal edge tariff for an actual metric contraction

This lemma applies to any rooted functional tree with parent P and absorbing root r. Fix q in (0,1), and a positive baseline g(x)>=1 on nonroot vertices. Set g(r)=0. Define
```
L_q(x)=sup_{j>=0} q^(-j) g(P^j x).
```
The finite-value set is exactly the root basin: a nonterminating path has g>=1 and hence unbounded supremum. On the basin it is a maximum; it obeys L_q(Px)<=q L_q(x) and L_q>=g, and is pointwise least among all weights with those inequalities. Give each edge (x,Px) length L_q(x). The parent map is a q-contraction in the resulting path metric: every edge maps to the next parent edge, at most q times its length, or collapses to the root. This also holds for the continuous piecewise-linear extension to the geometric tree, by mapping each edge linearly onto its parent edge. Because lengths>=1, the vertex metric is uniformly discrete and complete. The geometric realization is complete as well: a bounded-radius ball meets finitely many edges when the tree is locally finite; for the accelerated odd tree, which may have unbounded valence, a Cauchy sequence near a common junction converges to it, and crossing infinitely many whole edges is impossible. For the radial distance R(x), one has
```
L_q(x) <= R(x) <= L_q(x)/(1-q).
```
Conversely ANY q-contracting metric with radial distance at least g(x) must dominate L_q(x), by iterating the contraction inequality. Thus the minimum edge envelope is canonical up to the geometric factor 1/(1-q), not an unknown arbitrary change of coordinates.

For the shortcut Collatz tree, if g(n)=n^a (n>1), and a q-metric has c n^a<=d(n,1)<=C n^b for all n>1, then Mersenne starts x=2^k-1 have T^j x=3^j 2^(k-j)-1 for j<=k. At j=k this forces
```
b >= a log_2 3 + log_2(1/q).
```
In particular there is *no* global q<1 contraction radial-comparable to the same power n^a on both sides. This extends the archive's [Kawasaki audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md) beyond the ordinary Euclidean metric.

## 3. A sharper exact bridge to the 7/4 halving credit

On odd positive integers use the accelerated map P(u)=(3u+1)/2^k with k=v_2(3u+1), fixing 1. Write u_j=P^j(u), K_j=sum of the first j valuations. For a convergent start let tau be its first landing time at 1. The prior [minimal-credit theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) uses
```
D_j=7j-4K_j, M(u)=sup_j D_j.
```
For u>1 the maximum is before landing: the final valuation is an even k>=4, and thereafter k=2, both lower the debt. The minimum nonnegative finite credit at u is M(u); its finiteness everywhere is equivalent to Collatz, not established by a Haar result.

The correct metric factor for the 7/4 valuation target is q*=3/2^(7/4), not 4/7. This is a true contraction factor (<1). Set g(u)=u for odd u>1, g(1)=0. Exact affine multiplication on every prelanding prefix gives
```
q*^(-j) u_j/u = 2^(D_j/4) product_{i<j}(1+1/(3u_i)).
```
Therefore
```
2^(M(u)/4) <= L_{q*}(u)/u
             <= exp(2/9) tau^(1/9) 2^(M(u)/4).
```
The lower bound reads the maximum debt at its own marked prefix. For the upper bound, the prelanding odd integers are distinct. All except possibly u_0 are coprime to 3 and at least 5, so their increasing list is bounded below by 3i+1 for i>=1. Thus sum 1/(3u_i) <= 1/9 + (1/9)H_(tau-1) <= (2+log tau)/9. Use log(1+t)<=t. This retains the literal finite source, unlike a free formal branch contraction (compare [signed halving returns](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-signed-contraction.md)).

The prior debt proof also gives q0=(10/3)/2^(7/4)<1, and
```
tau <= 1 + [log(u/3)+(M(u)/4)log 2]/(-log q0).
```
Indeed u_j>=3 before first landing while its exact upper estimate is u 2^(M/4) q0^j. Hence there is an exact exponent equivalence, including +infinity if no such estimates exist. Let A_* be the infimum of A>=0 for which M(u)<=A log_2 u+B for every odd u>1 (requiring finite M). Let b_* be the infimum of b for which a q*-contracting metric on every positive odd integer has radial n<=d(n,1)<=C n^b. Then
```
b_* = 1 + A_*/4.
```
Any feasible b forces finite M and its logarithmic bound by the lower envelope. Conversely a feasible A bounds tau=O(log u), and the envelope bounds give a metric for every b>1+A/4; the logarithmic factor is absorbed into u^eta, eta>0. The equality is an infimum statement, not a claim the endpoint exponent is attainable.

The Mersenne odd run x=2^(k+1)-1 has at least k successive valuations all equal to 1, making D_k=3k. Therefore A_*>=3 and *b_*>=7/4*. The number 7/4 appears as the exact unavoidable exponent floor for the contraction metric at the corresponding halving target, not as a made-up radial contraction ratio. A bound achieving the exponent up to arbitrarily small losses would be an extremely strong quantitative Collatz theorem; this work does not supply it.

The accelerated odd tree has countably many children at fertile nodes, so its path metric is on the compressed tree; the cubic heptagonal-cover isomorphism applies to the uncompressed shortcut tree, with those odd arrows subdivided into their actual halving paths. Do not confuse these two clocks.

## 4. Integer replay on the 2000 bank

For odd starts 3..1999, 999 starts and 24,688 accelerated steps, each reaches 1. Max debt 53 occurs at u=703, j=43, K_j=62 and u_j=50165. The largest normalized envelope L_{q*}(u)/u^(7/4) is attained at u=27, j=32, K_j=44, u_j=3077, debt 48. Its exact fourth power is 2^(7*32)*3077^4/(3^(4*32)*27^7), giving ratio about 374.1454905. The longest time in this bank is 66 odd steps at 1161. These are computed by direct integer orbit replay and comparing the exact fourth-power fractions via cross multiplication, not by floating-point optimization. The finite maximum is not evidence of a uniform bound on all u.

## Scope and connections

The preceding note merges three real archive roots: the geometry 5/6/7 marked graph carriers, the Banach/Kawasaki counterexample, and the algebraic first-return debt envelope (also the signed return obstruction). It responds to Lagrange's observation that radial scaling on the collapsed tree is a true contraction while a triangle fold fixes an edge and is not. The additional burden is the arithmetic tariff on root distances. The new pentagon images give a geometric claim regarding a finite contractible set, not a verified coordinate certificate and not an integer descent proof. The Collatz global conjecture remains open.
