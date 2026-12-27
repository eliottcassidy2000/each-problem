# Primitive rough height excludes a smooth-rich high Collatz window

This strengthens the [pointwise rough-height result](https://github.com/eliottcassidy2000/math/commit/8f27d86ac1d7189e3c3544794846fcc203f536ef) for moving endpoints by using the real cancelling linear form as well as the finite ones. No assumption on the probability of the window is needed.

Fix a finite prime bank T. Write x^(T) for the positive part of |x| after removing all T prime powers. For a target sub-bank P⊂T write D_P(x)=∏_(p∈P) p^v_p(x). For positive distinct integers A,B set g=gcd(A,B), a=A/g, b=B/g, c=a−b, and H=max(a,b). For every ε>0 there is a T,P,ε-dependent constant such that
```
D_P(c) ≤ C_ε H^ε (|c|/H) a^(T)b^(T).                 (1)
```
The target P can be empty, in which case the left-hand side is one. The factor |c|/H matters even then.

## Exact place ledger

Use [Schlickewei's p-adic subspace theorem](https://matwbn.icm.edu.pl/ksiazki/aa/aa31/aa3148.pdf), in its multiplicative primitive-integer form. At the real place use c and the smaller of a,b (these are two independent forms); at finite places in T\P use coordinate forms. At p∈P use c and whichever of a,b has larger p-adic valuation (either if tied). Because gcd(a,b)=1, min(v_p(a),v_p(b))=0, so the chosen coordinate accounts for *all* the p-part of ab. The product of the two absolute values across all places used is exactly
```
(|c|/H) a^(T)b^(T) / D_P(c).
```
There are only finitely many predetermined form families (real larger direction and finite choices). For each family the Subspace Theorem bounds the product below by H^(−ε) outside finitely many rational lines. Each line has at most one primitive positive pair, and c≠0, so a uniform positive constant absorbs the exceptional pairs. This proves (1). It uses fixed finite prime sets and does not imply abc with moving primes.

## Consequence for a named high segment

For either shortcut sign x↦(q x±1)/2 at odd x, x↦x/2 at even x, fix odd q≥3 and T containing all primes dividing 2q. Consider a literal segment of length ℓ with r≥1 odd steps, endpoints x,z, all sources at least Y, and x≤Y^B, ℓ≤L log Y for fixed B,L. Put A=2^ℓ z, B₀=q^r x, g=gcd(A,B₀). Write g_Tfree=gcd(x,z)^(T)=g^(T). Then for every η>0 and sufficiently large Y the reduced outside-bank product must satisfy
```
x^(T) z^(T) / g_Tfree²  > Y^(1−η).
```
In particular two such endpoints cannot both have outside-bank parts at most Y^(1/2−δ) for any fixed δ>0.

Indeed A/B₀=∏_(odd source u)(1±1/(q u)); even steps cancel. Hence |A−B₀|/max(A,B₀)=O(ℓ/Y), on both rails, and A≠B₀ because r≥1 and the sign is fixed. H≤(2q)^ℓ x is polynomial in Y. In (1) the reduced product a^(T)b^(T) is exactly the displayed endpoint product. The left side is at least one; choose ε so that H^ε≤Y^(η/2). Rearrangement gives the strict power bound once Y is large. A common rough divisor is therefore a real obstruction too, even if the individual endpoints have large rough parts. On one fixed forward orbit the relative real gap after its first odd step is bounded below by a seed-dependent constant, so the real factor adds genuinely new information for *moving high windows*, not a stronger exponent on a single fixed seed. The height threshold remains ineffective and this neither controls arbitrary long windows nor proves descent.

Three unrelated archive comparisons:
- [Centered Pollock common pair-sum collisions](https://github.com/eliottcassidy2000/math/blob/1c431ea9044d342335752ee60b0e654902033934/05-knowledge/results/pollock_centered_collision_equal_pair_sum_paucity_20261210.md): a named partial relation lives even with no common entry; here the common rough divisor matters only after passing to the primitive endpoint pair.
- [Gauss–Walsh phase vs magnitude](https://github.com/eliottcassidy2000/math/blob/d03d89a54779b99ed27bc145d7ba6befe69b85e8/04-computation/gauss_walsh_magnitude.py): a local magnitude register can lose the small real difference, which is the decisive extra datum here.
- [Farey gap-sum distribution proposal](https://github.com/eliottcassidy2000/math/blob/d17a63ddc0d61295cc82defbe3bc5af8fff38549/05-knowledge/hypotheses/HYP-3834-lonely-distribution-function-farey-gap-sum-collapse-constant.md): local endpoint information and a global aggregate are separate tests; no archive conjectural collapse constant is used.
