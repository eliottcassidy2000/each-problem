# S90 transfer: a two-scale Gaussian law for the simplicial Rédei deletion deck

Dec 29, 2026. Archive transfer 595/5413, index408. [Source S90](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039) and [THM-220](https://github.com/eliottcassidy2000/math/blob/1850f26b570d7457dfabfaacc05bd1f6cae69039/01-canon/theorems/THM-220-simplicial-redei.md) classify the simplicial Hamilton count for n≥4: either zero or one; precisely the transitive and single-global-extreme-reversed tournaments have one. Previous peer work gives the [exact deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/838f6e4c248d203392a4293e357c4ec9baae2cf5) and [defect polynomial](https://github.com/eliottcassidy2000/each-problem/commit/288ab8be9ac97f8c392dce8b7c6407d1b37e9438). Here the random deletion deck has a new, exact low-support Walsh decomposition. The rare marked four-card is at a different fluctuation scale from every larger card.

## 1. The two named random coordinates

Let T_n be a uniform labeled tournament, with independent unbiased variables x_ij=±1 for i<j, positive if i→j, and x_ji=−x_ij. Write C_n for the number of cyclic triples and G_k(n) for the number of k-subsets (k≥4 fixed) with simplicial Hamilton count one. Set p_k=2 k!/2^binom(k,2), so E G_k(n)=p_k binom(n,k).

On a triple i<j<l its cyclic indicator is
    1/4 [1+x_ij x_jl−x_ij x_il−x_jl x_il].
These are exactly three signed wedges of edges per triple. Therefore E C_n=binom(n,3)/4, Var C_n=3 binom(n,3)/16.

On four named vertices the good indicator has the exact identity
    f_4 = 3/4 + (1/4) sum_(three unoriented C4 cycles γ) product_(directed traversal ij of γ) x_ij.
The product is independent of which direction traverses the cycle, since reversing four signs leaves it unchanged. One can check the identity without an exhaustive table: the bad boards are exactly a cyclic triple with one source or sink seeing it uniformly; the sum of the three 4-cycle products is −3 on these boards and +1 on both transitive and near-transitive good boards. Alternatively the 64-entry Walsh transform has constant numerator 48 and three nonzero cycle numerators ±16. No lower-support term remains. Consequently Var G_4(n)=3 binom(n,4)/16 exactly; Cov(C_n,G_4(n))=0 for every n.

## 2. Exact first TWO support projections of every larger card

For each k≥4 put u_k=3/[k(k−1)] and Δ_k=(4p_k/3)(4u_k−1). Then, with C̃=C_n−E C_n and G̃_4=G_4(n)−E G_4(n), the following is an exact orthogonal decomposition under the uniform tournament probability measure:

    G_k(n)−E G_k(n)
      = Δ_k binom(n−3,k−3) C̃
        + (4p_k/3) binom(n−4,k−4) G̃_4
        + R_(n,k),                                           (1)

where R has only Walsh monomials supported on at least five physical vertices. In particular E R²=O_k(n^(2k−5)), and R is orthogonal to C̃ and G̃_4. For k=4, Δ_4=0 and R=0.

Proof: on a uniform good k-board half are transitive, half near-transitive. The latter have k−2 cyclic triples, so a specified triple is cyclic with probability u_k. Bayes gives E[f_k|cyclic]=4p_k u_k, E[f_k|transitive]=4p_k(1−u_k)/3. In the uniform three-edge cube its conditional expectation is precisely p_k+Δ_k(1_cyclic−1/4). There is no contribution on one or two physical vertices (constant by label/converse symmetry).

For support exactly four, every odd degree Walsh coefficient is killed by global converse. At degree two the only full-support motif is two disjoint edges; a permutation swapping endpoints of one edge reverses its monomial while the indicator is invariant. Degree four motifs on four sites are a cycle or a triangle with pendant; the latter has an automorphism exchanging the two degree-two triangle vertices and changing its sign. Degree six K4 has its signed edge product negated by a transposition. Thus only the three signed cyclic 4-products can survive at support exactly four. Their coefficients are the same in traversal orientation by relabeling. Every four-card of a good k-board is good, because retaining the global reversed pair gives another near-transitive card and omitting an endpoint makes it transitive. Hence its three signed cycle products sum to 1, and their conditional expectations on good k-boards are each 1/3. Each coefficient is p_k/3, i.e. (4p_k/3) times the good four-card's own coefficient.

A monomial supported on t physical sites is included in exactly binom(n−t,k−t) k-cards. All distinct monomials are orthogonal. For fixed k there are O_k(n^t) possible t-supported monomials, each coefficient bounded by one on a single card. Summing their squared contributions for t≥5 gives O_k(n^(2k−5)). This proves (1). In particular the exact covariance formulas are

    Cov(G_k,C_n) = Δ_k binom(n−3,k−3)·3 binom(n,3)/16,
    Cov(G_k,G_4) = (4p_k/3) binom(n−4,k−4)·3 binom(n,4)/16.

For k≥5 Δ_k≠0, and it is negative. The leading variance therefore scales as n^(2k−3), whereas the k4 variance is of order n^4 exactly. Put differently, the first nontrivial labeled four-card projector vanishes at the triangle scale and has its OWN fourth-order random coordinate.

## 3. Independent Gaussian limits, not merely uncorrelated coordinates

Define Z3=C̃/sqrt(3 binom(n,3)/16), Z4=G̃_4/sqrt(3 binom(n,4)/16). Then

    (Z3,Z4) ⇒ (N_3,N_4),

where N_3,N_4 are independent standard normal variables. Here is a self-contained moment proof specific to the signed motif polynomials; no Gaussian approximation is assumed.

Expand any mixed moment with a wedge factors and b cycle factors. Independence and sign centering require that every distinct physical edge occur an even number of times. In a connected component of the union containing a' wedge occurrences and b' cycle occurrences, distinct edges e≤a'+2b'. If it contains a cycle, vertices v≤e. The target normalization exponent is 3a'/2+2b', so any such component also containing a wedge has strictly fewer vertices than the target. A pure-wedge component has v≤e+1≤a'+1, and at least two wedge occurrences are required by the even-edge condition. Equality with the target holds only if a'=2, there are two distinct edges each occurring twice, and the two wedge occurrences are identical. A pure-cycle component has every vertex of degree at least two. Equality v=e=2b' means the connected underlying graph is a single cycle, necessarily a simple 4-cycle because each motif is length four; each of its four edges must occur twice, so b'=2 and both cycle occurrences are identical. Thus leading labeled configurations consist precisely of disjoint pairs of identical wedge motifs and identical cycle motifs, with no mixed component. All other configurations are lower by a positive power of n. For each fixed moment there are only finitely many abstract incidence patterns. Leading signed coefficients square to the corresponding variance factors. Counting pairings therefore gives the product Gaussian moments, including zero when either moment degree is odd. Gaussian moments are determinate, so the joint moment convergence proves the claimed independent limit.

Consequence: after centering, **every fixed k≥5 shares the same leading Gaussian** Z3. At the next scale n^(k−2), after subtracting the exact triangle projection in (1), all remaining card counts share the second independent Gaussian Z4. More explicitly
    (G_k−EG_k)/(binom(n−3,k−3) sqrt(3 binom(n,3)/16)) ⇒ Δ_k N_3,
    (G_k−EG_k−Δ_k binom(n−3,k−3) C̃)/
      (binom(n−4,k−4) sqrt(3 binom(n,4)/16)) ⇒ (4p_k/3) N_4.
These converge jointly for any finite set of fixed k. The remainder variance bound makes its normalized L² error O_k(1/n). This separates the two scales even though the scalar expectation comes from the same 2k! census.

## 4. Reproducible finite control

Independently enumerated all 33,856 labeled boards of orders 4,5,6. For each board marked each edge of every actual transitive triple and tested whether its core is acyclic via literal topological sorting. Summed indicator times Walsh monomial for every one of the 64 edge subsets on a fixed four-site support (label symmetry then gives all such supports). The good totals are 48,240,1440. The signed wedge numerators (before dividing by number of labeled boards) have absolute values 0,32,288 respectively. The signed cyclic-4 numerators have absolute values 16,80,480 respectively. All other nonconstant entries on this support vanish. The numbers agree with Δ_k/4 and p_k/3 including signs. This is a control of the exact projections, not statistical simulation of the limit.

Three archive lenses: [S90 simplicial core](https://github.com/eliottcassidy2000/math/blob/1850f26b570d7457dfabfaacc05bd1f6cae69039/01-canon/theorems/THM-220-simplicial-redei.md) establishes the actual good-card class; [near-transitive subset sheets without cover topology](https://github.com/eliottcassidy2000/each-problem/commit/288ab8be9ac97f8c392dce8b7c6407d1b37e9438) provides the separate defect polynomial; [archived three-pair support packing](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) illustrates when physical support is a new observable. The prior [uniform Hamilton-path Walsh Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) has a leading score-square/wedge mode, whereas this new four-card count is exactly a signed cycle statistic and supplies a genuinely independent coordinate. The team's new regular-tournament packing gap concerns extremal deterministic boards and does not follow from these random limits. No Chan–Pak or other unrestricted conjecture is asserted.
