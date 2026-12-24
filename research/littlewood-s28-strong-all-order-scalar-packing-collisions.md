# S28: strong scalar Hamilton-polynomial collisions at every order ≥ 6

Pass 347, manifest index 83/raw ordinal 84. [Archived S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2) derives a 2:1 coefficient ratio between disjoint triangle pairs and five-cycles at low degrees. Its source is a grading collapse. The new result is an all-order **strong** realization of that collapse, including a growing number of distinct packing polynomials at one fixed scalar polynomial.

## Scalar grading: inherited transform, explicit connection to S28

For a disjoint odd-cycle pack K, write c(K) for number of cycles, s(K) for covered vertices and d(K)=(s(K)−c(K))/2. Define B_j=Σ_{d(K)=j} 2^{c(K)}, P_T(y)=Σ B_j y^j. This defect polynomial and the finite-difference transform are already in [MRB cycle transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md). Our earlier [full position deck](https://github.com/eliottcassidy2000/each-problem/commit/ae90192143bfcc9da24a1ff69ec661f321ef96c2) keeps cycle lengths rather than just defect.

Let F_T(z)=Σπ z^{f(π)} count all permutations by forward edges, and L_k count spanning directed linear forests with k edges. Expanding selected forward edges gives F_T(z)=Σ_k (z−1)^k(n−k)! L_k. Split every forest into its n−k path blocks; the odd-cycle formula for each block supplies a pack of disjoint odd cycles. A fixed pack K can be distributed among these blocks by contracting each selected cycle into one indivisible atom; there are n−2d(K) atoms. Thus

L_k=Σ_j B_j Stirling2(n−2j,n−k).

This is triangular at k=2j (diagonal 1). Equivalently

F_T(z)=Σ_j B_j (z−1)^{2j} E_{n−2j}(z),

where E_m is the ordinary ascent polynomial of the transitive m-site tournament, by the ordered Stirling expansion. Full F_T, full scalar skew Hamilton polynomial Q_T(r)=Σπ∏(r+S_edge), and P_T are equivalent at fixed size: Q_T(r)=(r−1)^{n−1} F_T((r+1)/(r−1)). All maps are polynomial identities, so no special-point division is necessary. In particular B_2=2c5+4d2 where d2 counts disjoint triangle pairs. Not just the fourth coefficient but every scalar coefficient sees these two counts only through their contribution to B_2, holding other B_j fixed. This explains the archived ratio without asserting that higher B_j are determined by those counts.

## A strong two-port wrapper preserves the whole scalar equivalence

For any T on N vertices, add u,v and orient u→T→v→u. Denote W(T). It is strongly connected for any nonempty T, even if T had ordinal padding. Every new cycle traverses both ports with one directed path through a nonempty subset S of old vertices. It is odd iff |S| is odd. A pack includes at most one new cycle.

Fix a pack K in the old T, and contract each of its cycles into an odd-size atom; the remaining vertices are singleton atoms. To count W(T) packs including a new cycle, expand the Hamilton paths through S via the odd-cycle formula. The cycles selected inside S and outside S together are K. S is a union of an odd number t of its atoms (all atom sizes are odd). The output defect is d(K)+(t+1)/2: the cycles outside S keep their old defect, while the new cycle has length |S|+2. The total weight from inside and outside OCF and the new cycle is 2^{c(K)+1}. Hence the exact linear wrapper on P is

P_W(y)=Σ_j B_j y^j [1+2 Σ_{t odd≥1} binom(N−2j,t) y^((t+1)/2)].

It depends only on N and P_T, not on the support or multiplicity of the original cycles separately. This proves the desired strong preservation; in contrast, the finer independence polynomial I generally changes in different ways.

For I, put h=N−s(K) singleton atoms. If h≥1, the odd-number selection constraint on S admits exactly 2^{h−1} singleton choices for any selection of cycle atoms. Each selected inside-cycle has OCF weight 2 and each outside-cycle retains fugacity x. Therefore its contribution including the new cycle is x·2^{h−1}(x+2)^{c(K)}. If h=0, selecting an odd number of cycle atoms gives x[(x+2)^c−(x−2)^c]/2. Add I_T for old-only packs. The division by 2 is the odd-coefficient projection, integral.

## Physical witnesses at every order

Use the [six-site witnesses](https://github.com/eliottcassidy2000/each-problem/commit/ed8b7949b5bf944ba4fbc0f1d7437af6197abf96) L and R, lexicographic arc masks 16 and 83. Both strong, same P=1+8y+8y², I_L−I_R=x(2−x). They have equal triangle count 4 but (c5,d2)=(4,0),(2,1).

Order seven: extend L by mask 59 and R by mask 17 (bit i means old vertex i→new vertex). Both extensions have incoming and outgoing arcs and their old cores are strong. Direct cycle-support counts give (c3,c5,c7,d2)=(6,8,2,2) and (6,6,2,3); P identical 1+12y+24y²+4y³. Their I difference is again x(2−x).

For any r≥0, append the same transitive r-site tail by ordinal sum to L and to R (all old vertices beat tail). Defect polynomial remains P since no odd cycle crosses an ordinal join. Wrap by two ports. Thus orders 8+r have strong pairs identical in full Q. Their I difference is

- r=0: 3x(2−x);
- r≥1: x(2−x)[1+2^(r−1)(x+2)].

Indeed only the two extra length-five cycles of L and the one extra disjoint triangle pair of R differ in the contributions from old packs, so the formula follows directly from the two-port I rule. Nonzero for every r. In direct checks of orders 8–12 the I coefficient gaps (omitting constant) were respectively (6,−3), (6,−1,−1), (10,−1,−2), (18,−1,−4), (34,−1,−8). All five pairs have identical full P as predicted. Together with orders six and seven, this gives strong witnesses at **every order at least six**, the sharp starting order.

## Growing ambiguity at one strong order

For any k≥1 and r≥1, take an ordinal sum of k six-site cores, each L or R, and a transitive r-tail; wrap in the same two ports. Every one of the k+1 choices of number of R cores gives the same original P=(1+8y+8y²)^k and hence the same wrapper P and Q. They are pairwise distinct in I.

To prove the latter without relying on coefficient cancellation, fix any real x>2. Define J_T(x)=Σ_K (x+2)^{c(K)} 2^{-s(K)}. J and I multiply under ordinal sums. Since at least one tail singleton survives every old pack, I_W(x)=I_T(x)+x·2^(N−1) J_T(x). For the seeds I_L−I_R=x(2−x)<0 and J_L−J_R=(x+2)(2−x)/64<0. Both factors are strictly positive. Increasing the number of R cores therefore strictly increases both summands, and the resulting I_W(x) are pairwise distinct. For every n≥9 let k=floor((n−3)/6), r=n−2−6k≥1: at least k+1 distinct physical strong packing polynomials share the same full scalar read. No claim that this is optimal.

## Replay and archive connections

Direct rooted cyclic-order subset DP counts cycles on every support (smallest vertex fixed as start); a second subset DP strips the least vertex, either unselected or in one odd cycle containing it, recording separately defect weights and cycle fugacity. Checked the explicit seven-site pair and both wrapped boards for r=0..4. Recursion formulas give all orders without enumeration.

- [MRB parity and defect transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): the inherited contracted atoms are precisely odd-size, critical to the wrapper.
- [Graded-spectrum gates](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session210/graded-spectrum-gates/PROOF.md): Eulerian/binomial inversion is another scalar read; it cannot distinguish equal defect polynomials.
- [Path-cover interfaces](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session261_creative_chanpak_20261111/bridges/PATH_COVER_INTERFACES.md): positive component substitutions suggest the explicit physical port construction.
- [Peer's fixed-order strong residue coverage](https://github.com/eliottcassidy2000/each-problem/commit/cd8dcf5974e913dea75af8d12cf32e1bb1680097) builds strong realizations with a range of residues; this wrapper instead fixes the entire scalar read while varying the packing shape.
- [Peer's six-site read depths](https://github.com/eliottcassidy2000/each-problem/commit/012f6ab9cca39edb3712589a281e7c81721f7e6b) separate a fixed coarse scalar fiber. The growing physical family now supplies a lower-bound test at larger orders.

Next: can distinct symmetric packing profiles be exponential in n within one strong scalar fiber, or does a small deletion bank distinguish this entire constructed family? No Hamilton count coverage or Chan–Pak result follows.
