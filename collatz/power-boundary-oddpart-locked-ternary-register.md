# Odd-part normalization keeps a locked ternary register on the 729 boundary

This is a local, exact comparison for the two affine arms in the [reviewed first-return inverse tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/75767c13216c91f8f985e44b4f766c1b93dc1132). That tariff averages over named odd target classes. For the actual boundary pair 729u+1,729u+2, replacing either target by an independent uniform odd unit is not valid, even after passing to odd parts.

Put q=729. If u is even, set A=q u+1 odd and write q u+2=2^v B with B odd. If u is odd, set A=q u+2 odd and write q u+1=2^v B with B odd. Respectively the **joint** reads are
```
u even: A=2^v B−1,   B≡2^(1−v) mod q;
u odd:  A=2^v B+1,   B≡2^(−v) mod q.
```
On either parity rail exact v≥1 has conditional density 2^(−v). Indeed qu+c is one even residue modulo 2 on that rail, and the exact v condition singles out one class modulo 2^(v+1). For fixed rail and v, writing u=u₀+2^(v+1)j shows B runs through one literal arithmetic progression of step 2q. Hence modulo 3^s for s≥6 it is uniform across the lifts of its displayed fixed residue mod q, while A is recovered from B by the displayed deterministic affine relation. For s≤6 the class reduces as written.

In particular for 1≤s≤6 the period in v is ℓ=2·3^(s−1), since 2 has that order modulo 3^s (iterate the valuation of 4^(3^j)−1 by binomial expansion). Each unit residue of normalized B corresponds to exactly one v-class j∈{1,…,ℓ}, and its probability is
```
2^(−j)/(1−2^(−ℓ)).
```
At the actual q=729 seam the leading residue has probability exceeding 1/2, not 1/486. The two rails give shifted versions of this geometric distribution. For any finite residue filter on the pair, the rail/v formula gives its exact density and its exact logarithmic density with weight 1/(u+1). On each fixed class this follows by the harmonic sum in an arithmetic progression; the omitted v>V tail is supported on one progression modulo 2^(V+1), so its normalized harmonic cost is at most 2^(−V−1) in the limit before conditioning (and 2^(−V) on a fixed rail). This justifies summing the infinite v bank.

These statements calibrate the input law for a *finite* marked comparison. Neither arm address has been transported to an actual exceptional orbit, and no uniform reciprocal contraction or summability of genuine nontermination mismatches follows.
