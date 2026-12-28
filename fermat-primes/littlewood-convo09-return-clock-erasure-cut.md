# Convo 9 — exact return-clock erasure cuts and a Fermat-prime equivalent

Corpus lines 2834–3333 discuss the characteristic-two augmentation cube, the difference between C8 and C2³, the Zsigmondy depth-six phenomenon, reciprocal Möbius successor, and the Fano line in U(24). The precise mathematical starting point is the archive's [return-clock geometry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zsigmondy_clock_geometry_natural_numbers_20261209.md), which already proves birth multiplicities and prime-only lcm recovery. The additional observation below is a sharp erasure law: information at distinct physical primes is not the same as information at distinct depth levels.

Fix a>b≥1 coprime, n>1, M=a^n−b^n and d_{p,j}=ord_{p^j}(a/b). The full bank has all (p,j) with 1≤j≤v_p(M). All return periods divide n and their lcm is exactly n: the birth theorem ensures a period-n level. Alternatively ord_M(a/b)=n because a^d−b^d is strictly smaller than M at d<n. Three banks are relevant:

* level bank: each p^j has a distinct observer;
* physical-prime bank: one observer per maximal p-adic precision, retaining its prime name;
* shallow prime bank: only first-level p.

To destroy recovery of n (using lcm), delete enough observers so at least one q^e || n no longer divides the recovered lcm. For a fixed q|n write N_q=a^(n/q)−b^(n/q), R_q=M/N_q. A level d_{p,j} contains the full q-part of n iff d_{p,j} does not divide n/q, iff j>v_p(N_q). Consequently the numbers of observers that must be deleted to remove this coordinate are respectively

```
L_q = Ω(R_q)
P_q = ω(R_q)
S_q = ω(M) − ω(N_q).
```

Here Ω counts factors with multiplicity and ω distinct primes. The formula for P_q holds because the maximal level contains the full q-part if and only if the valuation increases. For S_q, a first-level observer contains the full q-part precisely when p|M but p∤N_q.

Taking the minimum over q|n gives the exact erasure budget to lose lcm recovery. This is a sharp physical statement: removing all named observers for any minimizing q achieves failure, and every smaller removal leaves one observer for each maximal prime-power coordinate. If the shallow bank does not recover n to begin with, its minimum is 0. There is no assertion that surviving arbitrary high-depth levels provide independent random observations. A deletion of a whole physical prime destroys all its depths together.

For base 2, n=6, R_2=9 and R_3=21. The two cut profiles are (L_2,L_3)=(2,2), (P_2,P_3)=(1,2), (S_2,S_3)=(1,1). So individual depth erasures tolerate one missing level, but a single physical prime erasure can destroy recovery. This is a concrete distinction between the eight-element group's temporal and joint coordinates rather than an analogy based solely on size.

## Fermat reduction

Take base (2,1), n=2^k, k≥1. There is only one maximal exponent coordinate, and R_2=2^(2^(k−1))+1=F_(k−1). Hence the minimum prime-erasure number is ω(F_(k−1)), the minimum depth-erasure number Ω(F_(k−1)), and these coincide with the shallow-prime minimum ω(F_(k−1)) because gcd(2^(n/2)−1,2^(n/2)+1)=1. A Fermat number is never a nontrivial perfect power: if F_m=y^r for odd prime r, y odd, then 2^(2^m)=(y−1)(1+y+…+y^(r−1)), and the second factor is odd and >1. For r=2 and m≥1, F_m lies strictly between (2^(2^(m−1)))² and its next square. F_0=3 is prime. Thus ω(F_m)=1 iff F_m is prime.

It follows, exactly, that *there are only five Fermat primes iff, at every base-two dyadic rung n=2^k with k≥6, the shallow return-clock bank still recovers its full period after erasing ANY one prime.* The same equivalence holds for the maximal-precision physical-prime bank or single individual depth erasure. The five familiar primes give erasure budget 1; at k=6 the two primes 641 and 6700417 give budget 2. This is a reduction, not a proof of the uniform redundancy conjecture. Note the difference from the old period-existence theorem, which shows just budget ≥1.

## Joint observer and network extension

A named observer with period d corresponds to a hyperedge in the set of maximal q-parts covered by d. Erasure robustness is determined by minimum vertex incidence (a coverage min-cut). Minimum faithful observer subbank is instead a minimum hyperedge cover of all q-parts, generally different. For completely independent retention of each observer with probability t, the exact success probability is an inclusion-exclusion polynomial:
```
P(recover n)= Σ_(J⊆ primes(n)) (−1)^|J| (1−t)^|∪_(q∈J) B_q|,
```
where B_q consists of observers carrying the full q-part. For the full level bank, union size equals Ω(M/gcd_(q∈J) N_q)=Ω((a^n−b^n)/(a^(n/∏_(q∈J) q)−b^(n/∏_(q∈J) q))). This uses gcd(a^r−b^r,a^s−b^s)=a^gcd(r,s)−b^gcd(r,s) for coprime a,b; the same formula with ω holds for the maximal-prime bank. For shallow primes replace Ω ratio by ω(M)−ω(gcd N_q). Here independent erasure is an explicitly defined model, not a prime distribution assumption. The all-coordinate interaction is visible in the alternating inclusion-exclusion polynomial even if each coordinate alone is well protected.

## Finite check and connections

{
  "checked": 243,
  "checks": 297,
  "records": [
    {
      "n": 2,
      "M": 3,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 3,
      "M": 7,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 4,
      "M": 15,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 5,
      "M": 31,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 6,
      "M": 63,
      "primeCut": 1,
      "levelCut": 2
    },
    {
      "n": 7,
      "M": 127,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 8,
      "M": 255,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 9,
      "M": 511,
      "primeCut": 1,
      "levelCut": 1
    },
    {
      "n": 10,
      "M": 1023,
      "primeCut": 2,
      "levelCut": 2
    }
  ]
}
Every one of the 297 maximal-prime-coordinate instances for coprime 2≤a≤9, 1≤b<a, 2≤n≤10 was checked by trial factoring M and enumerating literal modular orders; all three counts agreed.

Archive roots: [integral comparison tower](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/integral_comparison_tower_simple_groups_m24_ogg_20261209.md), [six-edge tetrahedral 63](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zsigmondy_quartic_tetrahedral_63_20261201/README.md), [rooted Moore/Berggren clock cuts](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/rooted_moore_simplex_berggren_zsigmondy_27_20261208.md). The peer's [ramified Pisano depth bank](https://github.com/eliottcassidy2000/each-problem/commit/5073b2f16c340ccd86c2fe888646ad7856ec2af4) is an analogous precision-vs-direction separation. The [recent strong tournament realization of every future Fermat prime](https://github.com/eliottcassidy2000/each-problem/commit/2cf38a21c74d83a25c04c508a19cab8e22ee445b) confirms that a representation's existence is not the missing primality exclusion: it is uniform clock redundancy.

Status: exact sharp cut and probability laws; an equivalent Fermat conjecture; no new Fermat-prime exclusion beyond known factorizations.