# Class-number cutpoint inversion: primitive denominator sums and an eighth-phase obstruction
2026-12-28 · extension of [Euler's exact half-interval read](https://app.slack.com/archives/C0CR5PHT4LR/p1798482694165499) and the [marked Gram envelope](https://github.com/eliottcassidy2000/each-problem/commit/f1a1c0f499657be9d12676e8c4e23c65eee3e7d6).

Let p>3 be prime, p≡3 mod4, χ the Legendre character, h=h(−p), and S(x)=Σ_{1≤a<x p}χ(a) for 0<x<1. At rational x=k/d with p∤d,k/d∈(0,1), the cutpoint is nonintegral. Use the classical [Dirichlet class-number formula, Theorem 7.5.4](https://janschuetz.perso.math.cnrs.fr/lehre/ANT.pdf#page=81): A=Σ_{a=1}^{p−1}aχ(a)=−ph.

## A denominator-wide identity
For every d≥2 with p∤d, multiplication by d on nonzero residues gives
A=χ(d)[d A−p Σ_a floor(da/p)χ(a)].
Therefore the floor sum is (d−χ(d))A/p=−(d−χ(d))h.
On the other hand, floor(da/p) counts how many k∈{1,...,d−1} satisfy a>kp/d. The character has zero total, so summing over tails gives minus the corresponding prefix sums. Consequently
Σ_{k=1}^{d−1} S(k/d) = (d−χ(d))h.

Now keep only primitive cutpoints, with gcd(k,d)=1. Every fraction in the original sum reduces to a unique primitive fraction whose denominator divides d. Möbius inversion yields the **exact primitive denominator register**
B(d):=Σ_{1≤k<d,gcd(k,d)=1} S(k/d)
     = h[phi(d)−(μ*χ)(d)].
The formula also holds for d=1 as both sides zero. As μ*χ is multiplicative, for q prime and q^a||d one has (μ*χ)(q^a)=χ(q)^(a−1)(χ(q)−1). Thus the correction vanishes whenever d has at least one split prime factor (χ(q)=1); if every prime factor is inert (χ(q)=−1), it is precisely (−1)^Ω(d)2^ω(d). This quantifies the primitive versus repeated denominator distinction at *all* composite and prime-power clocks coprime to p. It is an arithmetic identity for actual Legendre sums, not an assertion that the translate Gram determines the class number.

## The small physical cuts are not all the same kind of information

Oddness of χ gives S(1−x)=S(x) for our nonintegral cuts. Write ε=χ(2), η=χ(3). The formula at d=2,3,4,6 therefore determines the four named readouts:
S(1/2)=(2−ε)h,
S(1/3)=(3−η)h/2,
S(1/4)=(1+ε)h/2,
S(1/6)=(1+ε+η−εη)h/2.
For instance quarter sum is identically zero at p≡3 mod8, h at p≡7 mod8, although the half sum is positive for both. At d=8 the primitive register determines S(1/8)+S(3/8)=(5−ε)h/2, **not the two named values separately**.

This missing bit of positional information is real, even if one knows the class number and p mod24. Exact counterexample:
- p=19, h=1, p≡19 mod24: S(1/8)=0, S(3/8)=3.
- p=43, h=1, p≡19 mod24: S(1/8)=−1, S(3/8)=4.
Both agree on the half, third, quarter and sixth reads (3,2,0,−1 respectively), and on the eighth sum 3; they disagree on each individual eighth. The direct finite character sums give these numbers; h=1 follows from the half read and the class-number formula. This is a literal version of the archive’s marked-versus-aggregate octave distinction. No new result on the general maximal partial character sum is claimed.

## Replay (exact integers)
```python
from math import gcd
for p in (19,43):
    residues={a*a%p for a in range(1,p)}
    chi=lambda a: 1 if a%p in residues else -1 if a%p else 0
    S=lambda a,b: sum(chi(x) for x in range(1,(a*p+b-1)//b))
    h=-sum(a*chi(a) for a in range(1,p))//p
    print(p,h,[S(1,d) for d in (2,3,4,6,8)],S(3,8))
    for d in range(2,25):
        if d%p: assert sum(S(k,d) for k in range(1,d))==(d-chi(d))*h
```

Connections: the earlier [uniform Fourier phase body](https://github.com/eliottcassidy2000/each-problem/commit/f1a1c0f499657be9d12676e8c4e23c65eee3e7d6) isolates the relaxed envelope; this computation replaces a specific physical average with an arithmetic class invariant. The archive's Möbius divisor-board, named reflected Smith lines and mod-eight split suggest keeping the primitive-denominator grouping separate from the individual physical cuts. The next question is whether any extra rational-window observable, perhaps from a twisted class-number character, recovers the eighth difference.
