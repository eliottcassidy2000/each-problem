# Transfer 680 — Jacobian counterexample: a prime-power fiber law

Source: [boxeph S140 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/jacobian_counterexample_verify_boxeph_S140.py), [session ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L956-L969). This transfer separates the established field-level interpretation from a prime-power and CRT calculation. See also [Tao's exposition](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/), [formal verification](https://github.com/deancureton/jacobian), and [finite-field verification release](https://github.com/alerad/alpoge-lean/releases). No priority claim is made for the field histogram.

## 1. Literal map and cubic chart

Put t=1+xy and let F=(A,B,C), where

```
A=t^3 z+y²t(4+3xy)
B=y+3xt²z+3xy²(4+3xy)
C=2x−3x²y−x³z.
```

The determinant is −2; the three source points (0,0,−1/4), (1,−3/2,13/2), (−1,3/2,13/2) have common value (−1/4,0,0). For t≠0 set u=x/t. Then

```
D=1−Bu+3Au²=1/t,
P(u)=2Au³−Bu²+2u−C=0,
x=u/D, y=B−3Au, z=AD³−y²D(D+3).
```

These equations are reversible whenever D≠0; P'=2D. When t=0, A=0, B=−2y≠0, x=2/B, y=−B/2, z=(5x−C)/x³. Thus over odd characteristic the source fiber corresponds precisely to the simple projective roots of the binary cubic 2AU³−BU²V+2UV²−CV³, including infinity exactly when A=0,B≠0. Over the generic characteristic-zero field the normalized cubic has independent three coefficients, hence S3 monodromy.

For an odd finite field of order q, simple projective roots yield 0,1,3 points. A≠0 gives three points iff an unordered triple of distinct finite roots has e2≠0; e2=0 forces all three nonzero, whose reciprocals sum to zero. The number excluded is (q−1)(q−5)/6 outside characteristic 3 and (q−1)(q−3)/6 in characteristic 3: for fixed first reciprocal r, the other excludes r,−r,−2r,−r/2 (the coincidences at characteristic 3 leave two excluded). For A=0,B≠0, infinity and two distinct finite roots with nonzero sum give (q−1)²/2 more. Consequently
T=(q−1)(q²+2)/6 for char≠2,3, and T=q²(q−1)/6 in char 3.
The frequencies are N3=T, N1=q³−3T, N0=2T, by counting source points. This matches the separately formalized odd-field result.

## 2. Odd prime-power lifting

For an odd prime p, each source point over a given target mod p lifts uniquely to a point over each chosen target mod p^a. At every step the new digit solves the invertible Jacobian linear system. Hence every frequency at p is multiplied by p^{3(a−1)} at p^a. The fiber sizes stay 0,1,3.

## 3. Dyadic chart: the distribution stabilizes exactly at 8

The brute mod-2 and mod-4 frequency tables are {0:2,1:5,3:1} and {0:36,2:26,6:2}. For all k≥3 the exact table is

| Number of preimages | Number of target residues mod 2^k |
|---:|---:|
|0|336·8^{k−3}|
|2|112·8^{k−3}|
|4|48·8^{k−3}|
|6|16·8^{k−3}|

Proof. For any x mod 4, on the source ball x+4Z₂³ write F(x+4h)=F(x)+4(J(x)h+4R(h)) with R integral polynomial. The derivative has determinant valuation exactly 1, so its Smith factors over Z₂ are 1,1,2 and J^{-1} has denominator at most 2. The map h ↦ h+4J^{-1}R(h) is a bijective isometry of Z₂³ (the second term is 2-Lipschitz in the divisibility sense; fixed-point iteration is contracting). It induces a bijection at every finite precision. The image ball is exactly F(x)+4J(x)Z₂³, a union of four target mod-8 balls. Each compatible target gives one actual 2-adic preimage in the source ball and exactly two preimages modulo 2^k for k≥3: after dividing by 4, the Smith factor 2 produces a kernel of size two modulo 2^{k−2}. Thus all further digits leave the source-ball roster unchanged.

The entire initial census is only 64 source balls, each contributing four distinct target classes; the following direct replay computes them without a guess about higher precision. The counts by number of compatible balls are 336,112,48,16. In particular the Haar distribution of actual Z₂ fiber cardinality is (0,1,2,3) with probabilities (21,7,3,1)/32; mean cardinality 1/2. The finite congruence fiber law is twice that at every k≥3, with mean 1.

## 4. CRT exact distribution at every positive modulus

If N=∏p^a, the fiber cardinality is the product of the prime-power fiber cardinalities. Thus multiply the histograms in the monoid ring with basis [j] and [i][j]=[ij]. Image density is exactly the product of local image densities: odd p has 1−2T(p)/p³; the dyadic factors are 3/4,7/16,11/32 at exponents 1,2,≥3. The normalized second moment (ordered collision count per target) factors, with odd factor 1+6T(p)/p³ and dyadic factor 7/4,11/4,7/2 respectively. At N=120 the complete histogram is {0:1399056,2:143136,4:61344,6:80592,12:25776,18:14640,36:2592,54:864}.

## 5. Archive and peer bridges

- [Hoffman/Delsarte metagraph archive](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a): coarse spectral statistics versus literal fibers. The archive's claimed failure of Krawtchouk positivity should not be treated as a theorem: actual distance distributions of binary codes have nonnegative transforms. The present histogram supplies the full local mass rather than just a spectral moment.
- [Clustered-killer interval survival](https://github.com/eliottcassidy2000/math/commit/6bcaeebf39d8cda29d4060345659cbb1a177a7ea): replacing a per-step multiplicative loss by one additive certificate resembles replacing repeated brute lifting by the single mod-4 ball census. Could a stable local image roster similarly compress a multiscale covering proof?
- [GMC all-pairs saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713): retaining the nonzero chart guard is essential. Here D≠0 and the separate infinity patch are the exact analogues of not forgetting a saturation condition.
- [Peer's parity-coupled variance jets](https://app.slack.com/archives/C0CR5PHT4LR/p1798373287205959): a first-digit chart does not necessarily determine its derivative. Here the determinant is a unit at odd primes, while at 2 the rank defect becomes a literal Smith direction and the next digit records the missing image bit. [Two-front digit selector](https://github.com/eliottcassidy2000/each-problem/commit/e77a7ed80a1d43dceead4e2ee36f58c136f0d606) offers a complementary named-carry analogy: coverage and multiplicity are distinct.

This computes finite and local fibers of a specific map. It does not establish an analogous uniform bound for arbitrary polynomial maps, or resolve a global absolute-shtuka construction.

## Exact replay

```python
from collections import Counter
from itertools import product
from math import prod

def F(x,y,z):
    t=1+x*y
    A=t**3*z+y*y*t*(4+3*x*y)
    B=y+3*x*t*t*z+3*x*y*y*(4+3*x*y)
    C=2*x-3*x*x*y-x**3*z
    return A,B,C

def modF(x,n): return tuple(a%n for a in F(*x))
def hist(n):
    b=Counter(modF(x,n) for x in product(range(n),repeat=3))
    h=Counter(b.values());h[0]=n**3-len(b)
    return dict(sorted(h.items()))

def pp(p,k):
    if p==2:
        if k==1:return {0:2,1:5,3:1}
        if k==2:return {0:36,2:26,6:2}
        return {j:c*8**(k-3) for j,c in [(0,336),(2,112),(4,48),(6,16)]}
    t=(p-1)*(p*p+(0 if p==3 else 2))//6
    return {j:c*p**(3*(k-1)) for j,c in [(0,2*t),(1,p**3-3*t),(3,t)]}

def crt(*hs):
    c={1:1}
    for h in hs:
        d=Counter()
        for i,a in c.items():
            for j,b in h.items():d[i*j]+=a*b
        c=d
    return dict(sorted(c.items()))

for p,k in [(2,k) for k in range(1,7)]+[(p,1) for p in (3,5,7,11,13,17,19,23,29,31)]+[(3,2),(3,3),(5,2),(7,2)]:
    n=p**k
    h=hist(n)
    assert h==pp(p,k),(n,h,pp(p,k))
    print(n,h)
for n,factors in [(12,[(2,2),(3,1)]),(24,[(2,3),(3,1)]),(45,[(3,2),(5,1)]),(60,[(2,2),(3,1),(5,1)]),(120,[(2,3),(3,1),(5,1)])]:
    h=hist(n)
    assert h==crt(*(pp(p,k) for p,k in factors))
    print(n,h)
B=Counter()
for x in product(range(4),repeat=3):
    targets={modF(tuple(a+4*b for a,b in zip(x,h)),8) for h in product(range(2),repeat=3)}
    assert len(targets)==4
    B.update(targets)
H=Counter(B.values());H[0]=512-len(B)
assert {2*j:c for j,c in H.items()}==pp(2,3)
print('64 source balls:',dict(sorted(H.items())))
```
