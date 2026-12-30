# Exact pole and eventual degree of a fixed-apex Hamilton target fibre (S276 transfer 686)

Source [S276 hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/SYNTHESIS.md) proves the finite strong-core grammar and a denominator (1−z)^(k+1) for k named apexes, with inherited target-dependent finite-core bound. We retain its finiteness result and sharpen the denominator to the actual ordered SCC budget of the apex board, and determine its exact pole from physical products. No global count support is assumed.

Fix a nonempty named apex tournament A with ordered SCCs A_1,...,A_s. The spine is transitive and marked in its order; each vertex has arbitrary cross orientations to A. Fix H=N (positive odd). Let C_{I,d}(z) count finite spine words on the apex induced subboard A_I for I a nonempty *consecutive interval* of SCC indices, retaining only words in which the full apex-plus-spine graph is strongly connected with Hamilton path count d. Singleton no-spine is permitted. All such core polynomials are finite, by S276's inherited strong-core cutoff (including the fixed apex sizes). 

**Theorem.** The complete target language's ordinary generating function by spine length is

    F_{A,N}(z) = sum_{I_1,...,I_r partition [s] consecutively}
                 sum_{d_1...d_r=N}
                 prod_j C_{I_j,d_j}(z) / (1−z)^(r+1).

This has a nonnegative binomial coefficient expansion and denominator exponent at most s+1, not k+1. 

Proof. In any completed tournament, strongly connected components occur in a unique total order, all cross arcs forward. A strongly connected component of A cannot split across them, since the actual directed paths of A remain in the larger graph. Moreover if two components A_i,A_j share a final SCC, every intermediate apex component must belong to it: otherwise forward arcs from the former SCC to and from the intermediate SCC would violate the ordered SCC relation. Thus the apex-bearing final SCCs partition the apex SCC sequence into nonempty consecutive intervals. The spine vertices of each final component are consecutive in the global spine order, because every spine arc points forward. A component with no apexes is a singleton. The sequence consists exactly of r chosen strong cores and r+1 arbitrary runs of singleton spine vertices (including zero lengths). Inside a chosen core the word determines all cross bits, and cross arcs between components are uniquely fixed by their order. This is reversible, so each record of core words and reservoir lengths creates exactly one marked word. Hamilton count is the product of counts of the strong components (each must be visited in SCC order), while singleton reservoirs multiply by1. Therefore the generating function follows.

**Exact eventual degree.** If the fiber is nonempty, let r*=maximum number of blocks in a consecutive partition admitting a product N with every C_{I_j,d_j} nonzero. Then the pole at 1 has order EXACTLY r*+1, and the eventual polynomial in m has degree r*. There is no cancellation: every coefficient of each numerator before pooling denominators is nonnegative. For a record of cores let ℓ be their total spine length; its contribution at length m>=ℓ is binom(m−ℓ+r,r). After the finite core horizon, write B_r for the number of admissible core records with r blocks, L_r for the sum of their total lengths. For r*=r>=1, the leading coefficient of F_{A,N}[m] is B_r/r!, and next coefficient is

    [(r(r+1)/2) B_r − r L_r]/r! + B_{r−1}/(r−1)!,

where B_0=0 for nonempty apex board. The polynomial formula is exact, not an asymptotic sampling claim. It follows by expanding the top-degree binomial factors and adding the leading terms of one-lower blocks.

The values r*, B_r and L_r can be computed by divisor DP on the ordered apex SCC list: at boundary j and remaining target d, loop over i>j and t|d with C_[j+1,i],t nonzero, add one block, multiply the counts at z=1, and add first length moments by the product rule. This can be used even when k is large but s small. The feasibility data are finite and exact under S276; no assertion that computing all such data is cheap.

**Consequences.** If A itself is strong (s=1), every nonempty fixed-target fibre is eventually exactly linear, regardless of apex count k. Its slope is C_[1],N(1), and intercept is C_[1],N(1)−C'_[1],N(1). For two apex SCCs, a quadratic term occurs iff separate one-interval target cores admit a divisor split; a purely core-merging realization yields only a linear term. For N=1, the only full tournaments are transitive, hence A must be transitive: F=(1−z)^(-(k+1)), choosing ordered reservoir positions around its fixed ordered apexes. This confirms sharpness of the original k+1 bound when s=k. A full strong apex cannot produce arbitrary-degree neutral repetition by adding more hidden apexes inside itself.

**Exact replay.** All eight labeled 3-apex tournaments and m=0..4, every one of the 2^(3m) cross-bit words. Direct subset-DP H and SCCs by transitive reachability; each final apex-bearing component records its named subset and ordered cross-bit word. Verify each A-SCC lies in one component, final block count <=s, group distinct core records per target and reconstruct histogram with binom(m−ℓ+r,r). All 828 nonempty (A,m,N) histogram coordinates agree. This finite test uses no strong-core horizon beyond the enumerated m; proof handles every word length.

The result shows precisely which target-bearing SCC partition controls the neutral repetition degree, not that a nonempty record exists for each N. A changed deletion-core edge can increase or decrease the pole by changing the feasible partition. No unrestricted Chan–Pak or unmarked isomorphism enumeration claim.
