# Transfer 404 — exact geometric Bonferroni threshold and affine offset repair

Source: [opus S330 checkpoint HYP-7065](https://github.com/eliottcassidy2000/math/commit/a5ff1f452be167cc8b20dc4c6a179833390876b5). This is explicitly a planning checkpoint; no finished DFS results are in the pinned commit. The corrected finite witnesses were established independently in [transfer 403](https://github.com/eliottcassidy2000/each-problem/commit/65bc6fbd567a18c952fc5f565209cf48804ec4f7). Here we develop the checkpoint's other proposed route, geometric escape, at exact thresholds.

Write C(t) for the count of the 13 bad combs at radius 1/13 and

    f(c)=Σ_(j=0)^5 (−1)^j binom(c,j)
        =1 (c=0), 0 (1≤c≤5), −binom(c−1,5) (6≤c≤13).

The physical fifth Bonferroni certificate is E f(C). It is nonincreasing in c. Its one-bit sensitivity is at most binom(11,4)=330, by the adjacent binomial recurrence (including the jump 1→0).

## 1. Geometric progression: exact threshold is base 3, not base >13

For S={1,Q,...,Q^12}, Q integer ≥2, the exact certificate is negative at Q=2 and strictly positive at **every Q≥3**. This is a statement about the fifth Bonferroni polynomial, not just existence of a lonely time.

Proof of the finite part: partition the circle into thirteen equal cells with states 0,...,12 and weight b_i=1 for i∈{0,12}, otherwise zero. Multiplication by Q maps each cell onto Q whole cells, counted with multiplicity, with indices Qi,...,Qi+Q−1 mod13. Conditional on any prior cell history the new point is uniform on its cell, since each contributing subinterval maps linearly onto the entire cell. Thus this is an exact Markov transfer for the marked bad-bit law at every depth. Initialize one count at each cell with exponent b_i. Update by

    H_(j,c+b_j) += H_(i,c)    for j=(Qi+r) mod13, 0≤r<Q.

After twelve transfers divide counts by 13Q^12. In particular

    B5(Q=2)=−4741/13312,
    B5(Q=3)=332947/6908733,
    B5(Q=6)=50042143/544195584,
    B5(Q=14)=317857344475/3543369523456.

The exact finite replay takes Q=2...29. The all-Q tail follows from the next argument.

## 2. A backward stochastic dominance theorem even with shift-dependent phases

Take a uniform starting phase X_0∈R/Z and any deterministic affine expanding sequence X_(i+1)=Q_i X_i+d_i mod1 with integer Q_i≥2 and real translations d_i. Let X_i be bad if ||X_i||<1/13. In *backward time*, conditional on X_(i+1) and every subsequent phase, X_i is uniform over the Q_i equally spaced preimages (forward all phases are uniform). The number in the bad arc of length 2/13 is at most ceil(2Q_i/13) almost everywhere. Therefore the total count C is stochastically dominated by a sum of independent Bernoulli bits with probabilities

    p_i = ceil(2Q_i/13)/Q_i  (i before last),
    p_last=2/13.

Formal coupling: generate the final point uniformly. At each backward step sample its uniformly chosen preimage with an independent auxiliary uniform random variable, ordering the preimages so all bad ones are first. The bad bit is at most the indicator that this uniform is below p_i. Recurse; the auxiliary uniforms are independent; for the final event use its exact uniform arc sampling. Hence this domination is joint, not an assertion that the physical events are independent. An arbitrary collection of per-step translations and differing integer bases is allowed. When every Q_i is divisible by13, the preimage count is exactly 2Q_i/13 and the entire physical bad-bit bank is independent, even with translations.

By monotonicity of f, if all these p_i≤p_* then

    B5 ≥ Σ_(j=0)^5 (−1)^j binom(13,j) p_*^j.

For Q≥30 one can take p_*=2/13+1/30, giving lower bound 1355190781/231344100000>0. This proves the geometric threshold together with the exact finite part. A useful shift-uniform lower rung is Q=6: p_*=1/6 yields B5≥161/2592 even for arbitrary deterministic shifts. The same conclusion holds for any mixed integer bases whose caps are ≤1/6 (for example 6,12,13,18,19,24,25,26). This is stronger than applying an absolute per-interval discrepancy with growing numbers of components.

## 3. Repair the absolute ratio-clean condition with a common offset

Caution: the archive code's Y*(a,b) takes q≤13 but p unrestricted (nearest integer to qb/a). Pure powers of 14 are Sidon but **not Y*-clean**: q=1,p=14 for adjacent speeds gives zero. This difference matters even if the ratio exceeds thirteen. To avoid this resonance, use the literal affine progression

    a_i = A Q^i + D,    i=0,...,12.

For any integer A≥1, let U,V be independent uniform on [0,1) and t=(floor(AV)+U)/A; the actual phases are Q^i U+D t mod1. Compare with Q^i U+D V. Conditional on V the latter phases evolve by affine Q-map with common translation (1−Q)DV, precisely the backward theorem above. Each phase discrepancy is at most D/A, independent of Q^i. Its probability of changing the bad bit is at most 4D/A, since Q^i U+DV is uniform. Telescoping f one bit at a time, not charging its full range for every mismatch, gives

    |B5(actual affine speeds)−B5(torus affine phases)| ≤ (330·4·13)D/A.

In particular choose Q=6,D=8,A=3000023. The actual integer speeds have gcd1, no multiple of13, minimum literal Y*=40 under q≤13/p unrestricted, 78 distinct positive differences. Mixed parity (a_0 odd, all others even). Thus

    B5 ≥ 161/2592 − 17160·8/3000023
        = 9782611/598158432 > 0.016.

This is an explicit nonenumerative escape at base6, with exact size and error. The maximum speed is 6,530,397,073,993,736. It is not an improved small-scale witness over transfer403; it is an analytic family certificate that never enumerates O(max speed) teeth. For Q divisible13, the torus comparator instead has *exact* independent margin 35035/371293. Choosing D sufficiently large compared with the desired absolute Y threshold and A much larger than D Q^12 gives a family of literal Y-clean progressions: for q≤13 and gap r, qD(Q^r−1)<a_i/2 ensures nearest p=qQ^r and remainder qD(Q^r−1). Choose D coprime to 13(Q−1), and impose A≡1 mod D, A≡1−D mod (Q−1), A≡0 mod13 (CRT). Then gcd(A+D,A(Q−1))=1 and all speeds are nonzero mod13, so these are primitive examples. This last construction has no minimal-height claim.

## 4. Exact replay

```python
from fractions import Fraction as F
from math import comb,gcd
from itertools import combinations
def wall(p):return sum((-1)**j*comb(13,j)*p**j for j in range(6))
def geometric(Q):
    H=[[0]*14 for _ in range(13)]
    for i in range(13):H[i][int(i in (0,12))]=1
    for t in range(1,13):
        N=[[0]*14 for _ in range(13)]
        for i in range(13):
            for r in range(Q):
                j=(Q*i+r)%13
                for c in range(t+1):N[j][c+(j in (0,12))]+=H[i][c]
        H=N
    h=[sum(row[i] for row in H) for i in range(14)]
    assert sum(h)==13*Q**12
    return F(h[0]-sum(h[i]*comb(i-1,5) for i in range(6,14)),13*Q**12)
assert geometric(2)==F(-4741,13312)
assert geometric(3)==F(332947,6908733)
assert all(geometric(Q)>0 for Q in range(3,30))
assert wall(F(2,13)+F(1,30))==F(1355190781,231344100000)
assert wall(F(1,6))==F(161,2592)
Q,D,A=6,8,3000023
S=[A*Q**i+D for i in range(13)]
assert gcd(*S)==1 and all(x%13 for x in S)
assert len({b-a for a,b in combinations(S,2)})==78
assert min(min(q*b%a,a-q*b%a) for a,b in combinations(S,2)
           for q in range(1,14))==40
assert wall(F(1,6))-F(17160*D,A)==F(9782611,598158432)
```

## 5. Active archive and peer lenses

* [Abstract structures: same address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md), [cross-field dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md): keep affine offset and direction, not merely ratio. The repair above retains both and uses a backward lift, distinguishing the actual circle-time model from Collatz integer dynamics.
* [Numerology 6 / THM-217 transfer-matrix weight](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-217-transfer-matrix-gk.md) via [numerology 6](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md): combinatorial weights at different levels must be distinguished from alternative moment reparametrizations. We retain the actual 13 cell weights, not the archived H-variance formula or a claim of same generating functions.
* [Translations: power-fading principal mode](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md), contrast [inverse-log exact single stream](https://github.com/eliottcassidy2000/math/commit/63e6bee4bcef96780dd6ed45d33d16877fa3b479): a small coefficient need not remove relevant information. Here an offset of 8 is essential for literal Y* even as its observer error fades; no RH implication.

Peer bridge: the [odd Cayley absolute factorization chart](https://github.com/eliottcassidy2000/each-problem/commit/9ba492ce3972401be79457730e212890d46e5866) retains exact divisor checkpoints rather than a dyadic address alone. Our exact preimages are finite physical phase checkpoints, although they are not integer divisor receipts. Next: whether stochastic domination can be extended to nonintegral ratio near-multiples with small signed drift, as opposed to integer affine maps only. No unrestricted LRC(14), Collatz, or Erdős151 result follows.
