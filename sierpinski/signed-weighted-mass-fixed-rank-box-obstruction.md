# Signed weighted mass and the fixed-rank box obstruction

AI-assisted extension of the [positive weighted bad-base mass theorem](https://github.com/eliottcassidy2000/each-problem/commit/16dd8bd1c961519e3d8d74570d571c6da3302aeb) and independently proposed signed rational reconstruction bank. Under the same fixed-k square-root height fence, replace 1/e by **1/(2e)** in the weighted mass bound. For Y=A X^(4/3) the guaranteed asymptotic fraction of high-order prime bases is at least [1-3/(8e A^(3/4))]^(4/3) whenever A>(3/(8e))^(4/3). Proof: in the preceding entropy construction, assign each included prime independently to numerator or denominator with equal probability. Choose c so total expected log product is X-2X^(3/4), thus each side mean X/2-X^(3/4). The entropy gains ln2 times expected size. Both products <=sqrt(N-1), so coprime pairs inject into the subgroup via reduced rational reconstruction: ad and bc <=N-1. Chebyshev applied to both log sizes and self-information gives the same proof with 1-ln c replaced by 1+ln2-ln c. Contradiction when the weighted bad mass exceeds X/(2e) by a fixed multiple of X. Monotone rearrangement then gives the displayed count fraction. At A=1, the lower fraction is approximately 0.82046 (exact expression above).

## Does adding more numerator/denominator registers improve the constant?

For every fixed integer D>=1 and fixed positive real budgets b_i,c_i with b_i+c_i<=1 (i=1,...,D), consider vectors of D reduced rationals, component i having numerator <=exp(b_i X), denominator <=exp(c_i X), all prime factors <=Y. The coordinatewise reduction to the D-fold product of the subgroup is injective by the same cross-product argument. Even allowing repetitions, signs, and arbitrary correlations of the coins among coordinates, this *box cardinality method* cannot improve the critical constant A0=(3/(8e))^(4/3).

Indeed the size of the bank is at most the product of 2D smooth-integer counts. Let s=1/4+delta/ln Y with delta=ln((8/3)A^(3/4)). Rankin's elementary bound for a single budget b is

    Psi(exp(b X),Y) <= exp(s b X) prod_{p<=Y}(1-p^(-s))^(-1).

Uniform for this s, PNT and partial summation give sum_{p<=Y}p^(-s)=(1/2+o(1))X/ln Y, while the sum of squares is o(X/ln Y). Thus log count of the D-register bank is at most

    D X/4 + D [1+delta+o(1)] X/ln Y.

(If total budget <D the leading upper bound is smaller.) Compare with log(|H|^D)=D X/4+O_k(D sqrt(X)). If A<A0, the negative second-order coefficient prevents any cardinality contradiction; for A>A0, the one-coordinate signed bank already works. This proves a fixed-rank saturation of the rectangular rational carrier; it is not a no-go theorem for any method using cross-coordinate algebraic relations, nonrectangular domains, or modular collisions. In particular adding dimensions without reducing the target group capacity does not improve the base threshold. The point of the named physical marks is that each newly injective residue coordinate also costs an entire new subgroup coordinate.

The proof relies on the peer's signed ratio extension and the corrected square-root fence, not on the withdrawn decreasing-power recurrence. No prime occurrence follows.