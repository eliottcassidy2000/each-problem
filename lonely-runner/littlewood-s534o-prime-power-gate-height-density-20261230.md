# Exact height and density of the missing full-support harmonic gate (S534o)

Source: [Oracle S534o](https://github.com/eliottcassidy2000/math/commit/4eb27ef04e5360c093fe7212017e5aadd27134d0), transfer 1824. Independent audit by arithmetic_bridges, 360 exact enumeration checks for q=3..7, m=2..4, B=1..24. Scoped result, not a Lonely Runner proof.

Let q=n/gcd(n,2), m=n−1. At threshold 1/n the nonconstant Fourier coefficients of the circular bad interval vanish exactly at nonzero multiples of q. The earlier [S531 gate](https://github.com/eliottcassidy2000/each-problem/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6) says that for q≥3 primitive speed banks lack a full-support zero-sum harmonic iff exactly one speed is a unit mod q and all others are multiples of q. (Full support means every frequency is nonzero and outside qℤ.)

## Counting and asymptotic density
For unordered distinct positive primitive m-element subsets of [1,B], the number with this obstruction is exactly
[
\sum_{1\le a\le B,\ (a,q)=1}\ \sum_{d\mid a}\mu(d)\binom{\lfloor B/(qd)\rfloor}{m-1}.
]
Indeed choose the unique unit a; choose the remaining distinct multiples qb_j; the primitive restriction gcd(a,b_1,...,b_{m−1})=1 is precisely the inner Möbius sum. For fixed q,m≥2 the limiting fraction among primitive banks is
[
\frac{m\varphi(q)}{q^m\prod_{p\mid q}(1-p^{-m})}.
]
For ordered entries, all primitive residue patterns modulo q have asymptotically equal weight: Möbius inversion for common divisors coprime to q gives the same constant B^m q^{-m}∏_{p∤q}(1−p^{-m}), via CRT in each coordinate. Truncation of the sum above D is bounded by B^m Σ_{d>D}d^{-m}; repeated entries are O(B^{m−1}), and ordering cancels. There are exactly mφ(q) obstructed patterns and q^m∏_{p|q}(1−p^{-m}) admissible patterns. For q=2 the obstruction is an odd number of odd speeds, giving fraction 2^{m−1}/(2^m−1).

At n=18 this is 102/(9^17−3^17) = 102/16677181570526406, approximately 6.12×10^{-15}. The archive sample bound 79 excludes all such banks, since the 16 required multiples of 9 have maximum at least 144.

## Minimum height even with the denominator sieve
For n≥6, B≥q(n−2) and equality forces the tail q,2q,...,(n−2)q. It covers every denominator 2..n−2 and also n (using q or 2q). Since gcd(q,n−1)=1, none of the tail covers n−1. Thus every denominator 2..n is covered iff a=k(n−1), 1≤k≤q−1, gcd(k,q)=1. There are exactly φ(q) such banks. They are primitive, since gcd(a,q)=1. At t=1/[q(n−1)] the tail phases are j/(n−1), strictly safe; the active phase is k/q, at least 1/n from the nearest integer. For even n this is strictly safe. For odd n, if k is 1 or q−1 one can perturb in the inward direction while retaining the tail slack. n=18 gives six a=17,34,68,85,119,136.

## Independence despite complete denominator coverage
Let L=lcm(1,...,n), M its prime-to-q part, and e=max_{p|q} ceil(v_p(L)/v_p(q)). Use the bank 1,q^e M,q^{e+1},...,q^{e+m−2}. Its second speed is divisible by L, yet the strictly successively separated q-valuations (in the sense of divisibility by q after factoring the indicated powers) ensure every nonempty supported harmonic has no zero sum: divide a shortest-valuation term by its q-power and reduce modulo q, leaving an invertible speed factor times a frequency nonzero mod q. Therefore the bad indicators are mutually independent at this fixed threshold; safe mass exactly (1−2/n)^m. In particular n=18 has L=12252240, e=1, speeds 1,L,9²,...,9¹⁶, safe mass (8/9)^17. This is a denominator-covered bank with no statistical coupling of these indicators, not a claim of independence at arbitrary thresholds.

Archive bridges: [S525 primitive rational grid](https://github.com/eliottcassidy2000/math/commit/f20baf2bd2dca5eb720ad8c3b1860365cf47b2f3), [S533c physical mod-three occupation](https://github.com/eliottcassidy2000/each-problem/commit/daa26aa27cd5c1dd947fab8b57555f69a4b13842), and S531 valuation-chain independence. The correct distinction is between cutoff height, rarity measured in primitive residue space, and actual harmonic interaction.
