# Higher subset-sum separation in actual Gilbreath rows over composite moduli

The [one-site sieve](https://github.com/eliottcassidy2000/math/blob/fe1a18e7f2365f7a625ce344790b68c8fe5e29e9/research/gilbreath_actual_prime_sweep_one_site_linear_pieces.md) and [unique endpoint for same-row edge comparisons](https://github.com/eliottcassidy2000/math/blob/57d67e95a184de2238725c2a5723f09770bb82b6/research/gilbreath_same_row_endpoint_sieve_depth_loglog_over_thirdlog.md) also separate sums of any fixed number of distinct cells. The point is not merely that the coefficients have bounded gcd: a named extreme has *unit* slope even for an even composite modulus.

## Unit-extreme lemma and modular slab

Start with half-gaps of odd primes; write the positions relative to an odd marked anchor as p_i=p_*+2u_i. A row-d output at i depends on the interval of u sites [i,i+d+1]. On varying its extreme u site, every folded layer has one varying child and one fixed child, so the output is a chain of d absolute values starting from a unit-slope affine function. Its at most 2^d pieces all have slope ±1. For a fixed stencil of distinct cells with signs ±1 in the same row, the rightmost prime belongs to exactly one of the cell intervals, so their signed combination has the same property. More generally this works for mixed rows whenever one extreme belongs to one cell with coefficient ±1. For equal-row comparisons of two subset sums, cancel common cells first. For comparing two same-row absolute distances, use their signed pre-absolute differences with the two possible relative signs; if an extreme is shared, use the other one if it is unique. Distinct equal-row edges cannot share both extrema.

For mixed-row comparisons of distances whose prime-support hulls differ, an extreme is again unique. If that extreme was the original start, re-anchor the sieve at any other marked prime site and retain the original start as an offset label. All marked sites are still prime, the new base is in [X,2X+Y], and the offsets now lie in [−Y,Y]. This costs just a constant-factor box change per label. In particular there is no need to exclude even composite moduli when this unit-extreme test applies.

For a forbidden set of residues of cardinality U mod q, the number of possible integer offsets of the free site in a box of width O(Y) is
```
 O(U(Y/q+2^d)).
```
On each piece, every full q-block has U possibilities and at most one extra U is lost on the boundary (up to an absolute factor). The lengths add across pieces; do not multiply the bulk term by 2^d. The exponential boundary count cannot in general be replaced by a polynomial on all abstract tapes, by [the sharp tent construction](https://github.com/eliottcassidy2000/math/blob/2a96032ee185071839f497516adae6d9ae6cdc05/research/gilbreath_endpoint_piece_count_sharp_exponential_tent_20261215.md). The unit change was also checked at both possible ends in a deterministic mix of 6,000 signed stencils on positive integer tapes.

## Consecutive-prime consequence

Fix k≥1, a fixed width exponent b>0 and exponents 0<β<α<1, 0≤η<α−β. Write L=log X, ℓ=log L, T=L^β, H=floor(ℓ^b), D=floor(c ℓ/log ℓ), with c sufficiently small depending on these parameters. Before seeing a window, choose at most L^η marked modulus/residue pairs, each modulus in [L^α,2L^α], allowing composites. On almost every start in [X,2X], at every row through depth D, every nonempty signed sum of at most 2k distinct cells avoids the 4T-neighborhood of each marked residue. When the residue is zero, *all distinct k-subsets in a single row* have pairwise circularly separated sums (as do all subsets of sizes ≤k, including the empty set). If H is smaller than D+2, simply truncate D to H−2. In particular b≥1 gives the full stated order of depth.

Proof: for at most 2k cells there are at most K=2k(D+2)+1 marked primes including the original start. For fixed k, abstract interval-overlap templates and signs take (D+2)^{O_k(1)} possibilities; truncate successive rank gaps above D+2. Work on the standard span-bounded cohort Y=ceil(H L ℓ), losing O(1/ℓ) by the sum of spans. Count other offsets as in the one-site sieve, replace its final slab by the above bound with U=O(T+1), and use the same uniform prime tuple bound X exp(−jℓ+O(j log ℓ))+O(X^(1/4)) for j distinct sites. The relative bulk term is at most
```
 exp(−(α−β−η)ℓ + (K−1)log H + O_k(K log ℓ+D)).
```
The boundary term replaces α by 1, so is no worse. The polynomial templates and total candidate-offset count are X^o(1), making the CRT error negligible. Taking c small yields the assertion. The standard perturbation argument carries over with a factor depending on k: the Lipschitz cost of a signed sum of at most 2k row-d outputs is bounded by 2k·2^d times the maximum change in prime positions. This conclusion is about fixed bounded sum lengths, not a uniform dissociation statement for all supports.

## Exact packing obstruction

In a row of n cells, circular separation by >T of the k-subset sums forces q ≥ T binom(n,k) for k≤n. In row zero, write g_i for the positive half-gaps and m=binom(H,k). For *real* k-subset sums with separation ≥T, their total is at least T m(m−1)/2. It is also binom(H−1,k−1) Σg_i. Thus the actual prime span is at least T H(m−1)/k. A positive-proportion cohort consequently needs H^k=O_k(log X/T), by the same sum-of-spans estimate (take a sufficiently large constant span cutoff). This is a subset-sum packing restriction, not [the cubic span restriction for the ordinary distance sweep](https://github.com/eliottcassidy2000/math/blob/8566c337690ea5ea869bdf0d1a3cdda87c118531/research/gilbreath_row_zero_mesh_cubic_span_barrier_20261215.md) or a claim at the prime-2 wall.
