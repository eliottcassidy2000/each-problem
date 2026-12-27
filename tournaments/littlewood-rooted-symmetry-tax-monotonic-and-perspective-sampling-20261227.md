# Transfer 933 — Absolute central-binomial failure, monotone symmetry tax, and the rooted sampling bias

Source [Opus S92y](https://github.com/eliottcassidy2000/math/commit/7fcf408085526efda72df62898c27513c873fab0). Its numerical table is correct, but its prose confuses a relative approximation with an absolute central-binomial bound. The following gives an exact replacement, continuing [the two filtrations](https://github.com/eliottcassidy2000/each-problem/commit/810d163ab1a799b622bcd71625e0e88f527acb65).

Let T(n), P(n), D(n)=nT−P be ordinary unrooted, vertex-rooted classes and total lost root perspectives. Define τ(n)=D/(nT) and I(n)=2^binom(n,2)/n!.

## 1. The central-binomial approximation fails permanently at seven

D/2 equals binom(2n−6,n−3) for n=3,4,5,6. At n=7 it is 76 versus 70. For n≥8 a single Burnside profile, (3,1^(n−3)), already contributes 2^(f(f+1)/2)/f! to D/2, with f=n−3. At f=5 this is 32768/120>252. Its successive ratio 2^(f+1)/(f+1) exceeds 4 for f≥5, while the central-binomial ratio is 4−2/(f+1)<4. Thus the inequality D/2>binom(2n−6,n−3) holds at every n≥7; their ratio diverges, even though τ tends to zero. Individual profiles are rational and positivity suffices. The φ(7)=6 observation does not describe an activation law.

## 2. The relative tax strictly decreases for all n≥3

The exact values for n=3,...,10 are
```
1/3, 1/4, 1/5, 40/336, 152/3192, 784/55040, 7216/1723824, 117088/97330560.
```
In particular the tax first falls below 1% at n=9, not at small n≤5. It obeys τ(n)~16(n−1)(n−2)4^(−n) from pass 932. Moreover τ(n+1)<τ(n) for every n≥3.

Proof beyond the finite bank: set S=D/I, U=T/I, A=16(n)_3·4^(−n). For every n≥50,
```
A ≤ S ≤ 1.002 A,   1 ≤ U ≤ 1.001.
```
To prove it, split off the (3) profile. For supports 5≤s≤9, the ratio of each remaining profile contribution to A changes from n to n+1 by
```
(n−2)/(n+1−s) · 2^(2−2j),  j=(s−r)/2.
```
It is ≤1 for n≥s, since s−2≤2^(2j−2) for these profiles (check s=5,6 and then j≥3). At n=50 the exact sum of these ratios is less than 10^−10 (approximately 2.6633357×10^−23), verified below.

For s≥10 the pair-orbit bound of pass 932 gives Σ_(s≥10) s q^s, q=n·2^(-(n−1)/3). This is at most 12q^10 when q<.001. At n=50, q<.001, so the bound is <12·10^−30, whereas A(50)>10^−25; thus the tail is <.001 A. The ratio q(n+1)/q(n)≤5/6, so the bound shrinks faster than A (whose successive ratio is (n+1)/(4(n−2))≥1/4). Hence the tail estimate persists. U−1≤S/3, since any nonidentity profile moves at least three labels. These bounds imply
```
τ(n+1)/τ(n) ≤ 1.002·1.001 · n/[4(n−2)] < .27  (n≥50).
```
The same estimate with (n+1) replacing n in the numerator proves S/U decreases for n≥50. Exact Burnside integer arithmetic gives all remaining comparisons through 51. It also gives D/T≤1 for n=1,...,51 (equal at 3,4,5), hence this holds at every order by the preceding estimates. A check of D/T≤1 uses only D and T, not a rounded percentage.

## 3. Three sampling measures, not just two

Let Q be uniform over unrooted classes, L the class of a uniform labeled tournament, and R the underlying unrooted class after choosing a uniform vertex-rooted class and forgetting its root. For class C write a(C)=|Aut(C)| and d(C)=n−number of vertex orbits. Then
```
L(C)/Q(C)= U/a(C),
R(C)/Q(C)= (n−d(C))/(n−D/T).
```
Every symmetric tournament has d≥2: automorphism groups have odd order and every nonsingleton vertex orbit is odd and at least 3. Since D/T≤1, the sign of R−Q is positive exactly on rigid classes for n≥3. Summing the positive part yields the **exact rooted projection total-variation law**
```
TV(R,Q) = Q(rigid)·τ/(1−τ).
```
This is distinct from the labeled/unlabeled variation. In the [triangle-module census](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/euclid-crypto033-tournament-orbit-entropy-module-census.md), μ=16 binom(n,3)4^(−n) is the mean localized cyclic triangle count, and TV(L,Q)~2μ. Thus
```
TV(R,Q) ~ 6μ/n,
TV(R,Q)/TV(L,Q) ~ 3/n.
```
Root-forgetting biases the same exceptional classes as labeling, but at a different scale.

There is more: conditionally on symmetry under Q, the loss d is asymptotically exactly 2. Indeed the triangle-module census gives Q(sym)~3μ, and E_Q d = nτ~6μ; since d≥2 on sym, E_Q[d−2 | sym]→0. In particular Q(d≠2 | sym)→0 by Markov. Under the projected rooted law R, the ratio of symmetric frequencies to Q(sym) is exactly
```
[1−E_Q(d | sym)/n]/[1−τ]
 = 1−2/n+o(1/n).
```
This describes a root perspective loss, not unconditional ranking accuracy or independence of comparison information.

## 4. Exact replay

For n=1,...,51, enumerate odd partitions λ. With zλ=∏d^a_d a_d!, o=(n−len λ)/2+Σ gcd(d_i,d_j), and s=n−a_1, add (n!/zλ)2^o to U*(2^binom(n,2)) and s times that to S*(2^binom(n,2)). There were 35,679 partition visits. Compare successive τ via cross multiplication, not floating point. At n=50 the subset with 5≤s≤9 has summed s-weight less than 10^−10 of the (3) profile. For the mean check compare D numerator≤T numerator for each n (equality n=3,4,5).
```
for n in 1..51:
  t=d=0
  for lam in odd_partitions(n):
    w = (factorial(n)//z(lam))*2**pair_orbits(lam)
    t += w
    d += (n-multiplicity(lam,1))*w
  assert d<=t
  if n>=4: assert d*(n-1)*prev_t < prev_d*n*t
  prev_t,prev_d=t,d
```
The [nearest-converse support study](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/tournament-nearest-self-converse-logarithmic-automorphism-support.md), [marked simplex orbits](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/marked_simplex_rotation_20261203/ORBITS.md), and [leaf spectrum](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/session209/leaf-spectrum/PROOF.md) distinguish support, marked stabilizer and observer weighting. Gauss's [relative rotation clock](https://github.com/eliottcassidy2000/each-problem/commit/e8ab7d55329d7106b13aaf4460a0037036468fab) supplies another precise marked stabilizer read. Here the root-orbit deficit weights actual ordinary classes; no universal chromatic or conjectural arithmetic equivalence is established.
