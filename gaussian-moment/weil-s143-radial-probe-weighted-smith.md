# S143 — exact radial-probe Smith spectrum and a finite marked angular certificate

Historical source [S143 THM-1645](https://github.com/eliottcassidy2000/math/commit/610b710df32ca2624233db563b3dec73f197afa5), which isolated the missing radial inference L(g)=0 ⇒g=0; that inference is false for one scalar read. The later [Wilson face-isolation proof](https://arxiv.org/abs/2607.23887) settles the qualitative two-real-variable theorem without adding radial marks. Here we quantify exactly how to repair the historical projection when named radial marks ARE available. The underlying Laguerre orthogonality is classical; see [NIST DLMF §18.3](https://dlmf.nist.gov/18.3).

## 1. Consecutive radial marks: exact Smith form
For a fixed positive integer gamma shape alpha, let L_alpha(v^k)=(alpha)_k. A polynomial g(v) of degree <=K can be reconstructed from y_j=L_alpha(v^j g), 0<=j<=K. The coefficient-to-read matrix H has H_ij=(alpha)_(i+j). It has exact integral Smith form
diag(j! (alpha)_j : j=0,...,K).
Proof: the monic Laguerre family l_j(v)=(-1)^j j! L_j^(alpha-1)(v) has integer coefficients, e.g.
l_j(v)=sum_(k=0)^j (-1)^(j-k) binom(j,k)(alpha+k)_(j-k) v^k.
It is unitriangular in the monomial basis. Under normalized gamma weight the orthogonality norms are j!(alpha)_j (also immediate by Rodrigues and j integrations by parts). Thus this integral change of basis in both domain and row-probe space sends H to the displayed diagonal; each entry divides the next because the ratio (j+1)(alpha+j) is integer. In particular for alpha=1 the invariants are exactly (j!)². This is stronger than determinant nonvanishing: it lists every integral read defect.

If ỹ_j=L_alpha(l_j g)=sum_k [v^k]l_j y_k, the coefficient of l_j in g is exactly ỹ_j/(j!(alpha)_j). For known integer coefficients, the transformed reads are independently divisible by their named norms, and no other compatibility exists. The mod p^e image size is p^(sum_j max(0,e−v_p(j!(alpha)_j))). For alpha=1, the number of visible coordinates mod p is min(K+1,p), and v_p((j!)²)=2 sum_(r>=1) floor(j/p^r). All higher bits of the marked reader have a precise loss. Over C the K+1 count is optimal for an arbitrary polynomial g because fewer linear functionals have nontrivial kernel (this does not assert minimality for correlated rows g arising from an actual P).

## 2. Sparse radial marks: weighted p-ordering gives the full spectrum

Let arbitrary distinct nonnegative exponents k_0,...,k_(s-1), known support g=Σ c_i v^k_i, read y_j for j=0,...,s-1. Then H_ji=(alpha)_(k_i+j) = w_i (alpha+k_i)_j with w_i=(alpha)_(k_i). Since (alpha+k)_j is a monic integer polynomial of degree j in k, an integral unitriangular row basis change takes H to weighted Vandermonde M_ji=w_i k_i^j.

At any fixed prime p, choose nodes greedily: after choosing a_0,...,a_(j-1), select the remaining exponent a_j minimizing
c_j = v_p(w_(a_j)) + sum_(l<j) v_p(a_j−a_l).
Then **the p-adic valuations of the Smith factors are exactly c_0,...,c_(s-1)** (nondecreasing).
Proof: put the columns in selected order and take the monic Newton row basis F_j(x)=prod_(l<j)(x−a_l). Matrix becomes upper triangular with diagonal w_(a_j) F_j(a_j); this pivot divides every entry to its right in its row over Z_p by the greedy rule. Column elimination removes the right entries without touching lower rows because the pivot column vanishes in them. Iterate. The minimum over each shrinking candidate set cannot decrease when one extra nonnegative valuation is added; thus the diagonals are already ordered by divisibility over Z_p. This proves full local Smith classification, not just determinant or a minimal basis guess. It also yields an algorithm from the actual named exponent set. It is a weighted extension of the unweighted residue ordering; no assertion about uniqueness among ties is needed.

Determinant absolute value is prod_i w_i prod_(i<j)|k_j−k_i|. Over C, s reads suffice and are optimal for arbitrary supported g; over p^e use the same image-size formula with c_j. For alpha=1, support {0,2,3,11}, the invariant factors over Z are 1,2,36,31614105600, assembled from exact p-adic spectra:
- p=2: valuations 0,1,2,11; greedy order 0,3,2,11
- p=3: valuations 0,0,2,6; greedy order 0,2,3,11
- p=5: valuations 0,0,0,2; greedy order 0,2,3,11
- p=7: valuations 0,0,0,1; greedy order 0,2,3,11
- p=11: valuations 0,0,0,2; greedy order 0,2,3,11
- p=13: valuations 0,0,0,0; greedy order 0,2,3,11
No additional prime can occur, since primes of the determinant divide either a factorial weight or an exponent difference. The archival 2/3/11 odd-square prime motif is a numerical echo here; no claim that this particular Smith spectrum explains its primality extremum. Exhaustive exact minor checks: 4200 cumulative valuations over all 4-subsets of {0,...,7}, alpha=1,2,3 and p=2,3,5,7,11. Every cumulative greedy sum matched minimum valuation among minors of that size.

## 3. Finite repaired angular/radial certificate

Write P in one complex Gaussian Z,W=conjugate Z, with total degree D, charge exponents a−b. Its polar angular constant terms g_m(v)=CT_u[P(sqrt(v)u,sqrt(v)/u)^m] are integer-exponent polynomials, degree <=floor(Dm/2). Each charge coefficient of the unaveraged angular Laurent polynomial is sqrt(v)^|charge| times an ordinary polynomial in v. Thus for a mixed-sign P its smallest/largest charge are constant off finitely many positive v (individual terms can cancel; the historical wording "positive powers never kill a charge" is insufficient without grouping). If its extrema are −M,N, [S141's exterior bound](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) shows some m<=B=binom(M+N,M) has angular CT nonzero at each generic v. In particular at least one of the finitely many polynomial rows g_1,...,g_B is not identically zero, hence this fixed row is nonzero off finitely many v.

It follows that for mixed signs SOME read E[(ZW)^j P^m] is nonzero, with 1<=m<=B and 0<=j<=floor(Dm/2). More economical: for each m enumerate possible balanced exponent sums and use s_m distinct radial marks where s_m is the number of distinct possible radial exponents. Part 2 reconstructs the angular row with the exact integral cost. A similar argument handles zero-charge-only or a zero charge plus one sign from its nonzero g_1. Conversely if all charges of P are strict one-sided, every radial marked read vanishes. This is an explicit finite marked characterization of Gaussian toral one-sidedness; it is not the original unmarked GMC, and it does not prove that unknown angular cross-shell data can be recovered from y_0 alone. For the original result consult Wilson's later paper.

## 4. Structural crosswalk
- S143's L(v−1)=0 obstruction now has its full kernel and all independent repair coordinates in a named Laguerre basis; a single linear functional cannot determine a radial shell family.
- S135 generalized gamma saddle and S137 half-Pochhammer tie: integer gamma shape leads to j! (alpha)_j, so factorial weights and shape jointly price the information. Nonintegral gamma shape has the same orthogonality but not this integer Smith statement.
- Historical [S142 Cartier classifier](https://github.com/eliottcassidy2000/each-problem/commit/cbef779a7f5e1fe35b826abb3f73a5d3e68f7a00) tracks finite-field loss of a digit-linear observer; this is the complementary integral radial layer.
- Peer [S64–66 residue-trie Newton precision](https://github.com/eliottcassidy2000/each-problem/commit/14d4b1a0ceeda621f9ed8739f9672cb0f6315674) gives unweighted greedy valuations. The new weights (alpha)_k shift each candidate's initial cost before any divisor differences are paid; this is a literal weighted generalization.
- Peer [5880 coherent metagraph state](https://github.com/eliottcassidy2000/each-problem/commit/9faa7df847fdc8d2661c8d8c831c18fb913525a7) separates reachability from observability over each field; here the diagonal Smith factors price exactly the corresponding modular observability loss in an independent radial model.

For Gilbreath, named extra radial readings would repair sign/weight information in a known finite-dimensional carrier. The missing step remains proving such a carrier for actual consecutive-prime differences with controlled degree and realizable reads. No actual-prime run or gap bound is claimed.
