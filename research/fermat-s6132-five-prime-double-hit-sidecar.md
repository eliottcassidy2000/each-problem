# The five-prime sidecar of a repeated prime-lane 2-seam

Specific chart: [Nov 24 nontransitive coupled-pentagon seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_nontransitive_seams_20261124/README.md). We use its literal endpoint matrix and parity lane, and [S6131 double-hit spacing](https://github.com/eliottcassidy2000/each-problem/commit/7642f079c52c078dce6f6a79354cd86d8401f270). No primality beyond avoidance of 3 and 5, and no actual repeated physical unit pair is asserted.

Write u=h_X,v=h_Y,q=Q_X,r=Q_Y, P=uv. Suppose a signed Δ=2σ, σ=±1, has both endpoints prime to 3. The archive proves X odd order, Y even order, P prime to3 and Δ≡P mod3. In particular all unit hits along the same fixed-height padding offset in this prime lane have the SAME sign, independently of the width.

## A single hit modulo 5

The odd-cycle packing profile Z_k has exponent parity equal to the order. Since 3≡−2 mod5 we have R_X≡−q and R_Y≡r mod5. In the literal endpoint matrix from the archive this gives

    H0 ≡ P + ur + qr (mod5),
    Δ/2 ≡ P+qr ≡ σ (mod5).

Therefore
    H0 ≡ ur+σ,    H1 ≡ ur+3σ (mod5).

The two endpoints both avoid5 iff
    ur ∉ {−σ,−3σ}.                       (A)

Equivalently ur∈{0,1,3} for σ=+1, or ur∈{0,2,4} for σ=−1. This is a filter on a named cross-profile product, not merely the standard twin-prime restriction on the smaller height mod5.

## Two hits and exact clock compatibility

Now take two prime-lane unit hits at common paddings m,m+k with the same fixed base and offset. As S6131 proves k even. Use L',M' at the first hit; P is fixed, and

    L'=5(qv−ur),   M'=4(R_X r−q R_Y),
    L'(2^k−1)+M'(6^k−1)=0.               (B)

Both coefficients are nonzero because c=2σ−2P is nonzero and k>0. At the second hit q,r multiply by 2^k, while each h is unchanged; thus ur transforms by 2^k. The unit filter P+qr≡σ is unchanged for even k (4^k=1 mod5).

There are exactly two clock cases.

**k≡0 mod4.** The valuations of 2^k−1 and 6^k−1 at 5 are both 1+v5(k), by lifting powers from 16 and 6 respectively. Equation B implies v5(L')=v5(M'). Since 5 divides L', and M'≡2qr mod5, necessarily 5 divides qr. Hence P≡σ mod5. If only one of q,r is divisible by5, the other profile's corresponding h is not zero (primitive profile follows from a unit). More precisely when q≡0,r≠0, u cannot be zero because all three X coordinates would be divisible5; so qv−ur is nonzero. When r≡0,q≠0, v similarly nonzero. In either case v5(L')=v5(M')=1.

**k≡2 mod4.** Since 2^k≡−1 mod5, the two hits flip ur to −ur. Condition A must hold at both: the two allowed three-element sets intersect ONLY at 0. Therefore 5 divides ur. If u≡0, then P≡0, qr≡σ, so q and r both nonzero modulo5; M' is a unit. From B,
    v5(L')=1+v5(k),
    v5(qv−ur)=v5(k).
In particular if v is also divisible5, k must be divisible5. If u≠0 then r≡0, hence P≡σ and v≠0. Now M' divisible5 and from B v5(L')=v5(M')+1+v5(k)≥2. Consequently qv−ur≡0 mod5 forces q≡0 as well.

## Result in one table

For a double hit whose four endpoints avoid 3 and 5:

| Clock gap | Necessary profile branch |
|---|---|
| 0 mod4 | 5 divides q r, P≡σ. If exactly one slot Q divisible5, both L',M' have 5-adic valuation1. |
| 2 mod4 | Either 5 divides u and q r≡σ (both Q units), with v5(qv−ur)=v5(k); OR 5 divides both q and r, P≡σ. |

In particular if P, q and r are all prime to5, **at most one** unit hit on that full fixed-offset ray can have both endpoints prime to15. If P is prime to5 and precisely one Q is divisible5, any two surviving hits must have k divisible4. This sharpens the 2-adic tariff in S6131 by imposing v2(k)≥2 in that branch. These are necessary conditions; the formal integer profiles still need genuine literal tournament realizations. A positive unit or two prime-to15 endpoints is far weaker than a twin-prime proof.

## Why this is a meaningful fixed-ray refinement

The earlier exact S-unit theorem says finite prime support cannot supply an infinite nontransitive unit family. The present result is on repeated unit hits within one arbitrary fixed base offset (new primes unrestricted across bases). It separates the old prime-to-3 parity lane from a new independent prime-five **coupled-clock** condition. Roots the literal endpoint matrix, Mersenne-padding inverse, and the parity of full ordered path-cover polynomials. Compare [KPS S283](https://github.com/eliottcassidy2000/each-problem/commit/682167b113ce527f0efc4a98878777380898227f), where named pair contractions resolve a missing carry bit, and [Noether's correlated 2/13 reset surface](https://github.com/eliottcassidy2000/each-problem/commit/fa4cef53e7d2617964fe4d73dec24a3612dc3059), where both coordinates must lift together. In our setting the repeated-hit equation first fixes the actual common clock, then primes 3 and 5 provide independent valuation tariffs. No numerical equivalence with the other models is claimed.
