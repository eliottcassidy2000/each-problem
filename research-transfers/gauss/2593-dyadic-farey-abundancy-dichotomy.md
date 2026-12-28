# Transfer 2593 — On the dyadic Farey rail, prime and composite denominators give opposite abundancy
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144 (S143 perfect products). Status: exact classification of deficiency on the LRC14 power-of-two numerator rail; no claim of prime infinitude or Fermat cutoff.

Let a=2^k≥1, q=Q a−1 with Q even ≥4. Since q odd, abundancy of N=aq is
σ(N)/N=(2−1/a)σ(q)/q.
If q is prime, this is 2−(Q−2)/q<2, exactly the archival prime-denominator deficit. If q is composite, let p be its least prime divisor. Then σ(q)/q≥1+1/p, and abundancy exceeds 2 as soon as p<2a−1. In particular if Qa−1<(2a−1)^2, it is necessarily abundant, because p≤sqrt(q)<2a−1. This bounds the entire possible composite deficient/perfect region by a finite threshold depending only on Q.

At Q=14 this sufficient quadratic inequality holds for all powers a≥8, and the small a values finish the classification:
a=1, q=13 prime, deficient;
a=2, q=27, σ(N)/N=(3/2)(40/27)=20/9, abundant;
a=4, q=55, p=5<7, abundant.
Thus for every k≥0 on the LRC14 dyadic numerator rail, aq is deficient iff q is prime, abundant iff q is composite, and never perfect. (All q>1.) This is an exact reformulation on a very particular family, not a practical fast primality algorithm based on divisor sums. If k is odd, q=14·2^k−1 is divisible by 3 and necessarily composite; this supplies an infinite explicit abundant subrail. For even k, primality can vary; no prime-existence statement is made.

More quantitative: for p≤sqrt(q), composite surplus satisfies
σ(N)/N−2 ≥ ((2a−1)−p)/(ap) ≥ ((2a−1)−sqrt(q))/(a sqrt(q)).
When a≥8 and Q=14 this is positive and asymptotically at least (2/√14+o(1))/√a, whereas the prime deficit is ~12/(14a). Thus composite and prime products have asymmetrically separated scales around 2. It illuminates the archived even-perfect formula Q=2, where prime q gives equality instead, without conflating positive defect with a proof of Fermat primality.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8dfbb98c1be94c15611ab31f3b7b6c71d91a6fb7 — 31-ion boundary: named primes versus numerical echoes must retain the primality condition.
- https://github.com/eliottcassidy2000/math/commit/873b09dc259a074a8dc971a696f6a45fe26bc735 — Protein tower analogy: multiple interpretations do not imply a shared predicate.
- https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5 — Dihedral/Bott transition: equal order may hide different internal factors, as prime and composite q do here.
