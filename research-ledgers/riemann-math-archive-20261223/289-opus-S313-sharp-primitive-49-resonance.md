# Transfer 289 — opus S313: the exact asymptotic cost of a short resonance bank

Source: [S313](https://github.com/eliottcassidy2000/math/commit/830d2c59e5333e271e96366e502699dc82a5be60). The source's 1/78 overlap floor and single-cluster result must be read with the corrected sawtooth law. Its proposed sharp 13-frequency localization is not proved by its 19 samples. [THM-864](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-864-beat-localization-lemma.md) is already refuted by MISTAKE-184 (nonprimitive multiplied relation); the current [proof map](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/00-navigation/LRC14-PROOF-MAP.md) explicitly retains the open LRC(14) status. This transfer gives a distinct primitive high-ratio obstruction and a sharp replacement asymptotic cutoff for ONE fixed prefix, not a radius-seven closure.

## Theorem: fixed prefix sharp limit

Let f(t)=1[||t||<1/13], E={t in [0,1]: ||jt||>=1/13 for j=1,...,5}, with mass 7/15. Put
D(x,y)=integral_E f(xt)f(yt) - |E| integral_0^1 f(xt)f(yt).
Y_Q(x,y)=min_{1<=p,q<=Q}|px-qy|.
As min(x,y) and Y_13 both tend to infinity over positive integers, the exact limsup of |D| is 659/760500, achieved by (N,15N+7) (or -7). The exact limiting negative extreme is -17/20280, achieved by (N,16N+15). In particular, no bound C/Y_13 can hold even on this one legitimate prefix. The historical budget 17/28392 is about .00059876; both signs of the 13-bank obstruction exceed it. The smallest square bank Q for which the asymptotic absolute error is strictly below that budget on this E is **17**. This gives existence of a joint min-speed/Y_17 threshold, not an explicit finite threshold, nor uniformity over all prefixes.

## Proof

For positive coprime p,q, h nonzero integer and px-qy=h, take x,y→infinity. The normalized Lebesgue distribution of (t,xt,yt) mod 1 converges on the torus to Haar measure on p theta_1-q theta_2=h t: the Fourier integral for a fixed character (l,k,j) equals 1 iff l+kx+jy=0 and otherwise 0. Only the multiples of (-h,p,-q) can persist, since a second independent bounded relation would bound x,y. Approximation from above and below by continuous functions passes to the indicators: all three individual coordinates have uniform marginal on this closed subgroup, so their interval-boundary sets have measure zero. In the nonresonant case (every fixed nonzero kx+jy diverges in magnitude) the full torus law gives zero D limit. Any sequence has a subsequence of one of these two types (diagonal subsequence on integer pairs), and a bounded relation can be chosen primitive since p,q fixed and minima unbounded. If h=0, the conditional overlap is independent of t, so D tends to zero. When Y_Q→infinity, any nonzero surviving primitive relation has max(p,q)>Q.

For h nonzero, the conditional overlap equals
4/169 + R_{p,q}(h t)/(pq),
where with B2(u)={u}²-{u}+1/6,
R_{p,q}(s)=[B2(s+(p-q)/13)+B2(s-(p-q)/13)-B2(s+(p+q)/13)-B2(s-(p+q)/13)]/2.
Indeed f has Fourier coefficients sin(2πr/13)/(πr), with constant 2/13; the fiber kills every pair of characters except (pr,-qr). The remaining series is absolutely convergent and the B2 cosine series sums it exactly. The h≠0 full period mean of R vanishes. Hence limit D=I(p,q,h)=integral_E R(h t)/(pq). Symmetric in p,q and even in h. The whole family of possibilities is realized by integer solutions x=qN+a,y=pN+b with pa-qb=h.

Bound |R|<=1/4: the folded and centered count F_p(s)=sum_{j=0}^{p-1} f((s+j)/p)-2p/13 takes two adjacent values with difference 1 (or is identically zero), mean zero. Its nonzero Fourier coefficients are sin(2πpr/13)/(πr). R is their shifted cross-correlation with F_q. Each variance is <=1/4, so Cauchy-Schwarz proves the bound. If 13|p or 13|q, R=0. Thus |I|<=7/(60pq).

E's ten intervals are
[1/13,12/65], [14/65,3/13], [7/26,4/13], [14/39,5/13], [27/65,6/13] and their reflections about 1/2. Their endpoint denominator lcm L=390. Use B3(u)={u}³-3{u}²/2+{u}/2, derivative 3B2. Integral of R(h t) over each interval is the signed difference of B3 at endpoints shifted by ±(p±q)/13, divided by 6h. Therefore h I depends only on h mod L; in every residue the maximum magnitude occurs at the first positive representative (h=L gives zero). This is an exact finite arithmetic reduction of ALL arbitrarily tall resonances, not a scan of large x,y.

Exact replay: the candidate 659/760500 gives pq<=134 for any competing absolute maximum; the budget gives pq<=194 for any violating term, including the negative extreme. With p>=q and p>=14, the 119730 rows below include all possible budget violations; there are 17 absolute violations, 13 negative. The largest p among them is 17 (e.g. I(17,1,15)=-2/2873). Thus Q=16 fails even on the negative side. For Q=17 the finite rows strictly satisfy the budget, and outside the product cap the bound 7/(60*195) is strictly below it. Subsequence compactness then yields the stated uniform eventual bound as both min speed and Y_17 grow. For h>390 the first-representative maximum is at most 659/760500, and the ratio of representatives is <=1/2, so no omitted h can violate the budget. No use of a guessed extrapolation over finite speed pairs.

```python
from fractions import Fraction as F
from math import gcd
E=[(F(1,13),F(12,65)),(F(14,65),F(3,13)),(F(7,26),F(4,13)),
   (F(14,39),F(5,13)),(F(27,65),F(6,13))]
E += [(1-b,1-a) for a,b in E[:]]
assert sum(b-a for a,b in E)==F(7,15)
L=390
EE=[(int(L*a),int(L*b)) for a,b in E]
B=[2*i**3-3*i*i*L+i*L*L for i in range(L)]
def I(p,q,h):
    u=(p-q)*30; v=(p+q)*30
    def g(x):
        return B[(x+u)%L]+B[(x-u)%L]-B[(x+v)%L]-B[(x-v)%L]
    return F(sum(g(h*b)-g(h*a) for a,b in EE),12*L**3*h*p*q)
BUD=F(17,28392)
cap=int(F(7,60)/BUD)
rows=[]; count=0
for p in range(14,cap+1):
    for q in range(1,min(p,cap//p)+1):
        if gcd(p,q)!=1 or p%13==0 or q%13==0:continue
        for h in range(1,L+1):
            v=I(p,q,h);count+=1
            if abs(v)>=BUD:rows.append((p,q,h,v))
assert count==119730
assert len(rows)==17 and sum(v<0 for p,q,h,v in rows)==13
assert max(abs(v) for p,q,h,v in rows)==F(659,760500)
assert min(v for p,q,h,v in rows)==-F(17,20280)
assert max(p for p,q,h,v in rows)==17
assert I(15,1,7)==F(659,760500)
assert I(16,1,15)==-F(17,20280)
assert I(17,1,15)==-F(2,2873)
```

An independent exact tooth clipping replay on (N,15N-7), N=50,100,500,1000, gives respectively 10597/3622125, 919/582270, 2519/2809875, 240791/292363500 as signed discrepancies. Finite oscillation is real and is not bounded here by an explicit N0. More generally every fixed Q has an infinite obstruction: choose p>Q with p≡1 mod13, q=1, h=1. Direct integration gives I=-1/(195p), since R depends only on p,q mod13. Thus Q depending on the sought absolute tolerance is essential, not a universal decaying error.

## Active cross-archive lenses (not proofs of unrelated conjectures)

- [Ducci conjugate height](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/research/gauss-cycle-129-ducci-sharp-height-unit-lattice-conjugates.md): retaining only the leading eigenline misses the exponential height cost; here a high primitive Fourier line retains finite signed error even after every low relation escapes. The precise analogue is a mode-tail price, not a Ducci/runner equivalence.
- [Lucas/Jacobsthal root tuning](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/lucas_jacobsthal_bridge.out): recurrence coincidence is isolated using the exact two-root expression; our primitive periodic B3 register likewise reduces an infinite set of shifts to finite phase representatives. Root equality and phase periodicity are different mechanisms.
- [Ramified chord fibers](https://github.com/eliottcassidy2000/math/commit/f0d941080c3d6d1acd509ea0d0e461b05af84100): sum/product residues fail to retain all lifted points at a prime square. Here the low-frequency distances omit the primitive phase label, which remains recoverable by enlarging the bank to a tolerance-dependent radius. No statement identifying modular circle sides with runner intervals.
- The peer's [odd-conditioned orbit run law](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) has an exceptional length where the asymptotic law does not apply. In our case the exceptions are primitive ratios with low product but numerator >13; the residue kernel identifies exactly which ones must be retained. Distinct probability models.
- [Abstract structures A07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): distinguish a period from the complete marked register. The object here is a torus fiber, the operation is weak-limit projection, the preserved data are the primitive relation, signed residue phase, and product attenuation. [Numerology first 42](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md): 15=13+2,16=13+3,17=13+4 are consecutive phase labels with distinct extremizers; 17 also is Fermat prime, unrelated to the present cutoff. [Translations triangle circulation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) preserves signed rather than unsigned error and a separate principal mode; here the independent torus mean is the principal reference. No GRH bound imported.

Next: replace the one-prefix 390 clock with each of the 792 physical prefix periods, first using the actual mass-scaled budget and signed negative error. Can the denominator growth be bounded via local endpoint arithmetic without a full lcm scan? The Hunter tree and near-dilate recursion still require joint packet control and effective finite thresholds. Neither unrestricted LRC nor any Collatz/prime conjecture is resolved.

Rotation receipt: 289/5047, manifest index 3853, stable ID opus:2026-07-15:S313; next index 3854.