# The full position-run bank recovers the length-graded odd-cycle deck

Transfer 321/5413, actual index 57, [KPS S25g](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc). The source requested proofs of the consecutive-four and separated-pair pattern formulas and independence of the intervening gap. They are consequences of a stronger full position-run inversion theorem.

## Exact fixed-position forest identity

Let s_ij=A_ij−1/2 for distinct vertices, so skew. For a subset of the n−1 positions between consecutive sites of a Hamilton permutation, call sigma the sum over all permutations of the product of s on selected positions only. The selected positions break into maximal consecutive runs of edge lengths ell_1,...,ell_c. A run is an ordered skew path through ell_i+1 vertices; all other positions are singleton sites. If any ell_i is odd, reversing just that run gives a sign-reversing involution on permutations while leaving every other selected edge unchanged. Hence sigma=0.

If every ell_i is even, write d=sum ell_i. Assign disjoint named site sets U_i of sizes ell_i+1 to the runs and order the remaining n−d−c singleton sites. Summing the path orders in each run gives
sigma=(n−d−c)! sum_(ordered disjoint U_i) prod_i W_(T[U_i])(0).
So the value depends only on the run lengths (even their unordered multiset), not the positions of the gaps between them. This proves the archived gap independence at all orders, not just n=9. For given ordered positive run lengths, the exact number of placements is C(n−d,c): the c−1 internal gaps each use at least one unselected position, and distribute the remaining n−d−c unselected positions among c+1 gaps.

## Explicit general fourth-order coefficient

Let c3,c5 be directed triangle and five-cycle counts, and d33 the unordered disjoint triangle-pair count. From [pass320](https://github.com/eliottcassidy2000/each-problem/commit/c314a737bcac98f84263164e00da62d7b64303dc), W_U(0) on a 5-set is 1−c3(U)+2c5(U); on a triple it is −1/2+2·1[cyclic]. The only surviving four-edge patterns are one run of four, or two runs of two. Therefore:
- Consecutive four: sigma4=(n−5)![C(n,5)−C(n−3,2)c3+2c5].
- Separated two pairs: sigma22=(n−6)![C(n,3) C(n−3,3)/4−2 C(n−3,3)c3+8d33].
The second exists for n≥6; both are from direct named-set allocations. For n≥5 the general coefficient is
**w_(n−5)=(n−4)![ C(n,5)+ C(n,3)C(n−3,3)/8 − C(n−2,3)c3 + 2c5+4d33 ].**
Indeed there are n−4 placements of a single four-run and C(n−4,2) placements of two two-runs. At n5 the second term is absent and the same stated formula applies by zeros. At n7 this gives exactly −60c3+12c5+24d33+231 as archived.

The two positional patterns separately recover c5 and d33 once c3 is known. On the two n6 W-collision masks 16 and83 from pass320, sigma4 is 2 versus −2, and sigma22 is −3 versus5; summing 2sigma4+sigma22 gives the same w_1=1. Thus retaining two names resolves the first unmarked Hamilton-polynomial collision.

## Full inversion, all odd-cycle length partitions

Index by odd integer partitions lambda of n, including singleton parts. Choose any position pattern whose run vertex sizes are the nonsingleton parts of lambda (odd sizes), with the remaining positions singleton. Denote Sigma_lambda the unmarked positional sum using **integer skew signs 2s** on the selected edges; its selected-edge count is n−ell(lambda). Such a pattern always exists: concatenate the intended vertex blocks in any order and leave one unselected edge at each join.

For a cycle packing, form the atom-size partition mu of n by listing its odd cycle lengths and all uncovered sites as ones. Define C_mu=2^(#nontrivial parts of mu) times the number of such named disjoint packings. Different actual cycles on the same support count separately. Then
**Sigma_lambda = sum_mu A_lambda,mu C_mu.**
An explicit integer formula for A:
label the ell(mu) atoms, assign each to a labelled lambda-slot of specified total size. In each slot with r_j atoms (necessarily odd) weight by (-1)^((r_j−1)/2) E_(r_j), where E_odd are positive tangent/zigzag numbers E1=1,E3=2,E5=16,.... Sum those products over all assignments and multiply by 2^(n−ell(mu)).

Proof: the fixed-position run factorization assigns site blocks exactly once. Within each block, expand W(0) by the previous Hopf–Stirling transform: a local packing with r atoms contributes 2^c F_r(−1/2), where F_r(−1/2)=(-1)^((r−1)/2) E_r/2^(r−1). Multiplying across lambda-slots and rescaling by 2^(n−ell(lambda)) gives the displayed factor. The same factor also handles singleton slots and singleton permutations. No ordered cycle pack is counted twice: its sites dictate the atom assignment.

Only those mu that refine lambda by grouping odd parts contribute, so order partitions by decreasing number of parts. The matrix is triangular (if lengths coincide, a refinement is equality). Its exact diagonal is
A_lambda,lambda = 2^(n−ell(lambda)) prod_l m_l(lambda)!.
Indeed equal-length atom and slot totals force one atom per slot, yielding a bijection among slots of each size. Therefore the position-run bank of one read for every odd partition recovers the **entire unmarked length-graded packing deck**, and determinant is the explicit product of the diagonal. This is also the full weighted power-sum coefficient vector of the Rédei–Berge expansion. It is not the named physical pack graph. In particular reduction mod any prime p>n preserves invertibility; small primes can lose information, giving an integral observer different from scalar W.

Example n6, odd partitions in order 1^6, 3+1^3, 5+1, 3+3. Integer-sign matrix:
720, 0, 0, 0
-240, 24, 0, 0
96, -24, 16, 0
80, -16, 0, 32
For n7, partitions 1^7, 3+1^4, 5+1², 3²+1, 7:
5040, 0, 0, 0, 0
-1680, 96, 0, 0, 0
672, -96, 32, 0, 0
560, -64, 0, 32, 0
-272, 64, -32, -32, 64
The determinant product and independently reduced Smith factors for n=3…9 are:
- n=3: dimension 2, diagonal 6,4, |det|=24, Smith 2,12
- n=4: dimension 2, diagonal 24,4, |det|=96, Smith 4,24
- n=5: dimension 3, diagonal 120,8,16, |det|=15360, Smith 8,8,240
- n=6: dimension 4, diagonal 720,24,16,32, |det|=8847360, Smith 8,16,48,1440
- n=7: dimension 5, diagonal 5040,96,32,32,64, |det|=31708938240, Smith 16,32,32,96,20160
- n=8: dimension 6, diagonal 40320,480,96,64,64,64, |det|=487049291366400, Smith 32,32,64,192,960,40320
- n=9: dimension 8, diagonal 362880,2880,384,192,128,64,384,256, |det|=62051046025873430937600, Smith 64,64,64,384,384,384,5760,725760.
These exact finite Smith data are for the formal weighted C_mu coordinates, not a realizable-board lower bound.

Replay: for 16 random literal boards n=6…9 exhaustively enumerate Hamilton permutations and sum only named skew position products in 92 marked pattern tests (consecutive four, every feasible separated gap from the selected bank, and odd-run controls). Compare to the closed formulas exactly, with all signs integral before dividing by 16. All pass. The triangular assignment matrices are independently counted by recursion over distinctly labelled atoms and slot capacities, multiplying signed tangent coefficients at full assignment; row/column unimodular Euclidean reduction checks each Smith list. The proofs do not rely on the finite checks.

Three archive lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The peer's [length-graded flip generator](https://github.com/eliottcassidy2000/each-problem/commit/5bbdc1c90c590aea4c090c92c608ca2400d6c9f6) retains the physical pack-size and covered-length pair; this exact inversion recovers even the length partition beyond those two totals. The [factorial Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/c2a1a9969a025987dd15a16f0617684dd1e3dd7a) is a separate analogue of the formal index cost. No new unconditional theorem about maximal Hamilton counts follows.
