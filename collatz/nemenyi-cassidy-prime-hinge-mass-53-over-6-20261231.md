# Integer-hinge receiver: prime mass 53/6 off the CRT grid

This sharpens the source-dependent [mass-11 prime-column receiver](https://github.com/eliottcassidy2000/each-problem/commit/f3085e86560b9464f9eab9d86e22d88204b466b7) by retaining integer multiplicity, not replacing it with an exponential Jensen bound. The physical columns, anchor labels and cofinal accuracy are still hypotheses.

**Theorem.** Let Q be distinct primes and let S=sum 1/q≥53/6. Suppose that for each q at least 1−1/2000 of its multiples in [1,X] have a common actual orbit-meeting anchor label for that column. The anchor's eventual outcome bit may vary with q. Let s be the share of eventual successes in [1,X]. After greedily retaining m primes with 53/6≤S≤28/3, if
```
X ≥ 9000000000 (m+1)^44,
```
then min(s,1−s)<3/1000. (The same cutoff with the original bank size is sufficient.) This is below the Cassidy deficit ~.00306086045 and improves the sufficient mass 11 by 19.7%. It selects neither endpoint on its own nor constructs the physical meeting columns.

## 1. Exact dual for a marked multiplicity

Write e=1/2000. For either opposite-bit class Q_a let Z=sum_{q in Q_a} 1[q|n], S_a=sum_{q in Q_a}1/q and E the mismatching outcome event, of mass d. By the physical anchor hypothesis E[Z 1_E]≤e S_a, even without residue independence of E. For every positive integer k,
```
k d − e S_a ≤ E[(k−Z)_+].
```
Indeed k1_E≤ Z1_E+(k−Z)_+. Given a distribution of Z and a budget for E[Z1_E], this is the exact dual family for fractional selection of E (fill the lowest Z levels first, and possibly part of the binding level). For the present theorem only k=1,2 are needed.

On a literal CRT grid independent divisibility has Bernoulli parameters 1/q. For each discrete convex function f, E f(Bernoulli(p))≤E f(Poisson(p)) because f(z)≥f(0)+z(f(1)−f(0)) for integers z≥0. Conditioning on the other independent factors gives successive replacements; their Poisson sum has mean S_a. Thus
```
E(1−Z)_+ ≤ exp(−S_a),
E(2−Z)_+ ≤ (2+S_a) exp(−S_a).
```
This is an upper bound from exact independence of the finite divisibility model, not from independence of actual orbit outcomes.

## 2. Preserve the hinges off the CRT grid

For k=1 use degree 44 upper Bonferroni polynomial sum_{j≤44} (−1)^j binom(Z,j), with degree 45 lower. For k=2 use degree 43 upper
```
P_43(Z)=sum_{j≤43} (−1)^j(2−j) binom(Z,j)
```
and degree 44 lower. The full Newton expansion equals (2−Z)_+. For integer z>r≥3 the truncated expression is
```
(−1)^r binom(z−1,r) [2−zr/(z−1)],
```
which is positive at odd r and negative at even r; at z≤r the expansion is exact. The gap of the adjacent upper/lower pair is 42 binom(Z,44). This keeps the literal multiplicity-two binding, rather than applying an unrestricted continuous tilt.

On [1,X], an intersection of j named prime divisibilities differs from its CRT probability by <1/X. The floor error in either polynomial is at most 45(m+1)^44/X≤5e−9. In the independent model the truncation errors are at most (28/3)^45/45! and 42(28/3)^44/44!, both <5e−9 by integer comparisons using the greedy mass cap. Hence for either class, with R=10^-8,
```
d − e S_a ≤ exp(−S_a)+R,
2d − e S_a ≤ (2+S_a)exp(−S_a)+R.
```

## 3. Two endpoint tests suffice in each range

Set U=28/3 and b=min(s,1−s). If b≥.003 the two mismatch masses are b and 1−b. For a lower bound d0 on either one, define
```
g1(x)=d0−e x−exp(−x)−R;
g2(x)=2d0−e x−(2+x)exp(−x)−R.
```
Both are concave on x≥0 (second derivatives −exp(−x) and −x exp(−x)). If g_k is positive at T and U, the corresponding class must have S_a<T. The following endpoint table uses only exact rational estimates of exp:
```
b range              small-class (k,d0,T)    large-class (k,d0,T)   total cap
[.003,.0031]         2,.003,8.83             1,.9969,.0032           8.8332
[.0031,.01]          2,.0031,8.7             1,.99,.02                8.72
[.01,.5]             1,.01,6                 1,.5,1                   7
```
All caps are strictly less than 53/6; contradiction. Concavity rather than approximate root-finding supplies the entire interval. The first cap is 22083/2500 <53/6 exactly.

Rational certificate (all 12 endpoint checks and 2 tail checks independently replayed using BigInt fraction arithmetic):
```python
from fractions import Fraction as Q
from math import factorial
U=Q(28,3); e=Q(1,2000); R=Q(1,10**8)
def lower_exp(x):
    return sum(x**j/factorial(j) for j in range(51))
for k,d,T in [(2,Q(3,1000),Q(883,100)),
              (2,Q(31,10000),Q(87,10)),
              (1,Q(9969,10000),Q(32,10000)),
              (1,Q(99,100),Q(2,100)),
              (1,Q(1,100),Q(6)),
              (1,Q(1,2),Q(1))]:
    for x in (T,U):
        a=k*d-e*x-R
        assert a>0 and a*lower_exp(x)>(1 if k==1 else 2+x)
assert U**45/factorial(45)<Q(1,200000000)
assert 42*U**44/factorial(44)<Q(1,200000000)
assert Q(22083,2500)<Q(53,6)
```

## 4. What is still needed

The 2000 accuracy is used in the budget of the actual mismatching prime incidences. The receiver does not assert that every prime possesses the required orbit-meeting anchor, or that the required cutoff contains enough such primes. For a family of cofinal actual certificates, the further choice of the upper endpoint still requires the source's positive-success input and/or finer errors. The [physical 7/4 credit transport](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd) identifies a different route to marked actual meetings and finite shifted credit, not such a family of prime certificates. No Collatz proof.

Archive parallels: [Poisson critical trimming](https://github.com/eliottcassidy2000/math/commit/8759e09826783814b915b07d68530c849eb0f225) prices named lower tails before summing; [sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) distinguishes total mass from overlap; [small-quantile kernel rigidity](https://github.com/eliottcassidy2000/math/commit/33b72d4e8561d33c05ef1ccf618064690f0a35d8) warns that a projected distribution must keep the binding quantile. The new hinge is a literal integer-capacity/convex-order argument, not use of any unresolved archival speculation.
