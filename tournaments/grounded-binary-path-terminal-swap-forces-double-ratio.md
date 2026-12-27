# Changing the free-end letter in a grounded binary collision forces ratio two

Consider positive edge conductances a<b, the same two values for both paths. Orient the word from the ground toward the free end. The spectrum is for the matrix obtained by deleting the grounded vertex from the weighted path Laplacian. If two such spectra match, then the paths have the same symbol counts and the same first edge. Further:

* If their last edges differ, the conductance ratio is necessarily b/a=2, the common first edge is b, and the word ending in a has second edge a while the word ending in b has second edge b. The word ending in a has exactly three additional transitions.
* If their last edges agree, their second edges agree, and their numbers of transitions agree.

In both cases this uses only the determinant and the first three power traces. In particular any non-ratio-two collision must retain the first two and the last edge, at every length. This complements the [exact grounded ratio census through length eleven](https://github.com/eliottcassidy2000/each-problem/commit/bb67c8af1a762518d0c48d2fe9ed69d2d660d8c0); it does not resolve same-terminal-letter collisions.

## Proof

Let w_1,...,w_m denote the conductances. Write L=B diag(w) Bᵀ with B the square reduced incidence at the ground. Conjugating via the invertible weighted incidence gives the same spectrum on the edge-coordinate tridiagonal matrix J=diag(sqrt(w)) Bᵀ B diag(sqrt(w)). Its diagonal is d_i w_i, d_1=1 and d_i=2 for i>1, and its off-diagonal entries are −sqrt(w_i w_(i+1)). The one-edge case is trivial; below m≥2. The determinant is product w_i (the incidence determinant is ±1), so the symbol counts match. Trace 2∑ w_i−w_1 fixes the first letter, denoted c.

Write S=∑ w_i w_(i+1), F=∑ w_i w_(i+1)(w_i+w_(i+1)), and K for the number of changes of letter. Then

    tr(J²) = 4∑ w_i² −3c² +2S,
    tr(J³) = 8∑ w_i³ −7c³ +6F −3c²w_2.

For the second equality, a closed three-step matrix walk either stays at one index or traverses one adjacent pair and makes one diagonal stay. No off-diagonal triangle is possible on a path.

Take Δ to mean the value for the first board minus that for the second. Counts and the first edge fixed, elementary adjacent-pair sums give

    2ΔS = −Δ(w_m²) −(b−a)² ΔK,
    ΔF = −Δ(w_m³) −(a+b)(b−a)² ΔK.

The identities follow by replacing w_i w_(i+1) by (w_i²+w_(i+1)²)/2 minus half their squared difference, and by using x³+y³−xy(x+y)=(x+y)(x−y)². With equal last edge, equal tr(J²) gives ΔK=0, hence ΔF=0 and equality of tr(J³) fixes w_2.

Otherwise order the boards so the first ends in a and the second in b. Equality of tr(J²) gives ΔK=(a+b)/(b−a), and consequently ΔF=−ab(b−a). Equality of tr(J³) now yields

    c² Δw_2 = −2ab(b−a).

Since Δw_2 is one of 0 or ±(b−a), it must be a−b, and c²=2ab. With c∈{a,b}, positivity and a<b force c=b and b=2a. Substitute back to get ΔK=3.

As a check, exact integer traces at a=1,b=2 through length twelve give 515 witness comparisons of equal determinant and first three traces with opposite last letters in a one-representative-per-key scan. Every one has the stated three-transition gap; this scan is not an enumeration of full-spectrum collisions.

Related archived distinctions: [the corrected second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) shows why actual shared edges matter; [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates coefficients instead of combining moment levels; and [tangent versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) distinguishes first-order rigidity from the finite-contrast branch isolated here.
