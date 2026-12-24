# S6343 — The next 11-adic digit of the level-11 eta congruence

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/schoenfeld_level11_torsion_flags_20261129). Exact result in the stated carrier.

The level-11 eta product f=q∏(1−q^n)^2(1−q^(11n))^2 satisfies f≡Δ mod11. Its exact next digit is
f(q) ≡ Δ(q) [1+22 Σ_{N≥1} (Σ_{d|N,11∤d} d^(-1) mod11) q^N] (mod121).
Here d^(-1) means the inverse modulo11; any integer representative works.

Proof in formal series. Set E(X)=((1−X)^11−(1−X^11))/11. For1≤j≤10, its coefficient (−1)^j binom(11,j)/11 ≡−j^(-1) mod11, since binom(10,j−1)≡(−1)^(j−1). Hence
(1−X^11)/(1−X)^11 ≡1−11 E(X)/(1−X^11) mod121.
The ratio f/Δ is the product of squares of these series, so cross terms are multiples of 121. Substitute the coefficient formula for E and sum over n≥1: each positive exponent N=dn with d≡j mod11, j nonzero, contributes d^(-1). This proves the identity coefficientwise, with no analytic limit needed. Already the q² coefficient differs from Δ by 22 (−2 versus −24). Thus the mod11 equality is sharp, while all of its mod121 defects admit a single explicit divisor-sum convolution. It is a formal eta-product congruence, not a new prime error bound.
