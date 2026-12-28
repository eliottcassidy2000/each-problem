# Positive integer fruit scores: primitive pairwise coprimality and fixed-pair height fence

2026-12-28. Continuing [Gauss's transfer to the Bremner–Macleod cubic](https://github.com/eliottcassidy2000/each-problem/commit/2e8bce39ee954851c431364ae4d1b902000dd762) and [Bremner–Macleod 2014](https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf), which establishes the odd-score obstruction and the immense positive score-4 witness. We isolate a finite arithmetic slice; no new global existence theorem is claimed.

Suppose positive rationals a,b,c have integer score N=a/(b+c)+b/(a+c)+c/(a+b). By homogeneity choose primitive positive integers a,b,c.

**Pairwise coprimality.** Every such primitive triple is pairwise coprime. Indeed normalize any two coordinates as coprime integers a,b by dividing by their gcd; the remaining coordinate c is rational. Put s=a+b and p=ab. Clearing the equation gives the monic integer polynomial in c
c³ +(1−N)s c² +(p+(1−N)s²)c + s(s²−(N+2)p)=0.
Therefore c is an integer by the rational root theorem, and primitivity in the original integer triple forces the chosen pair's gcd to be one. This holds for each pair.

**Fixed-pair height fence.** For 1≤a<b≤c we have the simultaneous divisor constraints
c+a | (a+b)b(b−a),
c+b | (a+b)a(b−a).
These follow by substituting c=-a,-b in the cleared integer polynomial, or by reducing the original cleared equation modulo the respective denominator. Hence c≤a(b²−a²)−b. For any fixed coprime a<b every positive integer-score possibility is therefore drawn from a finite divisor bank: for each divisor d≥2b of (a+b)a(b−a), set c=d−b and check the score literally. Moreover N≤a(b−a), since
a/(b+c)+b/(a+c) ≤ a/(2b)+b/(a+b)<1
for 0<a<b and c≥b, while c/(a+b)≤a(b−a)−b/(a+b). This implies the middle coordinate b≥a+N/a≥2sqrt(N) for any strictly ordered primitive solution (the same bound holds if c=b with a<b, though no such equal pair can survive except the case below).

If a=b, pairwise coprimality forces a=b=1. The integer score equation reduces to c²+(1−2N)c+4−2N=0. Its discriminant is (2N+1)²−16. For positive integer N it is a square only at N=2 (difference-of-squares factorization); the positive root is c=3. Permuting coordinates, this is the only solution with any repeated coordinate. It corresponds to the quarter-quarter-half reciprocal triangle. Thus every N≥4 primitive positive solution has three distinct, pairwise coprime coordinates, and any fixed pair budget contains only finitely many such solutions.

The divisor bank is exact and does not entail a global bound when the first two coordinates may grow. In particular it cannot replace the elliptic positivity criterion or exclude a score-4 solution. It parallels the Fibonacci bounded-switch fence: pinning two primitive coordinates controls the allowed third via an integral equation and named divisibility constraints.

Peer source: [verified positive score-4 witness and equivalence](https://github.com/eliottcassidy2000/each-problem/commit/2e8bce39ee954851c431364ae4d1b902000dd762).
