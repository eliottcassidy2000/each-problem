# All-order +2 wheel profiles and the first cardinality where they forget the prime bank

**Theorem:** The exact entire run-length distribution of any finite odd-prime wheel (allowing powers and nonunit steps) follows from a second finite difference of a product. For equally sized sets of distinct odd primes the unlabelled unit-step directed graph first fails to determine the prime bank at **four primes**, and already does so for smallest prime3. A single marked nonunit step detects the collision. Infinitely many larger equal-cardinality collisions follow by adjoining common primes. This is local arithmetic, not a proof of twin-prime infinitude. Source [S146 two-prime wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md).

## General wheel theorem
Let M=∏ p^a over a nonempty set of odd primes. Identify the odd residues modulo 2M with Z/M by r=M+2t. An edge increments t by d (r by 2d), allowed iff both r are units, equivalent to t,t+d coprime to M. For integer L>=1 let C_L(d) count all starts of a length-L directed string of successive surviving points. Fix a step d. Each prime p with p|d sees one excluded residue, regardless of length. Each p not dividing d sees min(p,L) distinct forbidden residues. Every allowed residue lifts to p^(a−1) residues modulo p^a. CRT therefore gives
[
C_L(d)=\prod_{p^a\parallel M,\,p\mid d} p^{a-1}(p-1)\prod_{p^a\parallel M,\,p\nmid d}p^{a-1}\max(p-L,0).
]
If at least one active prime p∤d exists, every step-cycle containing survivors hits a hole within p steps; hence the unit graph consists only of finite directed paths. For a path with n vertices there are max(n−L+1,0) starts of length L. Taking a second difference, the number of components of exactly L vertices is
[
h_L(d)=C_L(d)-2C_{L+1}(d)+C_{L+2}(d).
]
The largest length is exactly min(active primes)−1: the product C_(pmin−1)>0, C_pmin=0. Total edges C2, vertices C1, components C1−C2. If no active prime exists, all unit step orbits are cycles of length M/gcd(M,d), so the above string count still holds but the finite-path inversion is not applicable. For two distinct primes and unit step the source's precisely two paths of every shorter length and q−p+1 maximal paths follow directly from the second difference.

An arbitrary finite simultaneous bank of required offsets A, not just consecutive offsets, has count ∏ p^(a−1)(p−|A mod p|), since the forbidden residues are the negatives of A. Thus marked left/right boundary holes can be included by exact inclusion-exclusion, and multiple named comparisons compose at the offset level rather than multiplying marginal survival probabilities.

## Identifiability with bounded number of primes
For squarefree M and d unit, C_L=∏(p−L) whenever 1≤L<pmin. The unlabeled directed path graph determines every C_L, as well as the smallest prime m=pmin via the longest path. Suppose the number k of distinct primes is known. Define P(X)=∏(p−X) with leading coefficient (−1)^k. If k≤m then the values at 1,...,m−1 and P(m)=0 determine the polynomial uniquely: two candidates of the same leading coefficient differ in degree≤k−1, with m distinct roots. Thus their prime roots coincide. In particular for any fixed k≤3, the full unlabelled run spectrum determines the prime bank, without needing the modulus. This distinguishes conditional reconstruction with known cardinality from factoring a supplied modulus.

At k=4, the explicit two banks
```
{3,13,37,53}
{3,17,19,79}
```
have different moduli 152958 and153102 but exactly equal C1=44928, C2=19635, C_L=0 for L>=3. The equalities follow from (12·36·52)=(16·18·78)=22464 and (11·35·51)=(15·17·77)=19635. Each graph consists of 5658 singletons and 19635 directed edges, so the unlabeled graph is identical, not just the first moments. The smallest-prime3 condition implies no further lengths exist. This proves the **first equal-cardinality failure at four primes**. Adjoining any finite set of common primes other than the original seven primes preserves the equalities C1,C2 and smallest prime3, so there are collisions at every cardinality k>=4, and infinitely many for each k>=5. This is exact structural aliasing under unit-step probes, not an explicit family of prime gaps.

## Adaptive marked read repairs the entire prime support
For any d, including p powers,
[
C_2(d)/C_2(1)=\prod_{p\mid d, p\mid M}\frac{p-1}{p-2}.
]
Every factor is strictly >1. A named prime-step d=q detects q in the support iff this ratio exceeds1. More generally a step equal to a product of candidate primes detects whether any is present, providing a group-testing oracle by exact integer comparison. This is a mathematical observation cost, not an efficient factoring algorithm (the candidate universe and step magnitudes are part of the input). Once all distinct primes are known, C1/∏(p−1)=∏p^(a−1) determines their powers by unique factorization. One read at d=13 distinguishes the collision: C2=21420 versus19635. Every unit-step probe continues to alias the pair.

### Finite direct replay
```json
[
  {
    "P": [
      3,
      13,
      37,
      53
    ],
    "M": 76479,
    "hist": {
      "1": 5658,
      "2": 19635
    },
    "edges": {
      "1": 19635,
      "2": 19635,
      "13": 21420,
      "17": 19635,
      "19": 19635,
      "37": 20196,
      "53": 20020,
      "79": 19635
    }
  },
  {
    "P": [
      3,
      17,
      19,
      79
    ],
    "M": 76551,
    "hist": {
      "1": 5658,
      "2": 19635
    },
    "edges": {
      "1": 19635,
      "2": 19635,
      "13": 19635,
      "17": 20944,
      "19": 20790,
      "37": 19635,
      "53": 19635,
      "79": 19890
    }
  }
]
```
These enumerate 153030 t-positions for both wheels and each marked step. The collision found by comparing 6513 increasing three-factor prime banks through prime≤300; the proof of minimal **cardinality** is the interpolation argument, not minimality of the numerical moduli.

## Archive connections
- [S197 regime break of signed tournament invariants](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2696-from-boxeph-2026-07-21-boxeph-s197-thm-1970-the-n7.md): the ordinary complete signature first fails at particular finite size. Here we know the exact analogous cardinality4 even without a large census.
- [S66 weighted divisor/F1 interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/README.md): prime-labeled monomial evaluation is faithful only retaining weights. Here C_L is a product evaluation, interpolable until the shortest prime caps the number of observable arguments.
- [S92 joint order quadratic observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/README.md): 64→24→16 folded states hide joint successor information. Here the complete ordinary run graph still hides support; a single named nonunit step separates these two states.
- Euclid's S5902 quartic Smith spectrum distinguishes the two Gaussian legs: in the wheel the ordinary run profile likewise preserves scalar products while a marked prime-step exposes the lost actual prime coordinate. [Peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798049951590949).

Next: quantify optimal number of product-step tests when the candidate bank has fixed size, with exact ratios rather than binary group tests, and examine what additional information actual consecutive-prime gaps need beyond this local wheel.
