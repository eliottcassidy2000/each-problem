# Uniform first continued-fraction digit and two-strip exclusion for multinacci norm units

Archive S127 [uniform norm-to-convergent gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md) proves for k≥3 that positive norm-unit pairs |F_k(p,q)|=1 give continued-fraction convergents of the multinacci root α, with |α−p/q|<2/p^k for 1<p/q<2. We extend this to a uniform exact initial digit and a new exclusion for **all positive norm-unit pairs**, not only inverse powers of α.

Put T=α^k=(2−α)^(-1), s=2^k. Then

    floor(T)=s−floor(k/2)−1.

The initial continued fraction is [1;1,floor(T)−1,...]. Every positive unit p/q other than 2/1 has q≥floor(T). In fact the two strips 2q−p=1 and 2q−p=2 contain no positive norm-unit solution at any k≥3. In quantitative form every nontrivial positive unit pair obeys

    2q−p ≥3,   q > (3−2/q^(k−1)) T.

This is an exponential denominator fence, not a complete higher-degree Thue classification.

## Exact first digit

The root identity is (2−α)α^k=1. The test x=2−1/(s−k) satisfies x^k>s−k: Bernoulli's inequality gives x^k≥s−sk/(2(s−k))>s−k because s>2k. Since (x−1) f_k(x)=1−(2−x)x^k, f_k(x)<0, hence x<α by the unique positive root. Thus T>s−k.

The telescoped difference has the exact formula

    s−T = (1/2) Σ_(j=1)^k (2/α)^j.

Writing 2/α=(1−1/(2T))^(-1)>1, we get

    k/2 + k(k+1)/(8T) ≤ s−T
       ≤ k s/(2T) < k/2 + k²/(2(s−k)).

The upper bound is <k/2+1/2 for k≥6, since k²/(2^k−k)<1 there; the ratio decreases thereafter by direct cross-multiplication. These inequalities prove the stated floor for both parities. For k=3,4,5 the lower bound on s−T above gives the needed upper bound on T; the tests (2−1/m)^k>m at m=6,13,29 respectively give T>m, exactly the claimed floors.

Since α∈(3/2,2), the first two partial quotients are 1,1. After these the complete quotient is (α−1)/(2−α)=T−1. Thus the next convergent has denominator floor(T), and all later positive convergents have at least that denominator. The unit p/q=2/1 does indeed give F=+1.

## Excluding the strip r=2q−p=1

By the archived convergent and approximation gate, a nontrivial positive unit has q≥floor(T)≥6 and

    |r−q/T| < 2q/p^k < 2/q^(k−1).

For r=1 this implies |q−T|<2T/q^(k−1). At k≥6, every integer has distance at least 1/(8T) from T. For even k, the distance to the ceiling is s−T−k/2≥k(k+1)/(8T), and the distance to the floor exceeds1/2. For odd k, write T=floor(T)+1/2−(s−T−k/2). The last parenthesis is <36/[2(64−6)]<3/8 for all k≥6, so the fractional part exceeds1/8 and is less than1/2. Both distances again exceed1/(8T). On the other hand q≥floor(T) implies T<q+1 and q≥6; then q^(k−1)≥q^5>16(q+1)²>16T². The norm gate would give |q−T|<1/(8T), contradiction.

For k=3,4,5, the bound |q−T|<2T/q^(k−1) restricts q to floor(T) or ceiling(T). Direct exact F_k(2q−1,q) values are:

    k=3: q=6,7: −7,34.
    k=4: q=13,14: −1611,491.
    k=5: q=29,30: −245312,485369.

None has absolute value1. This covers the entire first strip, not an interval search with unknown cutoff.

## Excluding r=2

The same approximation bound gives q/T>2−2/q^(k−1)≥35/18, since q≥6,k≥3. As T>s−k, we get q>(35/18)(s−k)>s+1 for all k≥3 (at k3 the bound already exceeds9, and the margin increases). But the homogeneous norm satisfies F_k(p,q)≡p^k≡(−2)^k mod q. A unit norm requires q to divide one of (−2)^k−1 or (−2)^k+1, both nonzero and absolute value≤s+1. This is impossible.

We have proved r≥3. Applying the approximation inequality once more then gives the final denominator fence. The cubic exceptional pair (103,56) has r=9, consistent with the result. The proof uses neither an assertion about all higher-degree units nor an identification of field-degree and rank-two lattices.

Three archive bridges: S120's missing-degree regular-lift obstruction illustrates why the first apparent rational chart can fail; S119's carry congruence retains the signed integer difference; S125's exact Lucas cofactor formula preserves the local position rather than the Fibonacci count. Here the root-dependent floor and the named small integer r produce a uniform discrete rejection, beyond a mere numerical approximation of α. No general Thue–Mahler finiteness bound or classification is claimed.
