# A pointwise exponential Laver lower envelope and a finite polynomial-family comparison

This is a concrete improvement over using eventual domination alone; it does not prove the conjecture for arbitrary cubics. Use q(k)=first level with first-row period 2^k, the exponent-indexed inverse, not the raw period threshold.

The new [Rogerhu Laver reflection source, growth proposition](https://github.com/Rogerhu12/math-preprints/blob/3499dfb5e19eae8af91900e5fe8e4328da9d177f/laver-tables/source-en/growth.tex) gives an especially useful elementary finite-table estimate in its rescaled-orbit argument. In the unsaturated embedding algebra notation it constructs rows U_i with orbit

    0 -> j_*(i) -> j_*(i+1).

A strictly increasing integer map sends points separated by j_*(i) to points separated by at least j_*(i). Therefore j_*(i+1)>=2 j_*(i). Since q(i+1)=j_*(i)+1, this implies, whenever the necessary thresholds are defined (or under LT),

    q(k+1)-1 >= 2 [q(k)-1],   k>=1.

The original source's finite construction works below a sufficiently large defined threshold; no totality proof is supplied by this step. The argument is written in the growth source and uses only its orbit identities and strict monotonicity, not the full reflection conclusion. The repository reports a [Lean formalization](https://github.com/Rogerhu12/laver-reflection) of the broader growth theorem; this note uses the displayed elementary inequality rather than making an independent kernel-audit claim. The small first-row thresholds 2,3,5,9 realize equality through the first three doublings.

Consequently, for every positive integer coefficient mass S, if q(S+5) exists,

    q(S+5)-1 >= 2^S [q(5)-1].

This is a pointwise, not asymptotic, lower envelope with the immense **known conditional base** q(5). Biane's [Section 7.2](https://www.mat.univie.ac.at/~slc/wpapers/s80biane.pdf) recalls Dougherty's explicit lower bound on q(5) if it exists; the newer [Laver Atlas](https://github.com/hzyhhzy/laver-table-atlas) announces even stronger finite lower bounds. None of this shows q(5) exists in ZFC.

## Exact sufficient criterion for a polynomial-height branch

Suppose a specified family of genuine cubics has witnesses of height <=C(1+S)^A with actual positive integer constants A,C. Set L=C(2A+3)^A. Then for every S>=0,

    C(S+1)^A <= L 2^S.

Indeed the ratio (S+1)^A/2^S decreases once S>=2A+2, since the ratio of consecutive terms is <=exp(A/(S+1))/2<1. Before that cutoff it is at most (2A+3)^A. Therefore, if q(5)-1 >= L, the user's strict bound H<q(S+5) holds on the whole family at every S for which the inverse is defined. It suffices to compare two *fixed constants*, not to bridge an unspecified gap between a finite q(5) plateau and an eventual-domination threshold.

The inequality is particularly useful for the [high essential-rank polynomial-height branch](https://github.com/eliottcassidy2000/each-problem/commit/4b2cab71a67786774a10d3d029f6f429d6db9580) and the [nonscalar pencil O((1+S)^4) branch](https://github.com/eliottcassidy2000/each-problem/commit/77d5f1388a306ef36cda13a6941067378cb7a8f7). Extract their numerical constants from their respective proof templates before asserting the literal q comparison. For any such branch for which these constants fit under Dougherty's lower bound, the pointwise comparison is automatic, with no effective onset from eventual domination. The hard low-arity classes still have no general polynomial or PR height bound.

The general cubic statement remains conditional on totality for a literal everywhere-defined inverse, and on the unresolved low-arity height bounds. The present result differs from a proof that all cubic heights satisfy the bound.
