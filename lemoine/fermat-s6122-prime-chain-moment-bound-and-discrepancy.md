# S6122 — Uniform prime-chain moments sharpen the Lemoine Fourier deletion bound

Source: [weighted diagonal and anchor obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lemoine_weighted_diagonal_20261124/README.md), section 3. It suppresses one mixed coefficient by independently coloring prime-chain components. The previous variance proof uses the maximum logarithmic chain length. Here a uniform all-chain second moment removes that loss. **PROVED unconditional** using classical Brun–Titchmarsh, not a lower bound on the true mixed minor coefficient.

Fix odd N≤2X. On primes≤X use arcs p→N−2p when the endpoint exists, remove the loop at N/3 if prime. This is a disjoint union of directed paths: indegree and outdegree≤1 and 3p−N multiplies by −2 at each step, ruling out nontrivial cycles. Let C run over components, l_C their sizes, and define M_d=Σ_C max(l_C−d,0) (number of forward pairs at distance d≥0).

**Theorem.** Uniformly in N, for each fixed integer k≥1,
Σ_C l_C^k = O_k(X/log X).
More precisely for 1≤d≤(1/2)log₂ X,
M_d ≪ X/(2^d log X); for larger d, M_d≪X/2^d+1 and M_d=0 once 2^d>3X.
The same estimates bound #components of length≥d+1.

Proof: the last vertex p of any forward pair at distance d satisfies 3p−N≡0 mod2^d. This is a single residue class. Each such endpoint has at most one predecessor d steps away because the affine map is injective. If the residue is even, at most prime2 is a possible endpoint. Otherwise apply [Montgomery–Vaughan, *The large sieve*, Mathematika 20 (1973), DOI 10.1112/S0025579300004708](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf), the Brun–Titchmarsh bound π(X;2^d,a)≪X/(φ(2^d)log(X/2^d)), giving the displayed estimate when 2^d≤√X. In the complementary range count all integers in the residue class. The nonzero integer 3q−N at the start has |3q−N|≥1, so |3p−N|≥2^d yet ≤3X, proving vanishing. For fixed k≥2, l^k=l+Σ_{d≥1}(l−d)_+[(d+1)^k−2d^k+(d−1)^k]. The coefficient is O_k((d+1)^(k−2)). Sum the geometric bound on M_d and bound the long tail by O_k(√X log^(k−1)X+log^k X)=o(X/log X). At d=0 use the classical prime count upper bound. In particular Σ l_C²=O(X/log X), with no max-chain loss.

## Sharper uniform Fourier countermodel

Independently choose one bipartition color class of each chain, weight it by 2 and its complement by 0; set the removed loop weight zero. All Lemoine mixed representations at N vanish. For fixed real frequency α and any index interval, the perturbation of S(α)=Σ_{p≤X} log p e(αp) is a sum of independent signed complex numbers, with total squared magnitudes ≤(log X)^2 Σ l_C²=O(X log X). The loop contributes O(log X). Hoeffding on real and imaginary parts, a union bound over O(X²) intervals and an O(X³) frequency mesh, plus the derivative bound O(X²) from the source, now give
sup_{α,interval}|S_w(α)−S(α)| ≪ √X log X
for this single choice of weights. This improves the source's general √X log^(3/2) X bound to its special nonmultiple-of-three scale for **every odd target**. The constants are absolute and no GRH is needed. Each other ternary coefficient changes by at most O(X^(3/2) log² X) via the source's telescoping and L² argument (the mean square of S and S_w is O(X log X), in fact). The proof does not claim multiplicativity for the altered weights.

## Exact finite-chain refinement for 3∤N

For N≥11 and 3∤N every prime chain has length≤4 (the source had ≤5). Along the chain residues mod3 advance by N, so any run of three consecutive vertices includes the prime3; five vertices would require two appearances or place 3 at the middle. A prime3 with two successors forces the second successor 12−N≤1. For a length-four chain, 3 must be third (it cannot be first or last, where the other endpoint would also be divisible by3; second would require two successors). Therefore the only possible four-vertex chain is
((N+3)/4, (N−3)/2, 3, N−6).
It exists precisely when all four integer entries are primes in the range; for N≥11 this forces N≡1 mod8 (the first entry might be 2 only at N5, excluded). Example N17 gives (5,7,3,11), so four is sharp. No assertion of infinitely many such triples is made.

Finite controls: X=10,000, odd N=11..19,999. Enumerating directed components by their indegree-zero starts gave 11,093,133 component checks. For nonmultiples of3 every length≥4 occurrence matched the formula and none exceeded4. The largest observed Σl_C²/π(X) was 1.8315703824 at N10395. The analytic bound is independent of this sample.

## Cross-source links
* Same-pair reflection vs fixed-N dilation: the dyadic endpoint congruence prices long component pairs, not just the maximum chain.
* The ternary diagonal projection is a different Fourier statistic; preserving every marginal more sharply still deletes the desired joint witness.
* The 7/9/15 Lemoine boundary from the previous source is part of the exact small-N geometry, not a proof of all targets.
* Riemann's [vanishing marginal/macroscopic correction construction](https://github.com/eliottcassidy2000/each-problem/commit/d926fd8c139819a1e63f66fed4b013cd9406555c) likewise demonstrates an actual joint obstruction not repaired by improving first moments. Here uniform prime-chain moment control sharpens the countermodel without granting multiplicative structure.
* Parmenides' [marked path contraction](https://github.com/eliottcassidy2000/each-problem/commit/8f3060296fdb48f63137ff153260cef1b726636a) highlights the named blocks behind the alternating signs. This variance estimate contracts entire Lemoine prime paths before randomizing their two colors.

Lemoine remains open. A joint correlation estimate using actual prime arithmetic (not arbitrary positive weights with small Fourier error) is still necessary for this route.
