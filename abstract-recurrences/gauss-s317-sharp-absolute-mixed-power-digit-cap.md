# S317: sharp absolute mixed-power digit alphabet

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/RADIX_AND_CAPACITY.md) proves absolute mixed-power coverage for digit cap D≥(q+1)(h−1), q>h≥2 coprime. We determine the exact necessary and sufficient cap, not just an improved interval estimate.

Let S_n(D)={Σ_(i=0)^n d_i q^i h^(n−i): 0≤d_i≤D}. Then
⋃_(n≥0) S_n(D)=Z_(≥0)  iff  D≥q(h−1).
At the sharp cap every integer belongs to one of at most two adjacent levels that can be located by their total capacities. The proof uses the symmetric Frobenius wall and an exact residue-dependent bounded representation, not a normalized rational-base expansion.

## 1. The numerical semigroup and its symmetry

Write w_(n,i)=q^i h^(n−i), T_n=Σ_i w_(n,i), T_(−1)=0, and G_n for the additive semigroup of the w_(n,i) with unrestricted nonnegative integer coefficients. Each integer N has a unique normalized expression
N=d_0 h^n + Σ_(i=1)^n d_i w_(n,i),  0≤d_i<h (i≥1), d_0∈Z.
Indeed reduce mod h to determine d_n (q^n is a unit), divide by h and recurse. Normalizing a nonnegative expression uses the relation h w_(n,i)=q w_(n,i−1), moving carries downward, so N∈G_n iff d_0≥0. Hence its exact Frobenius number is
F_n=(h−1)Σ_(i=1)^n w_(n,i)−h^n = D_* T_(n−1)−h^n,
where D_*=q(h−1); also F_0=−1. For any integer N the normalized form of F_n−N has leading coefficient −1−d_0 and other digits h−1−d_i. Thus precisely one of N and F_n−N belongs to G_n. In particular these are symmetric numerical semigroups, and G_(n+1)⊂G_n since each new mixed power is h or q times an old one.

## 2. Necessity: a single level-two obstruction

At D=D_*−1 the positive integer F_2 belongs to no S_n. It exceeds D, so is not at level zero. Every S_n for n≥2 lies in G_2, where F_2 is missing. At level one, the capacity is D T_1, and its deficit from F_2 is
D T_1−F_2=h²−(q+h).
If the deficit is negative, F_2 exceeds capacity. Otherwise membership in S_1 would force the deficit in S_1⊂G_1 by digit complementation. Its normalized coefficient of q is h−1, because its residue mod h is −q, and its coefficient of h is h−1−q<0. Therefore the deficit is not in G_1. This proves the obstruction for D_*−1 and all smaller caps.

## 3. Exact bounded semigroup intersection at the sharp cap

Set D=D_*. For every n,
S_n(D)=G_n ∩ (D T_n−G_n).
The left-to-right implication is digit complementation. Prove the converse by induction (n=0 obvious). Suppose N lies in the intersection. Let r∈[0,h−1] satisfy N≡r q^n mod h, put r′=(D−r) mod h, K=(D−r−r′)/h≥0, and y=(N−r q^n)/h. Normalization of N and its complement gives
y∈G_(n−1),  D T_(n−1)+K q^n−y∈G_(n−1).
Here q^n belongs to G_(n−1) (it is q times its largest generator).

Choose the largest t∈[0,K] with y−t q^n∈G_(n−1) (the set is nonempty at t=0, and membership persists downward in t). If t=K, the complement of this remainder in the capacity D T_(n−1) belongs to G_(n−1) by the second membership above. If t<K, then y−(t+1)q^n∉G_(n−1), hence y−t q^n≤F_(n−1)+q^n. But
D T_(n−1)−2F_(n−1)−q^n
=(h−2)q^n+(h−2)D T_(n−2)+2h^(n−1)≥1
(using T_(−1)=0 when n=1). Thus the remainder's complementary deficit is at least F_(n−1)+1, in G_(n−1). By induction y−tq^n∈S_(n−1). The last digit r+ht lies in [0,D], giving an exact representation. This is also an explicit decoder: compute semigroup membership by modular normalization, binary-search for the largest t, then descend.

## 4. Every integer lies in one of two adjacent levels

For N≥0 select the least n with N≤D T_n, which exists since capacities diverge. For n=0 coverage is immediate. Otherwise N>D T_(n−1)=F_n+h^n, so N∈G_n. If C=D T_n−N is in G_n then N∈S_n by part 3. If C∉G_n, use the next-level symmetric wall:
F_(n+1)−N=C−h^(n+1).
This is not in G_n, since adding h^(n+1)∈G_n would otherwise place C there. It cannot be in G_(n+1) either. Symmetry of G_(n+1) now gives N∈G_(n+1). Its next-level deficit D T_(n+1)−N≥D T_(n+1)−D T_n>F_(n+1), because T_(n+1)>2T_n (q≥3, T_(n+1)=q T_n+h^(n+1)). Thus it belongs to G_(n+1), and N∈S_(n+1) by part 3. Larger caps preserve coverage.

For finite sanity checks, all tested coprime pairs 2≤h≤6, h<q≤10 agreed through 50,000 with the predicted least cap (among caps beginning at the Frobenius lower bound): e.g. (h,q)=(2,3) cap3, (3,4) cap8, (4,5) cap15, (5,7) cap28, (6,7) cap35. The level-two obstruction, not the finite census, establishes sharpness.

## Cross-index
- [S152 integral cut response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S152.md): a feasible flow is not automatically a gapless integer carrier; here a precise reflection intersection supplies it.
- [S224 first-occurrence structures](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S224.md): an explicit first-level obstruction beats indefinitely extending a census.
- [S243 primorial crossing-gap repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md): repair across a named wall requires the exact complement.
- [Kaczynski's entropy capacity for finite digit sums](https://github.com/eliottcassidy2000/each-problem/commit/59eccb6c4e9ede71e8171098aa6372cfce737c02) prices the opposite direction: a bounded alphabet can force a collision. Here the symmetric semigroup gives a full absolute decoder and precisely the cap at which coverage becomes possible. The arithmetic result is not a Hamilton-path realization; the source's physical bank capacity obstruction still applies.
