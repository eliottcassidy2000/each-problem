# The 89/11 six-adic clock and exact reflected Pythagorean bank

Let p≡−1 mod6 be a positive integer >1, not necessarily prime. Define A=max(v₂(p−1),v₂(p+1)) and B=v₃(p+1). At every k≥1 the oriented unit order is

    ord_(6^k)(p)=2^max(1,k−A) · 3^max(0,k−B).

The projective order modulo ±1 equals half this if k=1, or if p≡3 mod4 and k≤A; otherwise it equals the oriented order. Consequently for prime p the number of irreducible factors of Φ_(6^k) is eventually the exact constant 2^A·3^(B−1), with degree equal to the oriented order. The arithmetic factors are actual Frobenius orbits. At p=89 (A,B)=(3,2), mature factor count24; at p=11 (2,1), count4. At k=2 their orders are 2 and6, at k=3 they are6 and18, and the ratio is6 from k≥4. Their *projective* orders at k=2 are2 and3. Shared inversion mod6 loses genuine independent 2- and 3-adic depth.

Proof: modulo 3^k, odd p≡−1 mod3 has order 2·3^max(0,k−B) by the elementary binomial/LTE identity for odd multiples and powers of3. Modulo 2^k the order for k≥2 is 2^max(0,k−A) if p≡1 mod4, else 2^max(1,k−A) (square once then lift the power of2); k1 order1. Take the lcm. For a simultaneous −1 return when k≥2, p must be3 mod4 and exponent odd. For odd exponents v₂(p^e+1)=v₂(p+1)=A, so this is possible precisely k≤A, and e=3^max(0,k−B) works. In the cyclic generated subgroup that return has half the order. For prime p coprime to6, Frobenius acts on primitive roots by p exponentiation. Its orbits all have the indicated order; degree φ(6^k)=2^k3^(k−1) gives the mature count. No distribution of actual primes is inferred.

## Dyadic Pythagorean parameter reflection

Put m=2^r with r≥2, 0<n<m odd. The primitive Euclidean triple has hypotenuse P=m²+n² and reflected hypotenuse P'=m²+(m−n)². Both are 1 mod8. At the two endpoints n=1,m−1 the 2-primary depths of P−1 are exactly 2r and r+1 respectively; for *every other reflected pair* they agree, and equal v₂(n²−1). Indeed away from n=1, both v₂(n−1),v₂(n+1) have sum ≤r+1<2r, and away from both endpoints the sum ≤r. The change P'−P=m(m−2n) has valuation r+1, so the interior depth is unchanged.

At ternary depth t≥1, requiring both P,P'≡−1 mod3^t has a much stronger jointly marked constraint:

    n ≡ m/2 mod 3^t,
    5m²+4 ≡0 mod 3^t.

Here division by2 is in the unit ring. Subtract the two square expressions and use m a unit mod3, then substitute n≡m/2. Conversely these two constraints suffice.

For the physical odd bank 0<n<m, count unordered reflected pairs with both ternary depths at least t. Set H=floor((m/2−1)/3^t). Then the exact count is

    [3^t | 5·4^r+4] · floor((H+1)/2).

Indeed n=m/2+3^t j with j odd and 0<|j|≤H; each reflected pair is one j>0. This formula explicitly cuts out residue solutions without a physical representative. In particular joint high precision is impossible once 3^t>m/2−1. The r-side condition is exactly one residue class modulo 3^(t−1): 4 generates the principal-unit subgroup modulo3^t (v₃(4−1)=1); −4/5 is in it. Thus joint depth is a unique clock on the dyadic exponent, paired with a separate physical interval restriction.

The asymmetric version: for u,t≥1 with t≥u, P≡−1 mod3^t and P'≡−1 mod3^u have exactly one n-residue modulo3^t if 3^u divides 5m²+4, none otherwise. The quadratic n²=−(m²+1) has two simple roots mod3, uniquely lifted. Only n≡m/2 mod3^u can meet the reflection condition, so precisely one of the two high-depth roots works if the lower joint constraint holds. Again physical n need not occupy that residue class.

Example m=8: P bank 65,73,89,113. For n=1,3,5,7 yield v₂(P−1)=6,3,3,4, respectively; n=1 and7 are the exceptional reflected pair. The center exponent r=3 satisfies 5m²+4=324=4·3^4, hence the modular joint clock permits four ternary digits. Yet only one unordered physical pair (n=1,7) meets depth1, and none meet depth2. The interior pair n=3,5 has P=73,89 and not both are −1 mod3. This is a concrete limit on treating a formal lifted clock as a physical prime-family realization.

## Replay

Checked all p=5,11,…,299 (including composites), k≤6, by literal multiplication returns and projective ±1 returns: 300 cases. Checked each unordered reflected odd parameter pair for r=2,…,12, t=1,…,9: 18,423 named comparisons. Every count matched the closed formula.

Archive lenses: [signed 89/11 Fibonacci clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md), [odd-square ternary continuation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/odd_square_20260921_synthesis.md), [twin sandwich 27-state odometer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/twin_sandwich_27_projective_odometer_20261206/README.md). [Hardy's two-adic full vector and projective order split](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86) is a different carrier with the same requirement to keep the scalar sign. This is an exact cyclotomic splitting and reflected parameter-bank theorem; no prime infinitude, Fermat or Chan–Pak conclusion.
