# S165 revisited: growing slot rank and a sharp chi-square threshold

**Status:** general uniform theorem for the isotypic distribution of path-cover slot modules; sharp chi-square scale even over tournaments. Not a Hamilton-path spectrum theorem or a proof about tournament automorphism groups. Source [S165](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S165.md).

## The growing-rank theorem

Let X have n vertices, p_k unordered covers by k nonempty directed paths, F(r)=Σ p_k(r)_k, and V(r) its r-slot permutation module. Assume F(r)>0. Put q_λ=d_λ m_λ/F(r), π_λ=d_λ²/r! (Plancherel). S165's [uniform fixed-slot theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) proves, by cutting and joining paths, that for 1≤s≤r,

    F(s)/F(r) ≤ binom(n+s−1,s−1)/binom(n+r−1,r−1).

Set ρ = r ((r−1)/(n+r−1))². Then for ρ<1,

    χ²(q || π) ≤ ρ²/(1−ρ),
    TV(q,π) ≤ ρ/(2√(1−ρ)).

In particular Plancherel convergence is uniform for every growing slot rank r=o(n^(2/3)), with no restriction on the tournament family. It holds for all digraphs with a nonzero slot module.

**Proof.** For σ with d moved slots the normalized character X(σ)=F(r−d)/F(r). Use F(0)=0. For 1≤r−d, the binomial ratio is the product over j=0,…,d−1 of (r−1−j)/(n+r−1−j), hence ≤((r−1)/(n+r−1))^d. Character inner products give

    q_λ/π_λ = (1/d_λ) Σ_σ X(σ) χ_λ(σ).

The identity permutation contributes exactly one. Orthogonality of character columns, after grouping permutations into conjugacy classes C, now gives the exact identity

    χ²(q || π) = Σ_(σ≠1) X(σ)².

Indeed the class contribution is |C|²·|centralizer|/r!·X(C)²=|C|X(C)², with all distinct classes orthogonal. There are at most (r)_d≤r^d permutations moving exactly d slots, and none with d=1. Thus the sum is at most Σ_(d≥2)ρ^d. Cauchy–Schwarz yields the displayed TV bound. QED.

At r=3 the exact formula specializes to χ²=3(H/F(3))², agreeing with the source's exact three-sector law.

## Sharpness of the chi-square scale for tournaments

For r=o(n) and r/√n→∞, there is an n-vertex tournament with χ² at least a positive absolute constant times r^6/n^4. Thus the dimension exponent 2/3 cannot be enlarged in a uniform chi-square result. We do not infer sharpness for total variation.

Proof: under a uniform labeled tournament E[p_k]=n!/(k!2^(n−k)) binom(n−1,k−1), by independently requiring the n−k cover arcs. For the F(r)-weighted ensemble of slot covers, the number J of unused slots has unnormalized weights

    w_j = binom(r,j) 2^(r−j−1) binom(n−1,r−j−1), 0≤j≤r−1.

The adjacent ratio is
    w_(j+1)/w_j = (r−j)(r−j−1)/(2(j+1)(n−r+j+1)).

For L=floor(r²/(8n)), for all sufficiently large n and 0≤j<L the numerator is ≥r²/2 and denominator ≤2nL≤r²/4. Therefore w_(j+1) ≥2w_j; the normalized mass below floor(L/2) tends to zero by a geometric sum relative to w_L. The ratio E[F(r−2)]/E[F(r)] equals E[J(J−1)]/(r(r−1)), since removing two named slots is possible iff both are unused. It is ≥ c r²/n² for an absolute c>0. Some actual tournament has F(r−2)/F(r) at least this F(r)-weighted average. The transposition class alone contributes binom(r,2)(F(r−2)/F(r))² ≥ c' r^6/n^4. QED. At r asymptotic to a positive constant times n^(2/3), chi-square stays bounded away from zero along some tournaments. This argument gives existence, not an explicit extremizer and not a lower bound on TV.

## Archive crosswalk and limitations

1. S165's [strong Zeckendorf code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/geometric_carry/STRONG_ZECKENDORF.md) distinguishes Zariski density from 2-adic occupied cylinder density. Here fixed-r Plancherel convergence likewise does not imply unrestricted growing-rank convergence: the number of moving-slot permutations matters.
2. [Universal denominator banks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/guard_adjunctions/UNIVERSAL_CODES.md) distinguish independent prime registers from threshold count. Our summation groups a character by its moved-slot register d, while conjugacy classes account for the true multiplicity of reads; one cannot substitute a single worst character and ignore the count.
3. [FI formal interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/fi_interfaces/FI_INTERFACES.md) keep the slots separate from graph vertices. The character proof is a true S_r slot representation statement, never a vertex relabeling claim.

Peer crosswalk: the [common-head tournament reversal mask](https://github.com/eliottcassidy2000/each-problem/commit/b8599f3f460c7d44784340a4d3f4ae22a4889500) makes ordered 0→1 inversions load-bearing beyond a run count. Likewise the class weights, rather than only the largest normalized character, determine the exact chi-square error. [Abstract marked-path/jet concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [translations](https://github.com/eliottcassidy2000/translations), and [numerology](https://github.com/eliottcassidy2000/numerology) consulted as lookup layers; no equal-number proof inference.

**Next falsifiable target:** determine whether total variation, not just chi-square, has a sharp threshold for arbitrary tournaments at r~n^(2/3). A second-moment lower bound cannot alone establish it. Derive distributional control on the normalized character of the transposition class under Plancherel and account for the other conjugacy classes.
