# Corpus passage 39: Frobenius factor-tree stabilization for the 89/11 six-clock

Read user-supplied convo.md lines 18368–18890 in full. The source contrasts the height89 tournament deck, 6+1 Hamilton-cycle profile, and the orders of 89 and 11 modulo 6 and 36. We derive a complete arithmetic tower rather than treating the numerical echo as an identification of group actions.

Let p be a prime p≡−1 mod6. Put A=v₂(p²−1), C=v₃(p+1). Thus A≥3,C≥1. Over F_p the irreducible factors of Φ_(6^k) (k≥1) all have degree
```
L_k = 2^max(1,k−A+1) · 3^max(0,k−C),
```
and their number is
```
B_k = 2^(k−max(1,k−A+1)) · 3^(k−1−max(0,k−C)).
```
In particular B_k stabilizes exactly from k0=max(A,C) onward, at B∞=2^(A−1)3^(C−1). The stabilization is a marked factor-tree property: the map α↦α^6 sends primitive 6^(k+1)-th roots onto primitive 6^k-th roots, intertwining Frobenius. Each primitive root has six primitive lifts. Each orbit in level k has exactly 6 L_k/L_(k+1) child orbits, all of length L_(k+1). Thus after the last split each factor has exactly one child and its degree sextuples at every subsequent level. The number alone is not used to infer the tree.

## Proof

The roots of Φ_m over an algebraic closure of F_p have multiplicative order exactly m (p∤m), so their Frobenius orbit length is ord_m(p). Since p≡−1 mod3 its order mod3^k is even; using binomial valuation on (p²) gives v₃(p^(2r)−1)=v₃(p²−1)+v₃(r)=C+v₃(r). Hence ord_3^k(p)=2·3^max(0,k−C). For the 2-primary modulus, with even exponent 2r, v₂(p^(2r)−1)=A+v₂(r), since p²≡1 mod8. Consequently the least even exponent satisfying both the 2 and 3 conditions has exactly displayed 2 and3 valuations. This is the least common compatible exponent; no odd exponent can satisfy the 3 condition. The valuation identity follows by the standard binomial expansion (or LTE) for a unit congruent1 mod3 or mod8. Hence L_k and B_k=φ(6^k)/L_k, since φ(6^k)=2^k3^(k−1).

Let 6^k=m. A primitive 6m root can be parametrized by a unit exponent modulo 6m; every unit residue modm has exactly 6 lifts modulo6m, all units because m already divisible2,3. The sixth power maps these six to a single primitive root modm. Multiplication by p on exponents commutes with the reduction. Therefore all child orbits above an orbit have the same length L_(k+1), and total 6L_k elements. This proves the branching factor. Each ratio L_(k+1)/L_k is in {1,2,3,6}; it attains6 and remains6 exactly when both k≥A and k≥C. Hence B_k is monotone, becomes constant precisely at k0 and has the stated terminal value.

## The complete 89 versus 11 comparison

For 89: p²−1=7920=2⁴·3²·55, so A=4,C=2. For 11: p²−1=120=2³·3·5, so A=3,C=1.
```
k        1      2      3       4       5
89 L     2      2      6      18     108
89 B     1      6     12      24      24
11 L     2      6     18     108     648
11 B     1      2      4       4       4
```
The degree ratio is exactly6 for k≥4; factor-count ratio then exactly6. The branching words until stabilization are (6,2,2) for 89 and (2,2) for 11. This explains an actual arithmetic sixfold factor and terminal 24-versus-4 invariant, while keeping distinct from the tournament height-89 path/cycle inventory. It also shows why one low-resolution modulus cannot predict the later congruence phase.

Three archive lenses: [89/11 curvature and Moore layers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md), [order-seven height89 circular spectrum](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/n7_deep_spectrum_89.out), [signed 23/89 clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md). The [two-hop Collatz phase theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/e787992706c5abee95f290d8d128dee8f0d16eb6) independently shows how an extra ternary exponent can kill a low-resolution universal property; here the exact valuation controls which new roots split instead. No theorem identifying the tournament fiber with the cyclotomic factor tree is asserted.
