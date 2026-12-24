# Mean Hamilton count at a fixed anti-involution: exact even-run expansion

Transfer 321, [March KPS S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd), T070 perpendicular maximizer. The archive compares small-order SC vs NSC means and extrapolates incorrectly from finite tests. We isolate an exact different ensemble: uniformly random tournaments admitting a **specified anti-involution** with f=n mod2 fixed vertices (0 if even, 1 if odd). This is not uniform over self-converse isomorphism classes.

Let n=2m+f. Independently choose orientations on orbits of unordered pairs under the involution, with the required anti rule. Let H be the Hamilton count; relative to the unconstrained labelled mean h=n!/2^(n−1), define R_n=E[H]/h. Then
    R_n = 1 + (1+f)/n + O(n^−2)
as n→∞, both parities. More precisely the following positive finite sum computes it exactly.

Let I_{n,f}=n!/(2^m m! f!) count involutions with f fixed vertices. Sum over q≥0 twin run pairs, s∈{0,1}, s≤f, with integers a_1,...,a_q≥1 and a_0≥1 if s=1. Put
    v=Σ_i(4a_i+2)+s(2a_0+1), r=2q+s.
For v≤n, the contribution is
    (r!/q!) binom(n−v+r,r) I_(n−v,f−s)/I_(n,f).
The empty term is 1. At q=0 ignore the twin lengths; if s=0 ignore a_0.

## Proof of sum
For a uniformly random named Hamilton order, the conjugated involution on its positions is uniform among involutions with f fixed sites. In the path 1→2→...→n, a nonfixed pair of path edges exchanged by this involution either maps parallel (incompatible with anti rule) or reversed (compatible and the two constraints merge). Fixed unordered edges are just paired endpoints: each orientation remains a single free constraint. Relative probability of the path is a product over exchanged pairs of factors 0 for parallel, 2 for reversed, and no extra factor for fixed edges. Expand these factors as 1−1 or 1+1. This amounts to choosing a set of exchanged nonfixed edge pairs, multiplying −1 for parallel and +1 for reversed.

Their union of selected edges in the position path is invariant under the involution. Each connected run (interval) of selected edges is either twinned with another run of the same length or self-mapped by reversal. For a twin pair of length l edges the allowed matching maps have two orientations, with contribution (−1)^l or +1; summed over the two equally numerous completions, odd l cancels and even l contributes 2. A self-run must be reversed and have even length (otherwise its middle edge is fixed and could not have been selected); its middle vertex is fixed, so at most one self-run is possible and it contributes +1. A twin pair of even length 2a_i occupies 4a_i+2 vertices, and a self-run 2a_0 occupies 2a_0+1. The remaining vertices can be involuted arbitrarily with f−s fixed sites.

For ordered run lengths occupying v vertices, the n−v unused positions are distributed among r+1 gaps, giving binom(n−v+r,r) placements; gaps may be zero because an unselected edge still separates adjacent vertex intervals. Label q twin pairs before assigning the runs to positions: r! orders, divided by q! for pair names and 2^q for ordering the two members; multiply back by 2^q from the orientation sum. This yields the stated sum. QED.

## Asymptotic and no hidden high-run tail
Set t=(v−s)/2, u=t−q. The displayed contribution simplifies to
    2^t (m)_t /[q! (n)_(2u)],
with falling factorials. Cancel the even factors in (n)_(2u) to bound it by n^q/(q!·Π_u), where Π_u is the product of the largest u odd positive integers ≤n. The geometric mean of every initial segment of these integers is at least n/(3e) for n≥2 (use the full segment's product ≥m! and m≈n/2, and monotonicity of geometric means). Hence a contribution is ≤(3e)^u n^(q−u)/q!. Also u≥2q+s; for fixed u the number of length choices and pair-count options is bounded by O(4^u), by elementary compositions of u. The total of terms with u≥4 is therefore O(n^−2) via q≤u/2 and a geometric series; u=2,3 terms of q−u≤−2 are O(n^−2) directly.

Only two nonempty leading terms occur. At odd n a self-run with two edges occupies 3 vertices and contributes exactly (n−2)/(n(n−2))=1/n. A twin pair with two edges per run contributes (n−4)(n−5) I_(n−6,f)/I_(n,f)=1/n+O(n^−2). This proves the stated asymptotic (the formula applies for small n with unavailable terms omitted).

The common finite mean comparisons in the old record were based on SC isoclasses or sampled labeling and do not equal this ensemble. No maximizer claim follows: the anti-involution constraint changes this specified-involution expectation only by first-order scale. The cancellations are actual mirrored path runs, not an assumed statistical independence of symmetry axes.

Archive lenses: [full-tiling perpendicular geometry](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f), [paired reversal gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526), and [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). The [peer's signed compatible replica correction](https://github.com/eliottcassidy2000/each-problem/commit/39474f3e64a683e33153d324d6bac755c51de418) warns that pairwise constraints must be glued before averaging; here the involution forces whole interval runs. No general SC classification or Hamilton extremal theorem.
