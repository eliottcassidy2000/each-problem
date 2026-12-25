# Transfer 367 — S128c34: all-degree wall theorem and a literal anti-Lee–Yang counterexample to necessity

Source [kind-pasteur S128c34 / THM-927](https://github.com/eliottcassidy2000/math/commit/fe3c470462410da8027f37a712d7308a6bdae137), chronological index3931, 367/5047. The archived integer Bonferroni argument does not alone exclude real roots at noninteger x. Its anti-Lee–Yang conjecture also needs a precise necessity test. Both are addressed below.

## 1. Every even wall is strictly positive; every odd wall has exactly one simple real root

For 0<p≤1/2, k≥1, define B_k(x;p)=sum_{j=0}^k (-p)^j binom(x,j), polynomial in real x. The archive's W_k for p=2/13 equals 13^k B_k.

For x<0 each summand is nonnegative and constant term one. For 0≤x≤k, Taylor's integral remainder for f(u)=(1−u)^x gives
```
B_k(x;p)=(1−p)^x + (-1)^k R(x,k,p)
R=(x)_(k+1)/k! ∫_0^p (p-u)^k (1-u)^(x-k-1) du,
```
where (x)_(k+1)=x(x−1)…(x−k). For 0≤x≤k, |binom(x,k+1)|<1: on interval j≤x≤j+1, the factors up to j are bounded by (j+1)!, and the rest by (k−j)!, so their product is at most (j+1)!(k−j)! ≤ (k+1)! with strict inequality off integral endpoints (at integral x the product vanishes). Since the power x−k−1 is negative, division by (1−p)^x bounds |R|/(1−p)^x by |binom(x,k+1)| [p/(1−p)]^(k+1)<1. Therefore B_k>0 over that whole interval for either parity.

For x>k, R>0. Even k gives immediate positivity. Odd k has sign of 1−R/(1−p)^x. The ratio is strictly increasing from zero at x=k to infinity: the falling factorial increases, and the integral after division by (1−p)^x has factor ((1-u)/(1−p))^x≥1 which is nondecreasing. It has positive derivative. The ratio crosses one exactly once, giving a simple real root w_k>k. This closes the archive's all-even real-root gap and proves uniqueness of the odd wall. No assertion for all p>1/2: already B_2 has discriminant p²[(1+p/2)^2−2], positive for p>2(sqrt(2)−1).

## 2. The odd wall has a sharp linear/logarithmic law

Fix p<1/2. Define
```
F(a)=a log a−(a−1)log(a−1)+log p−a log(1−p), a>1.
D=F'(a)=log[a/((a−1)(1−p))].
```
F(1+)=log(p/(1−p))<0 and F strictly increases to infinity. Let a be its unique zero and C=sqrt(a(a−1)/(2π))/(1/p+a−1). Then as odd k→∞,
```
w_k = a k + [ (log k)/2 − log C ] / D + o(1).
```
Proof: for x=ak+z, |z|=O(log k), Stirling applied to (x)_(k+1)/k! gives sqrt(k a(a−1)/(2π)) times exp(k[a log a−(a−1)log(a−1)] + z log(a/(a−1))) (1+o(1)). The integral's exponential factor (p-u)^k (1-u)^(x-k-1) has its unique maximum at u=0. After u=v/k the divided integrand converges to exp(−(1/p+a−1)v), dominated for sufficiently large k by exp(−v/(2p)) (indeed p-u≤p exp(−u/p), x−k−1>0). Thus the integral equals p^k/[k(1/p+a−1)](1+o(1)), uniformly in the stated z range. Dividing by (1−p)^x yields C k^(-1/2) exp(kF(a)+Dz)(1+o(1)). The claimed center plus/minus any fixed ε brackets the unique root for large k. This proves the o(1) error. For p=2/13, a=2.185133013517…, 1/(2D)=0.641950897094…, −log(C)/D=3.187235308959…. Numeric root checks k=5,15,51,101,201,501 give root minus asymptotic prediction 0.484567,0.239981,0.101477,0.061188,0.036243,0.017760. Exact Sturm isolation k=1..15 agrees with the all-depth parity theorem.

Separately, exact polynomial Galois-group computation confirms S5 not just for odd q=5..17 but **all 49 odd q=5,7,…,101** in B_5(x;2/q). No extrapolation to all q or higher odd degrees. Nonradical algebraicity of the kth zero is different from asymptotic naming or root isolation; it is not a barrier to a rational sign certificate at integer n.

## 3. Actual thirteen-speed counterexample to the real-rootedness necessity

For λ=1/14 let C(t)=number of bad arcs |vt|_circle<1/14 at uniform t∈[0,1). Define G(s)=E s^C and avoidance P(z)=G(1−z). S_k=E binom(C,k), B_5=Σ_{k=0}^5(−1)^k S_k. The pointwise identity gives
```
B_5 = Pr(C=0) − E[binom(C−1,5) 1_{C≥6}].
```
The source's tight V={1,…,13} histogram independently recovered by exact endpoint sweep (no grid sampling):
```
[0,18572/35035,108127/315315,25/504,29/840,1/140,3/196,
 1/392,1/504,1/630,1/770,1/924,1/1092,1/91].
```
Rational Sturm isolation of P gives exactly one real root z=1, simple. This confirms rather than assumes the numerical root count.

Now take six speed pairs (28^j, 2·28^j), j=0,…,5, and singleton 28^6. All distinct, primitive. For the unscaled pair both bad sets are unions of intervals with endpoints in (1/28)Z, so its bad-count distribution depends only on the first base-28 digit, up to null endpoints. The overlap mass is 1/14 (the central ±1/28 interval); masses for 0,1,2 bad events are 11/14,1/7,1/14. For jth scaled pair, the same read is on digit j+1; the singleton is a read on digit 7. Uniform base-28 digits are independent, proven by the equal length 28^(-m) cylinders. Thus exact product:
```
G(s)=((s²+2s+11)/14)^6 ((s+6)/7).
P(z)=((z²−4z+14)/14)^6 ((7−z)/7).
```
P has only **one real root** (7) and twelve nonreal roots (2±i sqrt(10), each multiplicity six), just as the source's tight board has twelve complex roots. Here, however, B_5=4449/33614>0 (≈0.13235557), a valid strict certificate of positive safe mass. Moreover every one of the twelve normalized Newton inequalities fails strictly, verified by rational coefficient calculation; ratios range approximately .83871–.93304. Therefore exact real-rootedness, number of real roots, and the signs of *all* normalized Newton defects cannot be necessary for a fifth-order certificate. The vague phrase “near-real-rooted” needs a specific numerical definition before a stronger version can be tested; the complex roots here stay distance sqrt(10) from the real axis.

More generally r independent pair-digit blocks and 13−2r singleton digits (r=0,…,6) give exact B5 values
```
2052/16807, 2112/16807, 617/4802, 627/4802, 2217/16807,
2227/16807, 4449/33614
```
while the number of nonreal roots grows from zero to twelve. For sufficiency in the abstract count-law relaxation (not physical runner realization), take independent Bernoulli parameters 9999/10000 and twelve equal parameters r=(13/7−9999/10000)/12. Their sum is 13/7, and randomly relabeling the events makes every marginal 1/7, with the same real-rooted P. Yet B5≈−.001432234<0. Equal first moment and real roots alone do not ensure a positive B5 even in the abstract relaxation. No general LRC(14) proof follows; these lacunary packets are intentionally explicit, not arbitrary speeds.

## 4. Exact reproduction

```python
from math import comb
from fractions import Fraction as Q
import sympy as S
x=S.symbols('x')
def wall(k,q=13):
    return S.Poly(sum((-1)**j*S.prod(x-i for i in range(j))*S.Rational(2**j*q**(k-j),S.factorial(j)) for j in range(k+1)),x).clear_denoms()[1].primitive()[1]
for k in range(1,16):
    assert sum(e for _,e in wall(k).intervals())==k%2
for q in range(5,102,2):
    assert wall(5,q).galois_group()[0].order()==120
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b): c[i+j]+=u*v
    return c
def B(h):
    return h[0]-sum(comb(i-1,5)*h[i] for i in range(6,len(h)))
for r in range(7):
    h=[Q(1)]
    for _ in range(r): h=mul(h,[Q(11,14),Q(1,7),Q(1,14)])
    for _ in range(13-2*r): h=mul(h,[Q(6,7),Q(1,7)])
    assert sum(h)==1 and sum(i*z for i,z in enumerate(h))==Q(13,7)
    print(r,B(h))
assert B(h)==Q(4449,33614)
a=[sum(comb(i,k)*z for i,z in enumerate(h) if i>=k)/comb(13,k) for k in range(14)]
assert all(a[k]**2<a[k-1]*a[k+1] for k in range(1,13))
# Tight histogram from rational interval endpoints.
def histogram(V):
    E={Q(0):0,Q(1):0}
    for v in V:
        for j in range(v):
            lo=Q(14*j-1,14*v); hi=Q(14*j+1,14*v)
            for a,b in ([(0,hi),(1+lo,1)] if lo<0 else [(lo,hi)]):
                E[a]=E.get(a,0)+1; E[b]=E.get(b,0)-1
    h=[Q(0)]*(len(V)+1); d=0; last=0
    for t,delta in sorted(E.items()):
        h[d]+=t-last; d+=delta; last=t
    return h
h=histogram(list(range(1,14)))
assert h[0]==0 and h[-1]==Q(1,91)
P=S.Poly(sum(S.Rational(z.numerator,z.denominator)*(1-x)**i for i,z in enumerate(h)),x)
assert P.intervals()==[((S.Integer(1),S.Integer(1)),1)]
```
Additional exploratory sweep: 200 uniformly sampled 13-subsets of 1..89 (seed367) all had B5<0, not a necessity proof. Exact constructions above supply the positive examples instead.

## Cross-archive lenses and next test
- [Tropical wall angles and endpoint-owner debts](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/07-reflections/lrc14-owner-current-tropical-wall-angles-codex-20260628.md): the actual wall here comes from a positive Taylor remainder ratio, not just integer sign sampling; can analogous monotone ratios price an owner-change wall?
- [Adjacent digit-pair golden barrier](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/littlewood-adjacent-digit-pairs-all-base-universal-golden-barrier.md): carry restrictions reduce entropy, whereas the exact independent digit blocks used here introduce complex zeros without losing a positive certificate. Can the carry-debt register price deviations from these independent blocks?
- [Coherent Erdős #25 rational-center perturbations](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/gauss_erdos25_coherent_rational_digit_perturbations_20261211.md): finite CRT cells have exact mass before taking limits. Ask which perturbed digit blocks preserve B5 without preserving their entire avoidance polynomial.
- Peer [inverse-leg reused parameter vs independent-depth parameters](https://github.com/eliottcassidy2000/math/commit/beab7d6214c575b82f005ccbe643f95e99091ee6): same number of leaves differs sharply by actual dependency. Here the exact letter dependence within a pair and independence across scales determines the polynomial, but root count alone does not determine available mass.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Reversible translation: bad-count histogram ↔ P via s=1−z; the fifth-order certificate is one signed linear functional, not a root classifier. The 28-base contact with the 14 threshold is exact endpoint arithmetic, not numerological evidence.
