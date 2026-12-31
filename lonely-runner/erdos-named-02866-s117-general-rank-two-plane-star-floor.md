# S117: an all-rank-two four-coordinate plane floor

Transfer 584/5399, logical index 2866, klein:2026-07-02:S117. Actual [LRCLedgerAssembly.lean](https://github.com/eliottcassidy2000/math/blob/5a283a8bb68a1846e42c493894fb9d3fc986b387/04-computation/lean/TournamentH7/TournamentH7/LRCLedgerAssembly.lean) proves its fee-aware ledger from prescribed singles and pair floors; its general/drifting pair floor and c>=8 blocks are not proved by that arithmetic. Extend [S116 affine-line star deficit](https://github.com/eliottcassidy2000/each-problem/commit/05b170c7aa9d69314cc5c398c2212732420f1520) to general integer characters on a two-dimensional torus. Proof is mathematical, not a Lean replay.

## Results

For nonzero characters a_i in Z² of rank two, use Haar t in T² and intervals D_i={||a_i·t+alpha_i||<p/2}.

* At p=2/5 and four pairwise nonparallel characters, **safe measure >=1/25**, uniformly in every affine offset.
* For four rank-two characters with a parallel direction of multiplicity exactly two and no higher multiplicity, the same affine floor 1/25 holds.
* For **every unshifted rational two-plane in four coordinates not contained in any coordinate hyperplane**, safe Haar measure at h=1/5 is **>=3/140**, using the separately reviewed three-speed quarter-gap theorem only on the three-parallel-character branch.
* At p=1/7 and eight pairwise nonparallel characters, safe Haar measure >=23/392, with arbitrary affine offsets. This crosses the zero coefficient of the pairwise ledger, but is not a transfer to arbitrary physical one-dimensional time paths.

## A uniform nonadditive triple bound

For three pairwise nonparallel nonzero characters a,b,c choose the primitive integer relation

    q c = u a + v b,    q>0, gcd(q,u,v)=1, u v != 0.

Given the two endpoint phases U,V in the active arc of length p, they are independent uniform there by surjectivity of the integer torus map. The conditional c-phase consists of q equispaced lifts of (uU+vV)/q plus a fixed offset. Each lift weight is exactly 1/q. Indeed the restriction of c to the finite kernel of (a,b) has order q: the annihilator lattice is Za+Zb, as is also immediate from Smith normal form. This applies to every phase, including nontrivial determinant.

Call the triple additive if all three coefficients of the primitive relation have absolute value one. For every **nonadditive** triple at p=2/5 or p=1/7, we claim
    mu(D_a∩D_b∖D_c) >= p²/2,
regardless of which character is chosen as c.

For q>=2 and p=1/7 the fiber bound ceil(q/7)/q <=1/2 proves it. At p=2/5 it works for q=2 or q>=4; the exception q=3 is repaired exactly. Two of three offsets can be active only on a periodic strip of width p−1/3=1/15 every 1/3. Condition further on V; in units of period 1/3 the variation of uU/3 has length x=2|u|/5. The double-active subset occupies at most floor(x)/5+min({x},1/5) in that interval. Dividing by x gives at most 1/2: x=.4 or .8 directly; x>=1 use (floor(x)+1)/(5x)<=2/5. Thus conditional mean count <=1+1/2 of three lifts and the claim holds.

If q=1 and the triple is nonadditive, at least one of |u|,|v| is m>=2. Condition on the other endpoint. As this active phase varies, the third goes through an interval of length mp. Its maximum fraction in the danger arc is at most
    [floor(mp)p + min({mp},p)]/(mp).
For p=1/7 this is <=ceil(m/7)/m <=1/2. For p=2/5 write m=5k+r, 0<=r<5. The full 2k periods have fraction 2/5. The residual lengths r=2,3,4 have maximum fraction 1/2; r=0 contributes zero, and r=1 can have fraction one but k>=1, giving total <=1/2 since .8k+.4 <= (2k+.4)/2. This proves the bound in all nonadditive cases.

An additive triple still has mu(D_a∩D_b∖D_c)>=p²/4: q=1 and |u|=|v|=1, hence convolution of the two uniform intervals has periodic triangular density symmetric decreasing in circular distance (p<=1/2). The interval-length-p mass is maximized at its center, where it is 3/4. This bound is sharp at matching phases.

## A finite structural graph, not a finite speed census

For four pairwise nonparallel characters there are at most two additive triples. Indeed any two additive triples share a pair a,b, and, up to signs, the only possible third characters are a+b and a−b. They must be different up to sign, so both occur. Neither triple containing both a+b and a−b with a or b is additive (their sum or difference is 2a or 2b). Hence no third additive triple.

Choose a center c belonging to at most one additive triple. Of the three leaf pairs at least two are nonadditive; they share a leaf, giving a 1-versus-2 split. As in S116, the exact star surplus is E[(K−1)_+ 1[c absent]]. On that split the number of active cross pairs is at most (K−1)_+, where K counts active leaves. Each chosen nonadditive cross pair has measure >=p²/2 while c is absent. Bare star ledger is 1−4p+3p²=−3/25 at p=2/5; surplus >=p²=4/25. Net >=1/25.

For eight, fix any center c. The additive graph of the seven leaves is a linear forest: choose a sign for each leaf so its determinant against c is positive (nonparallel guarantees nonzero). An additive pair with c now differs by +c or −c, since the opposite sum would have nonzero determinant. Thus inside each coset of Zc, edges connect consecutive integer positions, so the graph is a disjoint union of paths. Order by components and along each path; cut the list after three leaves. Of the 12 cross pairs at most one is additive. If A,B are the active counts in the two shores of size 3,4, AB<=2(A+B−1)_+. The exact star surplus at p=1/7 is therefore at least
    (11 p²/2 + p²/4)/2 = 23/392.
The bare star ledger is zero. This is a uniform bound for arbitrary affine phases.

## Parallel branches and a complete unshifted four-plane floor

If some direction carries exactly two of four characters, and neither other character is parallel to that direction, parameterize this direction by a primitive integer vector. The two collinear danger arcs on its circle have common safe mass >=1−2p=1/5. Conditional on this coordinate, each of the two remaining nonparallel forms is uniform on the complementary circle. Union bound leaves at least 1/5 in that fiber, regardless of mutual parallelism. Multiplication gives >=1/25, with arbitrary affine phases.

If exactly three characters are parallel, rank two forces the fourth to be nonparallel. On the common direction the three speeds are integral nonzero multiples of its primitive character. For **unshifted** phases, the independently reviewed [Littlewood quarter-gap proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4) gives safe mass >=1/28 at threshold 1/4 except the primitive AP {1,2,3}. Lowering threshold to 1/5 preserves that bound; the AP itself has mass 2/15 at 1/5, by clipping the half-circle interval [1/5,4/15] and reflecting. Duplicate absolute speeds collapse to <=2 constraints and have safe mass >=1/5 by union bound. On each safe direction fiber the fourth has uniform phase, yielding factor 3/5. Hence safe mass >=3/140. This completes the unshifted rational two-plane statement, using the reviewed quarter-gap result as an explicit external theorem. Arbitrary affine phases on a three-parallel direction can cover the circle (e.g. identical character and phases 0,1/3,2/3 at p=2/5); we do not claim the unshifted result there is affine.

A rational two-plane in R⁴ induces the connected subtorus obtained from its saturated integral lattice; coordinate projections in an integral torus parametrization are exactly integer characters. Nonzero coordinate forms are precisely the non-coordinate-hyperplane assumption. Hence the argument concerns the entire Haar plane, not simply one collision line.

## Fresh archive lenses

- [Balanced additive-relation Fourier kernels, LEM-008](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098): primitive triangle frequencies are the exact moment register. We use its geometric finite-fiber counterpart for the nonadditive tariff.
- [Random tree quadratic rank: path versus star](https://github.com/eliottcassidy2000/math/commit/f80a78ef4b8984094babb6a0ea23c13823566508): graph shape, rather than edge count, determines what the quadratic reads. Here additive paths select the star's nonadditive cross-pair surplus.
- [Ramified Frobenius whole quotient Smith criterion](https://github.com/eliottcassidy2000/math/commit/235476383c5f77c4075ae678788817f914d6a110): marked quotient vs a subquotient matters. We retain the actual annihilator Za+Zb; the middle character's order on its kernel is precisely the quotient denominator q.

Peer bridge: [Euclid's genuine rank-plane positive gap](https://github.com/eliottcassidy2000/each-problem/commit/f399ce06a59ab7a26a3afec5d2666f195b0cb25b) uses a collision line and a positive Fourier transport back to the circle. These floors quantitatively replace the tiny Haar safe-box estimate on every unshifted rank-two plane. The general finite-frequency-to-actual-circle transfer and sharp four-speed gap remain separate; a Haar measure floor does not by itself bound an arbitrary one-dimensional path. The explicit S117 fee arithmetic still needs the actual drift/window hypotheses.
