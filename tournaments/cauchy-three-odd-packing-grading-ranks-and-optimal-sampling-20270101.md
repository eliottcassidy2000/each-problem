# All-order packing grades: exponential fine rank, quadratic support rank, linear level rank

Actual [monad-explorer June 15 S4 two-dimensions source](https://github.com/eliottcassidy2000/math/commit/8bb55643720a14e9762f6608ababed6c8485ad5a) identifies the fine packing-vector rank with q(n)−3 (q distinct-part partitions, A000009) and conjectures the independence of the coarse levels of the odd-cycle independence polynomial at arbitrary order. The [all-order fine-rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de) immediately proves this, and yields a new intermediate rank and optimal interpolation bank.

Let F_T(y)=Σ_λ N_λ(T)y_λ be the odd-packing polynomial, λ an odd-≥3 partition of weight s=|λ|_sum≤n and cardinality k=ℓ(λ). Our previous theorem identifies the rational span of differences of these vectors over adjacency-cospectral pairs as the full monomial span except empty,(3),(5). In what follows **rank means this within-cospectral difference rank**, applied to the indicated coefficient or evaluation vector.

## A. General grouping rule

Any monomial substitution y_l→w^(a_l), with a_l a vector of nonnegative integers, is linear on the coefficient space before aggregation. Therefore the cospectral-difference image is precisely the span of all distinct w^(Σ_(l∈λ)a_l) attained by an unpinned λ. Its rank equals the number of distinct such exponent vectors. This remains true when two or more fine types map to the same monomial: the fine-rank theorem supplies pure directions, so a merged coordinate cannot have a hidden cancellation. It is not enough to count all exponent vectors if some are solely images of the three spectral monomials.

## B. Three exact nested ranks

1. Fine, retaining every length count: q(n)−3 for n≥5. The cumulative restricted partition GF adds the missing 1-part; thus q(n) is the distinct-part partition number (Euler's odd/distinct bijection). The empty monomial and singleton 3,5 are the three pinned coordinates.
2. Intermediate, retaining both occupied support size s and number of cycles k: substitute y_l=x z^l. Every feasible s satisfies s=3k+2a with a≥0 and s≤n, and every such pair occurs (place all additional weight in one odd part). Thus the exact rank is
   **R(n)=Σ_(k=1)^floor(n/3) (floor((n−3k)/2)+1)−2, n≥5.**
   Here the two deleted grades are (s,k)=(3,1),(5,1); the empty grade never entered the sum. The rank is n²/12+O(n). The first collision of distinct fine types is (3,7) versus (5,5) at n=10, both of grade (s,k)=(10,2). In terms of m=floor(n/3), let g be ceil(m/2) for even n, floor(m/2) for odd n. The closed quadratic quasipolynomial is R(n)=mn/2−3m(m+1)/4+m−g/2−2.
3. Coarse, retaining only number k of odd cycles: put y_l=x. There is one pure image x^k for each 2≤k≤floor(n/3), from the partition 3^k. For n≥7, y7 also supplies x. So the exact rank of coefficients of I(Ω,x) is floor(n/3) for every n≥7 (one at n=6, zero at n=5). This completes the source's separate all-order coarse-level independence conjecture.

These are ranks of coefficient vectors. A single numerical evaluation at nonzero x, e.g. H=I(Ω,2), has rank **one** for n≥6 (zero for n≤5), not floor(n/3). The latter is the number of simultaneously varying polynomial levels. One should not call it the intrinsic dimension of a single scalar without specifying the chosen linear data register.

| n | fine | support × cardinality | coarse polynomial |
|---:|---:|---:|---:|
|5|0|0|0|
|6|1|1|1|
|7|2|2|2|
|8|3|3|2|
|9|5|5|3|
|10|7|6|3|
|11|9|8|3|
|12|12|10|4|
|13|15|12|4|
|14|19|14|4|
|15|24|17|5|
|16|29|19|5|
|17|35|22|5|
|18|43|25|6|
|19|51|28|6|
|20|61|31|6|

The three ranks now have exponential-in-√n, quadratic-in-n, and linear-in-n growth, respectively, all with exact proofs. The table is a direct partition DP and finite summation replay.

## C. Optimal spectral-augmented readouts

Because the pinned coordinates are known from the spectrum, remove them before interpolation. For n≥7, the remaining coarse polynomial has no constant term and degree at most m=floor(n/3). Evaluating it at any m distinct nonzero rational x_i gives a square Vandermonde times a nonsingular diagonal (factor x_i), recovering all m levels. Fewer than m linear scalar evaluations cannot have rank m, since every level-difference direction actually occurs in the span. At n=6 there is only the x² direction, so any nonzero value suffices.

For the intermediate polynomial B_T(x,z)=Σ N_λ x^k z^s, subtract its pinned term. The R(n) exponents e=(n+1)k+s are distinct for the feasible pair coordinates, since 0≤s≤n. Set z_i=q^i, x_i=z_i^(n+1), i=0,...,R(n)−1 for any fixed rational q>1. The readout at (x_i,z_i) has columns (q^e)^i, an ordinary nonsingular Vandermonde. Thus precisely R(n) linear scalar evaluations suffice to recover every unpinned intermediate-grade coordinate, and fewer cannot do so linearly. This is a constructive exact readout scheme, not a numerical stability promise or a lower bound for arbitrary nonlinear encoding of finite tournament data.

The [marked determinant inverse](https://github.com/eliottcassidy2000/each-problem/commit/d10a05bfe7191e044a5d7536d1c23eec12e6ee77) supplies the physical generating function; the [fine rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de) proves that no further linear spectral coincidences survive at any of the grades. This settles both THM-505/S3 and S4 natural-rank conjectures. It does not assert arbitrary coordinate joint realizability or nonlinear injectivity of unlabeled scalar Hamilton counts.
