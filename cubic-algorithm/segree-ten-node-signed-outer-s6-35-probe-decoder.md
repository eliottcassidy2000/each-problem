# Audited singular threefold fence and a 35-probe signed outer-S6 Segre decoder

2026-12-30. Extends [Euler's degree-four/five argument](https://github.com/eliottcassidy2000/each-problem/commit/6831e872d9e6ffb442525497df799cf881646ee7) and [eight/ten-node compilers](https://github.com/eliottcassidy2000/each-problem/commit/bea72710ff1bf3f2b3f3bcef1be5d5237308d56c). The ten-node branch below needs no Noetherian atlas, no Hermite field partition, and no rational-point search. This is a scoped unconditional PR witness branch, not the unrestricted rational-cubic algorithm.

## Audit of the geometric premises

* [CLSS lemma 2.5, pp. 68–69](https://api.pageplace.de/preview/DT0400.9783110285581_A19815788/preview-9783110285581_A19815788.pdf#page=84) applies specifically to five singularities in a hyperplane: if every four are independent, a twisted cubic through the five and a general sixth point **inside the hyperplane but outside its cubic surface section** violates Bézout (degree 9 vs at least 10). Hence four of the five are coplanar. For a transitive degree-five orbit, an element of order five translates this four-set through all five possibilities; the planes coincide since each pair shares three noncollinear nodes. The reciprocal quartic field and smaller-span five decoders are valid.
* [Viktorova, classification, Tables 7–9](https://arxiv.org/pdf/2304.10452) supplies the precise isolated-count premise, including nonordinary singularities: in its full list the configurations with eight, nine or ten distinct sites are respectively 8A1, 9A1, 10A1 (entries 197,196,195). In particular count eight does not merely mean eight nodes by assumption. The result applies geometrically in characteristic zero by descending to a finitely generated field and embedding it into C. The [five-plane configuration](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/equivariant-geometry-of-singular-cubic-threefolds/11B279D9999162B86D50814C6F92EE5E) in section 8 indeed marks one invariant plane. No transitivity of the eight sites is possible, since this plane contains exactly four. 
* Ten nodes give the unique Segre cubic up to projectivity by [Dolgachev, Proposition 2.1](https://sites.lsa.umich.edu/idolga-new/wp-content/uploads/sites/1467/2024/08/segre15.pdf). [Avilov, section 2](https://arxiv.org/pdf/1812.11363) confirms its entire geometric automorphism group acts by the six coordinate permutations, not merely a subgroup; his Lemma 2.8 independently gives rational points on all forms. The group lifts as a genuine linear action on the trace-zero space, so the projective descent cocycle can be lifted without a Brauer defect. Twisting by the resulting permutation Galois action gives the trace-zero cubic of a degree-six étale algebra. Any scalar discrepancy in a chosen projective identification is removed by Hilbert 90. Euler's fixed-format atlas is valid. Here is a smaller explicit alternative.

## Sign twist removes the Vandermonde from Joubert's covariant

Let V be the five-dimensional sum-zero subspace of the permutation representation of S6, and let tau be a fixed outer automorphism of S6. Kraft's [Theorem B proof, section 5](https://arxiv.org/pdf/math/0403323#page=10) constructs a nonzero homogeneous cubic polynomial map Psi from the six-coordinate permutation space into its tau-twisted permutation space tensored with the sign. It satisfies

    Psi(g x) = sign(g) tau(g) Psi(x).

His construction of one coordinate uses the signed rotation sum of a product-of-differences cubic on the six sites P^1(F5), and the other five are its signed translates indexed by the cosets of PGL2(F5). Thus all coordinates are translation-invariant in the simultaneous all-ones direction. Restricting the input to V does not kill Psi: every tuple can be translated into V in characteristic zero. The sum of the coordinates and the sum of their cubes are alternating polynomials in the six input coordinates, of degrees 3 and 9 respectively. They must vanish, since a nonzero alternating polynomial is divisible by the Vandermonde of degree 15. Consequently Psi(V) lies in the affine cone of the Segre cubic. This is the low-degree half of the usual degree-18 Joubert construction. Kraft's stronger irreducible-generator theorem is not needed.

The new observation is to *twist the input*, not multiply the output by a Vandermonde. If rho is the Galois permutation cocycle of the given target Segre form, use the source representation

    g -> sign(tau^{-1}(rho(g))) tau^{-1}(rho(g)) | V .

For h=tau^{-1}(rho(g)), homogeneity of degree three gives

    Psi(sign(h) h x) = sign(h)^3 sign(h) tau(h) Psi(x) = rho(g) Psi(x).

The descended source is an ordinary five-dimensional vector space over the coefficient field; it is not a projective twisted form with an unknown rational point. Descent gives an everywhere-defined homogeneous cubic polynomial map on that vector space into the original affine Segre cone, after the fixed projective coordinate identification is lifted. Its geometric nonzero property is preserved. This works for every permutation subgroup and every étale decomposition, so neither different degree partitions nor a field generator is needed. The sign line is explicitly handled in the source and no choice of square root in the ground field is assumed.

## The fixed 35 probes

Compute a rational basis b0,...,b4 of the source by ordinary Galois-invariant linear algebra. Try

    b0 + a1 b1 + a2 b2 + a3 b3 + a4 b4
    a_i nonnegative integers, a1+a2+a3+a4 <= 3.

There are binom(7,4)=35 points. At least one output is nonzero. Indeed a nonzero component of the homogeneous cubic remains nonzero after setting its b0-coordinate to 1. A polynomial of total degree at most 3 in four variables is determined by the indicated simplex grid: the multivariate binomial-basis coefficients are recursively read by finite differences in componentwise order on the grid. Thus the 35 evaluations are an unisolvent bank. Check the output in the original cubic and clear rational denominators. No claim that 35 probes is optimal.

For the input F in five variables over Q, the splitting field, the projective identification with the split ten-node model, the permutation cocycle, and the descended bases are obtained by fixed-degree algebraic elimination, factorization and linear algebra. In particular the projective isomorphism locus has at most 720 geometric points (the automorphism group), so this preprocessing has uniformly bounded algebraic degrees. Projective identification, cocycle extraction and the subsequent descent do not invoke an unbounded search for any rational point on a cubic. Rational arithmetic on fixed-degree algebraic numbers and the fixed probe bank is primitive recursive. The construction has polynomial height dependence for the fixed-format algebraic operations. The new 35-probe result concerns the step after the Segre chart; no complexity claim about efficient factoring.

## Connections and next boundary

The archived [named Steiner complement orientation rule](https://github.com/eliottcassidy2000/math/commit/5eb5739eca29bbe48a67f3b55bf224b26851ae46) uses the precise retained support, just as the six cosets here must be retained instead of treating outer S6 as the ordinary action. [Tame Kummer versus Brauer splitting degrees](https://github.com/eliottcassidy2000/math/commit/8ed934867986795e41cf416562ec6001997bc533) distinguishes two different descent defects: here the sign line can be absorbed at degree three, while the projective obstruction is absent because the permutation action lifts. [Named Bézout peeling](https://github.com/eliottcassidy2000/math/commit/59331de95a54e627604318cbd8e18d7fb99de773) explains the independent five-node geometric fence: the fifth double-site cost exceeds the degree-nine capacity. The connection is a literal finite incidence/degree constraint, not evidence for a universal all-cubic theorem.

The singular count compilers therefore do not need the inaccessible original Coray proposition. The persistent rank-one smooth surface off the known boundary still needs a global effective positive seed, and the argument here does not provide that.
