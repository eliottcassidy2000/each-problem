# S146: exact full-parity block rank at every endpoint order via exterior powers

**Proved all orders for full parity blocks; exact general degree-profile reduction.** This extends the archived S146 order-ten kernel. The preceding new S145 note independently recovered the n=7,8,9 numbers but the immediately following historical S146 had already proved them; the S145 note now records that provenance correction. Here the new theorem is a stronger block formula, not a new claim to those old ranks.

Read-only sources: [S146 full summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md), [order-ten upper kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier10_upper/PROOF.md), [lower certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier10/PROOF.md). The other S146 lanes give the [2pq wheel path distribution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md) and [finite FRACTRAN/TM odd-pair compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/machines/README.md). No Goldbach, twin-prime or unbounded machine theorem is inferred.

## 1. Complete degree-block dimension reduction

For r endpoint pairs and t named pooled interior vertices, let b(r,t) be the rational rank of the finite normalized signed diagram matrix from the preceding S145 extension. Its columns have matching P, parity markings ε with |ε|≤t and |ε|≡t mod2. Its rows are partial matchings Q, with a parity on each Q connector and unmatched endpoint arm; entries use 0 for cyclic or odd path closures, ±1 for even acyclic closures according to traversal reversal. Set b(0,0)=1 and no r=0,t>0 block.

Every all-order response rank is **exactly**
`d(n)=1+sum_{r≥1, 2r+t≤n} C(n,2r) C(n−2r,t) b(r,t).`

Lower bound: the S145 degree-saturation triangular argument chooses independent normalized rows in each diagonal block.

Upper bound: fix any old degree profile. Contexts exceeding old residual degrees are zero there. For each unused degree at an old vertex, attach a fresh even two-edge tail. This preserves admissible even path parities and sign ratios (each even tail contributes + in either traversal direction). If an untouched isolate acquires two such tails, it becomes an even path, changing the nontrivial component count by one but uniformly for the row. All vertices of old degree two remain untouched, all old endpoints now have one exterior incident chain, all old isolates may be treated as exterior-chain interior vertices. Discard disjoint even exterior components and exterior isolated vertices for rank purposes: each changes magnitude/sign by a row-only nonzero factor. Odd exterior components or cycles give zero. The resulting saturated normalized row is a partial matching/stub-parity diagram. Thus the restriction of any row is in the diagonal block span; summing ranks bounds the entire rank above. This proves equality, not just a one-sided lifted bound.

## 2. Full parity block closed formula

Whenever t≥r−1, every parity vector of the required total parity is feasible. For such a block,
`b(r,t) = (1/2) C(2r,r) C(2r−2,r−1)`.
This includes r=1. The formula does not require t to equal any fixed value, and the two total-parity variants have the same rank.

### Proof: endpoint sign gauge and Fourier split

Temporarily use all parities of all matchings (both total parities). For a fixed endpoint order and P, use reference direction lower→higher. Mark its incoming endpoints by i_P(v)=1, outgoing by 0. Likewise fix the directions of G connectors and arms. A switch α∈F₂^(2r) at endpoints toggles the parity of each P edge and G chain at its switched end(s). For each admissible full path, parity is unchanged because a switch touches two concatenated chains. The ratio of traversal signs is (−1) raised to the sum over switched endpoints v of 1+i_P(v)+i_G(v): at each visited endpoint one chain enters and one leaves. This splits into a column gauge (−1)^<α,i_P> and a row gauge (−1)^<α,1+i_G>. Thus the full row span is invariant under the commuting endpoint actions that shift each P parity by α_u+α_v and multiply by the column gauge.

Work over C, which preserves rational rank. The character indexed by w∈F₂^(2r) appears on the matching P precisely when w_u+w_v=1 on every P pair. Indeed the stabilizer switch at both ends of a pair has column sign −1, while a single endpoint switch acts by parity change and the indicated gauge. Hence w has r ones, P matches opposite shores, and that character space has one Fourier coordinate per bijection P of the two r-element shores. Its dimension is r!. In that coordinate Fourier projection of a row is, up to nonzero common normalization, the sum over ε of its entry multiplied by (−1)^sum k_e ε_e, where k_e=w at the lower endpoint (since i_P there is zero).

For each Q, all choices of exterior parities are endpoint switches of the all-even exterior chain choice: Q edges are disjoint, as are unmatched arms. In a single w-character span these switches merely rescale rows. It suffices to project the all-even choice.

For an alternating open path containing k old P edges, write l_e=1+ε_e mod2 for their lengths. The admissibility condition is sum l_e=0 on that path. Exterior signs upon reversal are +. The Fourier weight introduces a column sign (−1)^sum k_e and an exponent (rev_e+k_e)l_e, where rev_e=1 if the path traversal uses P edge backwards. Because the two w labels on a P edge differ, rev_e+k_e is exactly the w label at the source of the traversed edge. Summing over its even l assignments is zero unless that label is constant across the k edges, in which case the factor is 2^(k−1). This happens on every path exactly when Q also matches opposite w shores, provided no alternating cycle exists. Over all paths the nonzero magnitude is 2^|Q|. Thus after row/column gauge the w-block has rows
`F_Q(P)=1[P∪Q has no alternating cycle]`
for partial bijections Q between opposite shores. Q need not be complete.

### Proof: signed minors give the exact w-block rank

Identify P with a permutation matrix between r named positions, Q with a partial bijection from I to J. The directed partial permutation on I taking u to Q^(-1)P(u), where defined, has a cycle iff the alternating matching union does. Therefore F_Q(P)=det(I−A) for this partial permutation matrix A: a cycle gives an eigenvalue 1; absent cycles the matrix is nilpotent. Expanding principal minors,
`F_Q(P)=sum_{S⊆I} (−1)^|S| det(A_{S,S})`.
Each minor is a signed minor of P with row set S and column set Q(S). Conversely Möbius inversion over restrictions of Q expresses every such minor as a signed sum of F_{Q'} for Q'⊆Q. Arbitrary equal-size row and column sets occur. Hence the row span is exactly the matrix-coefficient span of all exterior powers of the r-dimensional permutation representation.

The standard sum-zero representation V has dimension r−1; the permutation representation is 1⊕V. Its exterior powers decompose as ∧^k V⊕∧^(k−1)V. The hook modules ∧^k V for k=0,...,r−1 are irreducible and pairwise inequivalent. For completeness: induction under S_(r−1) gives the two distinct irreducible summands ∧^k V_(r−1) and h∧∧^(k−1)V_(r−1), where h=(1,...,1,−(r−1)). For 1≤k≤r−2 the last transposition mixes them, as seen by wedging h with k−1 independent vectors supported in the first r−2 coordinates of sum zero, fixed by the transposition. The h image has nonzero component in V_(r−1) independent of those vectors. Orthogonality then mixes in both directions. No proper S_r-invariant sum of these two components survives. End cases are trivial/sign characters. Pairwise inequivalence follows from distinct normalized values at a transposition, (r−1−2k)/(r−1), obtained from the eigenvalues 1^(r−2),−1. For r=1 only the trivial module occurs.

Finite-group matrix-coefficient orthogonality gives total dimension sum_k dim(∧^k V)^2 = sum_k C(r−1,k)^2 = C(2r−2,r−1). This holds for each of the C(2r,r) orthogonal characters w. So full two-parity rank is their product. Every row is supported on just one total parity, because the sum of all edge parities must vanish. Switching any one endpoint maps the two banks into each other by invertible signed permutation. Both have half the total rank, giving the formula. □

## 3. Concrete consequences and controls

| r | rank within one Fourier character | full one-total-parity columns | rank b(r,t≥r−1) |
|---:|---:|---:|---:|
|1|1|1|1|
|2|2|6|6|
|3|6|60|60|
|4|20|840|700|
|5|70|15120|8820|
|6|252|332640|116424|

For r=6: (11)!!=10395, times 32 =332640, and C(12,6)/2 ×252=116424. Independent exact signed-minor rank checks modulo 101 for r≤6 gave 1,2,6,20,70,252, by listing all permutations P and all equal-size subsets I,J, reading det P_{I,J} as 0 or a signed permutation. These independently check the inner rank, not the full derivation extrapolated from data.

S146's r=4,t=2 block has 735 columns and exact rank679 (no change). For r=4,t≥3 the full parity theorem gives deficiency140 per degree profile, strictly stronger than lifting its 56 kernel directions. For every n≥11, the old upper bound can be improved by subtracting an additional
`140 C(n,8) sum_{t=3..n−8} C(n−8,t)`
for those profiles, disjoint from the earlier t=2 kernels. The old bound also counts r=4,t=2 profiles exactly, namely 56 C(n,8)C(n−8,2)=2520 C(n,10). Larger r full parity blocks give further explicitly independent deficiencies.

At n=11 the only unknown block type is r=5,t=1, having 4725 columns at each of 11 endpoint sets. All known blocks sum to 1,799,436; hence 1,799,436≤d(11)≤1,851,411. Moreover for each r=5,t=1 block, choose only the 945 columns whose sole odd pair contains a specified endpoint v. A single endpoint switch bijectively identifies those columns with the t=0 block, preserving the projected row span by signed row/column gauges, so its rank is at least945. This improves the lower bound to **1,809,831≤d(11)≤1,851,411**, versus the old 1,654,181≤d(11)≤1,874,511. Exact rank at r=5,t=1 and other truncated parity blocks remains open here. No claim that their rank is a simple minimum of column count and full-parity rank.

## 4. Cross-domain synthesis

S146's independent order-ten 56-dimensional kernel, the 2pq wheel's two-endpoint hole repair, and the ordered consume/restore FRACTRAN bit test supply three old concepts: named support, local complement and reversible state changes. The proof's endpoint switches preserve exact incidence, analogous to the latter compiler's restore step; the matching cycle determinant makes a genuinely different gluing criterion. Peer S120's original-coordinate cut-rank cost and S130's full named squared-Pfaffian collision make the need for exact retained signed modes particularly clear. This result is a concrete hook-representation mechanism for graph-harmonic carriers, not a claim that the unmarked tournament spectrum is complete or that Chan–Pak has been proved.
