# Transfer 402 — a both-clean positive packet and an infinite Sidon/ratio-clean failure

Source: [opus S328 THM-897](https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86). The level-five Bonferroni coefficient is positive at 13 independent combs, but three exact physical packets fail. The source asks for a packet with no repeated sums/differences, no small reduced ratios, and no multiple of 13. We supply one, and prove that those admissibility conditions cannot by themselves make the level-five estimate positive.

## 1. Exact finite positive packet

For S a set of 13 distinct positive integer speeds, put C(t)=# {a∈S: ||at||<1/13}. The fifth Bonferroni bound is

    B5(S) = E f(C), f(c)=Σ_(j=0)^5 (-1)^j binom(c,j).
    f(0)=1, f(c)=−binom(c−1,5) for c≥1 (zero for 1≤c≤5).

Hence it is the exact good mass minus a penalty on multiplicities six and above. This is classical inclusion-exclusion, not an independent-binomial approximation.

The finite mixed-parity set

    S = [2380,3251,3659,3673,3701,3877,4013,
         4261,4337,4673,4933,5479,5903]

has 78 distinct positive differences (hence Sidon including doubles), no multiple of 13, all pairs coprime, minimum reduced ratio-product 7,737,380, and exact

    B5 = 7535108557217451942391040262538694083719563633
         /107247357189662042060949751863204860860120103198
       > 7/100.
    μ(C=0) = 30429071651367550151038794215920259303969331876
             /268118392974155105152374379658012152150300257995.

Thus the two-axis regime is nonempty at moderately sized actual integer speeds, not merely an asymptotic construction. Twenty exploratory 13-prime Sidon sets below 1000 all had negative B5; that is not a census. The displayed packet is independently verified by a single exact endpoint sweep, not by computing 1287 separate quotients.

## 2. Both-clean axes still do not suffice at arbitrarily large heights

Take the explicit Golomb ruler

    Y=[0,2,5,25,37,43,59,70,85,89,98,99,106],

whose 78 positive differences are distinct and whose sum is 718. Let L be the product of all primes ≤106, and let A≡1 mod L grow. Put S_A={A+L y:y∈Y}. For distinct y,z, any common prime factor of their speeds divides L(y−z) and therefore divides L, contradicting A≡1 mod L. All speeds are pairwise coprime, primitive, 1 mod13, Sidon, with minimum reduced ratio product ≥A². Nevertheless **B5(S_A)<−1/20 whenever A≥50,000,000 L**.

The hidden obstruction is common-phase geometry, not exact pair-ratio resonance or repeated differences. These are all-odd speeds, so t=1/2 trivially certifies M=1/2; B5 can fail spectacularly even on a trivially lonely family. A mixed-parity version takes L as the product of the odd primes ≤106 and A odd with A≡1 mod L; then every common divisor is a power of 2 bounded by 106, minimum reduced ratio-product tends to infinity, and the same negative bound holds. No claim that the latter are difficult LRC examples.

### Exact two-dimensional limit and effective bound

Let U,V independent uniform [0,1), and set t=(floor(AV)+U)/A. Then t is uniform [0,1); At has fractional part U, and |t−V|≤1/A. Compare 13 observed phases (A+Ly)t, modulo1, with U+Ly V. For each y, the two phases have circular distance ≤Ly/A. Changing its comb membership requires the latter phase to be within Ly/A of one of the two comb boundaries. The latter phase is uniform because of U, so the probability is at most 4Ly/A. By a union bound and the range −792≤f≤1,

    |B5(S_A)−B5^torus(Y)| ≤ 793·4L Σ_y y / A
                             = 2,277,496 L/A.

Here B5^torus(Y) is computed with phases U+yW on a two-torus, where W=LV mod1 is uniform independent of U. There is no need to assume equidistribution of individual large speeds. The two-dimensional exact phase law has

    μ_torus(C=0) = 0.11259957647...,
    B5^torus(Y) = −154583874616673541761853411998225273
                    /1476319155879663942512641272350464320
                 < −1/10.

The stated bound A≥50,000,000 L follows because 2,277,496/50,000,000 < 1/20. The affine phase construction preserves higher signed relations whose coefficient sums and weighted Y sums vanish; Sidon deletes only the equal 2+2 relations. An actual admissibility theory needs a higher-order relation/phase test.

### Exact torus computation

At fixed W=t, each phase U+yt burns a circular interval centered −yt of radius 1/13. The cyclic order of its endpoints can switch only where (y−z)t≡0,±2/13 modulo1, or an individual endpoint crosses 0 (yt≡±1/13). Subdividing at all such cuts, the length of each count stratum in U is affine in t; evaluating it at the cell midpoint and multiplying by width integrates exactly. The code below includes redundant additional cuts, giving 13,884 cells for Y; all arithmetic is rational. It also verifies the finite positive packet.

```python
from fractions import Fraction as F
from collections import Counter
from math import comb,gcd
from itertools import combinations
def b5(H):return H[0]-sum(H[i]*comb(i-1,5) for i in range(6,len(H)))
def sidon(S):return len({b-a for a,b in combinations(S,2)})==comb(len(S),2)
def histogram(S):
    ev=Counter({F(0):0,F(1):0})
    for a in S:
        ev[F(0)]+=1;ev[F(1)]-=1
        for j in range(a):
            ev[F(13*j+1,13*a)]-=1
            ev[F(13*j+12,13*a)]+=1
    H=[F(0)]*(len(S)+1);k=0;old=F(0)
    for t,d in sorted(ev.items()):
        H[k]+=t-old;k+=d;old=t
    assert sum(H)==1 and k==0
    return H
S=[2380,3251,3659,3673,3701,3877,4013,4261,4337,4673,4933,5479,5903]
assert sidon(S) and all(a%13 for a in S)
assert all(gcd(a,b)==1 for a,b in combinations(S,2))
assert b5(histogram(S))>F(7,100)
Y=[0,2,5,25,37,43,59,70,85,89,98,99,106]
assert sidon(Y) and sum(Y)==718
ds={b-a for a,b in combinations(Y,2)}|set(Y)
cuts={F(0),F(1)}
for d in ds:
    if not d:continue
    for k in range(-1,d+2):
        for s in [-2,-1,0,1,2]:
            x=F(13*k+s,13*d)
            if 0<x<1:cuts.add(x)
cuts=sorted(cuts);assert len(cuts)-1==13884
H=[F(0)]*(len(Y)+1)
for a,b in zip(cuts,cuts[1:]):
    t=(a+b)/2;ev=Counter({F(0):0,F(1):0});cnt=0
    for y in Y:
        l=(-y*t-F(1,13))%1;r=(-y*t+F(1,13))%1
        ev[l]+=1;ev[r]-=1
        if l>r:cnt+=1
    old=F(0)
    for u,d in sorted(ev.items()):
        H[cnt]+=(u-old)*(b-a);old=u;cnt+=d
assert sum(H)==1
assert b5(H)==F(-154583874616673541761853411998225273,
                  1476319155879663942512641272350464320)
assert b5(H)<-F(1,10)
```

## 3. Source discrepancy audit and scope

The interval discrepancy T1 in the source is valid, but the ancillary bound κ_W≤2(x1+x2)/13+κ_E is not generally correct without further assumptions. On the circle B_13∩B_26 already has 13 components although 2(13+26)/13=6; even allowing one component for E=full circle gives 7. A safe general endpoint bound is κ_W≤x1+x2+κ_E, with a possible extra component if cutting at zero rather than counting circular pieces. The discrepancy uses actual components, not a presumed mean density of endpoints.

## 4. Active archive lenses and cross-thread bridge

* [Abstract structures: local update versus global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/archive-notes.md) points to [odd-characteristic Rule30 seam entropy](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_rule30_odd_characteristic_15_entropy_20261211.md). There first-return blocks preserve named seam state; here common phase survives after marginal resonance disappears. Not a claim about the binary center.
* [Numerology 11: Catalan/Carmichael monomial torus](https://github.com/eliottcassidy2000/math/blob/e961df85edba3014af9b47feb726b798126db194/05-knowledge/results/catalan_carmichael_torus11_runner_20261129/README.md) preserves placement of exponent vectors beyond total degrees. Here the two-dimensional phase embedding preserves the whole weighted Y vector even as A diverges; the degree-11 arithmetic kernel is a different map.
* [Golay midpoint cap secants](https://github.com/eliottcassidy2000/math/commit/3a472a4ef8db787803c7fb6d58ff18199ad336e2), also indexed in [numerology 11](https://github.com/eliottcassidy2000/numerology/blob/main/11/README.md), recover a Paley tournament by actual incidence rather than merely the size of the fiber. Likewise our count penalty needs actual joint overlap, not the raw number of pairwise independent-looking rays.
* [Translations: marked permutation bank](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) keeps the full contrast vector and the separate principal scalar; the norm of each term does not bound the weighted arithmetic sum. Here small pair errors and Sidon do not bound high moments without an additional phase register. No GRH inference.

Peer comparison: [finite radii versus the timestamp repair](https://github.com/eliottcassidy2000/each-problem/commit/19ebf6abbaba65802b2b61d18d92fc0050017a18) distinguishes preserving extra unmarked moments from keeping time. The common-phase coupling here makes the same hidden-coordinate mechanism quantitative at a different level. Next: classify 13-site Sidon rulers by the two-torus B5 statistic, and identify a higher-order signed relation exclusion that really suffices. No unconditional LRC(14), Erdős151, or Collatz proof.
