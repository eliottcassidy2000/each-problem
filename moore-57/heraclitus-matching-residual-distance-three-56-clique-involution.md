# Saturated Moore-57 matching residual: distance-three clique cap 56 and a new paired involution

All statements conditional on a hypothetical degree-57 diameter-two Moore graph possessing the saturated 450-vertex induced matching (225 groups). Extend [Hadamard's local signed9-regular and distance-three geometry](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/hadamard-moore57-matching-residual-local-signed9regular-distance3-20261223.md) and [Fermat's parallel-contact budget](https://github.com/eliottcassidy2000/each-problem/commit/33c1dafcd49db1ed157de03ad02d1e7936cbed0e).

Let B be 450×2800 selected-endpoint incidence, M the mate involution on selected endpoints, C the exterior 48-regular adjacency. Recall BB^T=55I+J−M and BC=J−(I+M)B. The exterior graph has diameter three, with distinct vertices at distance three iff they share one selected endpoint. Each pair has at most one such endpoint. Let Q be a clique in the exterior distance-three graph, q its characteristic vector, m=|Q|. Then radius-one *closed* exterior balls around Q are disjoint (each size49). Thus m≤floor(2800/49)=57. Let U be the uncovered exterior vertices, u its indicator, k=2800−49m:
(I+C)q=1−u.

Multiplying by B, and using each selected endpoint's exterior degree56, gives the exact complement profile
```
M B q − B u = (m−56)1.
```
Write r_Q=Bq and r_U=Bu. The incidence square identity for a clique is ||r_Q||²=9m+2 binom(m,2)=m²+8m, since each Q pair shares exactly one endpoint. For an arbitrary exterior set of size k the analogous square is at most k²+8k, with equality precisely a distance-three clique.

## The last possible radius code is impossible

If m=57 then k=7, so the complement identity gives r_Q=1+M r_U, and
||r_Q||²=450+2·9·7+||r_U||² ≤450+126+105=681.
The clique identity instead requires 57²+8·57=3705. Contradiction. Since the exterior neighbors of any selected endpoint are a clique of size56, the exact maximum is 56. No assumption of regularity of a hypothetical code is required.

## Every maximal clique of size 56 has a marked mate

At m=56, k=56 and r_Q=M r_U, so ||r_U||²=56²+8·56. Equality in the pair-count bound forces U itself to be a distance-three clique. Its closed balls avoid Q, exhaust the same 2744 exterior sites except now U is in place of Q, and its uncovered set is exactly Q. Thus the 56-cliques carry a fixed-point-free involution Q↔U.

Every exterior vertex outside Q∪U has exactly one neighbor in each of Q and U, and no edges lie inside their union. On this equitable partition the quotient adjacency is
```
[[0,0,48],[0,0,48],[1,1,46]]
```
with eigenvalues 48,0,−2. In particular C(q−u)=0 and C(q+u−(1/25)1)=−2(q+u−(1/25)1). For an actual selected matched pair the two star cliques are mates by this construction; potential nonstar pairs are a new class of marked equitable decompositions, not asserted realizable.

If (Q',U') is another clique pair, with a=|Q∩Q'|, b=|Q∩U'|, symmetry of C gives |U∩Q'|=b and |U∩U'|=a. The signed vectors satisfy <q−u,q'−u'>=2(a−b), while centered union vectors have inner product 2(a+b)−112/25. The first identity holds in the 225-dimensional zero eigenspace; the second holds in the 224-dimensional −2 eigenspace under the known residual spectrum. Thus the marked involution gives a bona fide paired spectral code.

## Nonstar weight obstruction

Write r=r_Q on selected sites. From the full Moore identity A²+A=56I+J applied to q extended by zero on selected sites, using Cq=1−q−u and Cu=1−u−q, obtain
```
B^T r = 9·1 +55q −u.
```
Thus each Q block contains selected-point weights summing64, each U block sums8, every other exterior block sums9. If any r_a>9, every exterior block containing a must belong to Q (since others have weight-sum at most9). Hence all 56 such blocks exhaust Q and it is a star. In a nonstar clique, every r_a≤9. A point of weight9 cannot have a positive-weight mate (because U blocks have weight-sum8 and r_U(a)=r_Q(mate(a))). If a point of weight9 exists, its nine Q blocks through it have 72 distinct other selected endpoints; every other block containing that point belongs outside Q and can contain no other positive-weight point. The pair design therefore forces exactly those 72 other positive points and no more: support size73. The unrestricted 56-clique classification is not closed; the resulting support73 case is a concrete finite incidence target rather than an implied plane identification.

For every nonstar, the clique moment gives sum r=504, sum r²=3584. The mate profile and exterior length-two contacts give Σ_g r_a r_b=224 over the matched pairs: from each Q vertex exactly48 distinct U vertices have an exterior common neighbor (the 48 outside neighbors pair to distinct U vertices), while the remaining eight have one common selected endpoint. Therefore Σ_a r_Q(a)r_U(a)=56·8, and substitution gives the assertion. The signed incidence coefficients satisfy Σ_g(r_a−r_b)²=3136. This is an additional exact paired budget, with each r_a a small integer in the nonstar case.

## Archive bridges

- [Maximum-coclique shell perfect code ↔ projective plane](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/hadamard-moore-coclique-perfect-code-plane.md) uses the full Moore relation on a shell code to get a weighted incidence constraint. The present matching residual has a different degree and its new uncovered mate, not the same plane theorem.
- [343-residue third coclique and affine plane](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/moore57-343-residue-third-coclique-affine-subplane.md): the exact pair-count equality and marked excluded sites matter. Here equality at 56 enforces a second clique by a square-moment identity.
- [Moore rectangle two graph covers](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/riemann-moore-rectangle-two-covers-permutation-register.md): named row/column projections give a coupled rather than anonymous spectral decomposition. Our Q,U are actual mate cliques and identify two centered eigenspace signals.

Nothing here proves that the original saturated matching or a nonstar clique exists, nor rules out the unrestricted Moore graph.
