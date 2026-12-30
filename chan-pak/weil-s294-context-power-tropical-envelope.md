# Transfer 710 S294: context powers have an exact finite tropical envelope

Status proved for fixed integral polynomials f_i with f_i(0)=0, hence for ordinal sums of fixed tournament modules. No Chan–Pak coverage claim.

Source [S294](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session294_context_27_20261113/README.md) gives the 8-site exceptional modules and their two-factor valuation amplification. The existing [central-factorial context diagonal](https://github.com/eliottcassidy2000/each-problem/commit/1e22bb9ce09fc0e989f5f640f6a90a98a90abace) gives the entire gcd and the sharp consecutive prefix for a single parity polynomial. Here the number of repeated blocks is unbounded, yet a single finite bank works for ALL their multiplicities.

## Weighted evaluation identity

For any integer-valued function f on nonnegative integers with f(0)=0, set raw(f)=gcd Δ^k f(0), I(f)=gcd (k−1)! Δ^k f(0), k≥1. For polynomials the latter is the uniform-context ideal of the source. Binomial inversion proves

    raw(f)=gcd_{k≥1} f(k),
    I(f)=gcd_{k≥1} (k−1)! f(k).

Indeed (k−1)!Δ^k f(0) is an integer combination of (j−1)!f(j), since (j−1)! divides (k−1)! for 1≤j≤k. Conversely use f(k)=sum_{j=1}^k binom(k,j)Δ^j f(0) and the same divisibility. This also works for infinite evaluation sequences; each row uses a finite sum.

## Exact power law and saturation

Let p be any prime, f a nonzero integral polynomial, m=min_{k≥1} v_p(f(k)), and k0 the FIRST positive k attaining m (ignore roots as valuation infinity). Then, for every r≥1,

    v_p(raw(f^r)) = r*m,
    v_p(I(f^r)) = min_{1≤k≤k0} [r*v_p(f(k)) + v_p((k−1)!)].

All k>k0 are dominated termwise by k0. Thus the bonus E(r)=v_p(I(f^r))−rm is nondecreasing, concave as a piecewise-linear function of real r≥0, and bounded by C=v_p((k0−1)!). Since each earlier slope v_p(f(k))−m≥1, E(r)=C for all r≥max(1,C). More precisely the first saturation integer is the maximum of 1 and ceil((C−v_p((k−1)!))/(v_p(f(k))−m)) over k<k0 with f(k)≠0. If there are no such k, use 1. There is no periodic residue correction, only the finite lower envelope of straight lines. For an integral parity polynomial of degree n the cited central-factorial basis also shows k0≤ceil(n/2): the raw gcd of the first J=ceil(n/2) positive values equals the gcd of the basis coefficients times unweighted diagonal values, and these divide every further evaluation of the corresponding basis term. Hence the bonus bound depends only on the FIXED seed degree, not the number of copies.

Example attaining a genuine delay in the abstract parity-polynomial model: choose k0≥2, let g=x prod_{j=1}^{k0−1}(x²−j²), m=v_p((2k0−1)!), and f=g+p^(m+1)x. The integer values of g are multiples of (2k0−1)! and g(k0)=(2k0−1)!. Thus k0 is first to attain m, and f(1) has valuation m+1. The bonus is exactly min(r,C), because all earlier lines have slope≥1, the first has intercept0 and slope1, and the kth line has intercept C and slope0. This does not assert that this polynomial is an actual tournament packing polynomial.

## A fixed finite bank for many seed types, all multiplicities

Take fixed nonzero f_1,...,f_d in Z[x] vanishing at zero. For positive integer exponents r_i let F=prod_i f_i^r_i. For every k with all f_i(k) nonzero define v(k)=(v_p(f_i(k)))_i and a(k)=v_p((k−1)!). The raw valuation is min_k r·v(k) and context valuation is min_k [r·v(k)+a(k)].

There exists a computable finite positive-integer bank S of sample indices such that every finite valuation vector v(k) is coordinatewise ≥ a vector v(j) for j in S, uniformly in k (and even p-adic x). For a proof without invoking an effective form of Dickson's lemma, use compactness of Z_p. At any x∈Z_p choose a nearby positive integer y with all f_i(y) nonzero, preserving the finite valuations of all f_i(x)≠0 (possible by polynomial continuity and avoidance of finitely many roots). For the f_i vanishing at x, shrink the ball around x until all their values on that ball have valuation ≥v_p(f_i(y)). The same y also dominates all nonzero coordinates by the preserved valuations. This covers Z_p by balls carrying finite witness y, hence a finite subcover. An exact terminating search for a certificate enumerates L=1,2,... and samples 1≤y≤p^L with all values nonzero. For each a modulo p^L require one y with v_p(f_i(y))≤min(v_p(f_i(a)),L) for every i. The lower bound holds on the entire residue ball; the compactness proof ensures a sufficiently fine L and sufficiently large sample range passes. No uniform primitive-recursive cutoff for this search is claimed.

Set K=max S. Some raw minimizer k≤K exists for every positive r. Every k>K has a(k)≥a(K) and r·v(k)≥raw valuation, and is therefore dominated by a raw minimizer with index≤K. Consequently BOTH valuations are the minima of the stated finite affine lists over **1≤k≤K**, omitting roots. This furnishes an exact finite chamber diagram in all multiplicities; the bonus is bounded by a(K). Along a ray t*r the one-variable saturation theorem applies, with the earliest raw minimizer determined by that ray. There is no source-height dependence once the finite seed bank is fixed.

For S294's four exceptional 8-site types and C3, the first four evaluations alone suffice: their valuations at 1,2,3 are ≥(3,1), with equality at 1, and at 4 exactly (2,2). The archived residue law guarantees all other positive indices are dominated in the raw part, and factorial at 4 has v3=1. Hence both source formulas follow immediately from only the two live affine terms 3r+s and 2r+2s (or 2r+2s+1 for context). This gives a general structural explanation rather than another finite family replay.

Exact checks: 3,240 raw/context comparisons (monic parity polynomials degree1..12, 18 deterministic coefficients per degree, primes2,3,5, powers1..5) used full integer forward differences and the finite weighted evaluation formula. All passed. The abstract delayed family above proves sharp eventual saturation independently of those tests. The result measures an ordinal module's context arithmetic, not a positive representation of every admissible count.
