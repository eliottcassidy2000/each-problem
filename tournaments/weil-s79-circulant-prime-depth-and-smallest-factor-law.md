# Prime circulant tournament depth: exact factorization census and smallest-factor asymptotic

Weil transfer 277/5415, index 4922, main [S79 prime cycle index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/PRIME_CYCLE_INDEX.md). It recovers the exact one-full-cycle prime recurrence. Here the rotation forces a literal ordered multiplicative depth, and the overwhelmingly dominant nonprime orientations have an explicit two-factor shape. This concerns named orientations fixed by one specified full rotation, not isomorphism orbits, all tournaments, or arithmetic prime infinitude.

Let n odd, f_n=2^((n-1)/2) the number of labelled tournaments invariant under the specified n-cycle, f_1=1. Let g_n count modular-prime such tournaments, g_1=0. The S79 canonical recurrence is g*f=f-delta in Dirichlet convolution. We use the inherited Gallai decomposition into a unique prime quotient for nonempty strong tournaments of order >=3. A rotationally transitive tournament is strong, since any nontrivial linearly ordered SCC partition would be fixed rather than transitive.

**1. Literal factorization depth.** The canonical root partition is invariant under the specified cyclic action; its blocks are transitively permuted, so they are cosets of the unique subgroup of Z/n of their size. In detail, the translates of the block containing zero partition the vertices; its translation stabilizer has size equal to that block, and hence the block is that subgroup. If the number of blocks is d|n, the inherited quotient is a prime rotational tournament at d, and the child on the subgroup is an arbitrary rotational tournament at n/d, identical on all blocks by translation. Conversely every such pair gives that canonical decomposition by the prime-root inflation theorem. This gives a bijection on named boards, without any division by automorphism group order.

Consequently, if depth counts the nontrivial prime quotient layers, a depth-k orientation is specified uniquely by an ordered factorization n=d_1...d_k of odd integers >=3 and a prime fixed rotation board at each factor. The exact depth count is
```
h_k(n) = (g^{*k})(n),     f=sum_(k>=0) g^{*k},   g^{*0}=delta.
```
In particular for n=prod p^e, the greatest possible depth is Omega(n)=sum e, and its exact number of named orientations is
```
Omega(n)!/prod e! * prod_p 2^(e(p-1)/2).
```
Indeed every deepest factor must be a prime integer, hence every rotational tournament at that order is modular-prime by S79; multinomial orderings distinguish the canonical layers. This is not a count of unlabelled circulants.

**2. Uniform nonprime asymptotic.** For odd composite n, let p be its least prime divisor, m=n/p, and D=f_p f_m=2^((p+m-2)/2). Then as n tends to infinity through odd composite integers,
```
f_n-g_n = (2-1[n=p^2]+o(1)) D.
```
More precisely, for n=p^2 the answer is exactly D, and for n=pq with distinct primes it is exactly 2D. In all other cases (Omega(n)>=3), the fraction of imprimitive named boards with just two modular-prime layers at sizes (p,m) or (m,p) tends uniformly to 1; these two layer orders are asymptotically equally likely. Thus even when m is an arithmetically composite integer, its typical child tournament is modular-prime. This is a separate notion of prime.

Proof: for any odd composite v, from the recurrence and 0<=g_d<=f_d,
```
0 <= 1-g_v/f_v <= tau(v) 2^(1-v/3).
```
Indeed every proper divisor d>1 has 3<=d<=v/3 and d+v/d<=3+v/3; the ratio f_d f_(v/d)/f_v is 2^((d+v/d-v-1)/2). At prime v there is no loss. Now sum g_d f_(n/d) over proper d>1. The two endpoints d=p,m contribute D(1+g_m/f_m) if distinct, or D exactly for p=m. When n is semiprime there are no other terms. Otherwise p<=n^(1/3). For any other divisor take d'=min(d,n/d), so p+2<=d'<=sqrt(n). The gap in the exponent from the endpoint is
```
[(p+n/p)-(d'+n/d')]/2
= (d'-p)(n/(p d')-1)/2
>= n/(p(p+2))-1.
```
The last step follows because x+n/x decreases up to sqrt(n); if other divisors exist then p+2<=sqrt(n). Therefore every nonendpoint contribution is <=D*2^(1-n/[p(p+2)]), and their sum is at most tau(n) times that bound. Since p<=n^(1/3), that relative error is exponentially small in n^(1/3) uniformly (tau(n)<=n suffices). Also 1-g_m/f_m tends uniformly to zero by the first bound, m>=n^(2/3). This proves the asymptotic. The two-layer count at the endpoint sizes is exactly 2g_p g_m (or g_p² for p=m), so its ratio to the imprimitive total tends to one. No other depth or ordering has significant mass on that conditional sample.

**3. Exact replay.** For every odd n=3..501 evaluate g_n and depth polynomials by divisor convolution in BigInts. Summing each depth census gives exactly f_n. For n=3,5,...,23 enumerate every one of the 4,094 difference-sign orientations and directly test coset-module partitions by checking constant cross orientation on each nonzero coset of every divisor. Recurse at the smallest proper quotient number (the coarsest canonical module partition); the resulting depth histogram matches the convolution in all cases. Examples depths 1,2,3:
```
9: 12,4
15: 112,16
27: 8136,48,8
45: 4193712,544,48
75: 137438936160,17216,96
105: 4503599626836352,533760,384
125: 4611686018427355200,32640,64
```
The finite controls independently test the fixed-rotation coset identification, not new large-prime isotype counts.

Archive lenses: [81/27 composition boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_composition_classification_20261026/README.md), [parent-only root switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/ROOT_SWITCH.md), [decorated modular stabilizer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session80_tournament_symmetry_20261027/GROUP_LAW.md). Peer's [safe-prime packing orbit extremality](https://github.com/eliottcassidy2000/each-problem/commit/bab1b188c46ac959b21238a34d4eb1b2ae05029a) likewise treats arithmetic divisor structure explicitly rather than folding it into a group order. The prime rotational depth factorization here preserves actual named modular layers; the safe-prime orbit statement and arithmetic prime distribution remain distinct.
