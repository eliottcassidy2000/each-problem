# Transfer 477 — an explicit local live-mass fence at critical duty

Source: [kind-pasteur S128c40, THM-949](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5) (frozen index 4041). Its punctured near-pole congruence law and dissociation floor address T3; its proposed T4/T5 strip/slab remained conditional. The [direct packing tail from Transfer 475](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd) already supplies those full absolute tails independently. Here we take a different step in the remaining seven-tail local covering horn: eliminate ALL competing first harmonics, rather than classify their near-pole affine relations. This removes even the need for the finite pair bank at sufficiently large height.

## 1. Critical-duty inequality, arbitrary distinct positive integral speeds

Let k≥2, 1≤a=w_0<w_1<...<w_{k-1}, and I an interval of length 0<W≤1. Set b_w(t)=1[||wt||<1/(2k)], D(t)=sum b_w(t), R(t)=D(t)−1, and L=meas{t in I:D(t)=0}. Then

    L ≥ [sin(π/k)/π] · W^k (k−1)! / [4(k−1)^(k−1)]
        − [k/π² + (k−1)/(2k)]/a.             (1)

In particular a covered interval requires

    a < 4k(1+2k/9) (k−1)^(k−1) / [(k−1)! W^k].    (2)

The bound is uniform in **all other speeds and the initial position of I**, not just comparable or affinely constrained speeds. The bound is very conservative; no optimality claim.

Proof. The mean of each b_w is 1/k. Its centered primitive on one phase period has range (k−1)/k² (slope 1−1/k on the bad interval, slope −1/k outside), hence

    |∫_I R| ≤ (k−1)/(ka).

Write e(x)=exp(2πix), c_m=sin(πm/k)/(πm) for m≠0. On modulating R by e(−at), the m=1 terms have frequencies B_i=w_i−a, including B_0=0. Every other nonconstant harmonic m w_i−a has |m w_i−a|≥(m−1)a if m≥2 and ≥(|m|+1)a if m≤−1. On ANY subinterval J,

    ∫_J R(t)e(−at)dt = c_1 ∫_J Σ_i e(B_i t)dt + E_J,
    |E_J| ≤ 2k/(π²a),

because |∫_J e(ft)dt|≤1/(π|f|), |c_m|≤1/(π|m|), and the two sums Σ_{m≥2}1/[m(m−1)] and Σ_{m≥1}1/[m(m+1)] each equal 1. Fejér polynomial approximation and the displayed absolutely summable integrated majorant justify passage to the discontinuous indicators. In particular no assumption on relations among different speeds is used.

Let J be the first half of I, let h=W/[2(k−1)], and choose

    δ_i = min(h,1/(2B_i)),       i=1,...,k−1.

The product filter

    P = ∏_{i=1}^{k−1}(T_{δ_i}−e(B_i δ_i)Id)

acting on functions of t (T_δ translates by +δ) has sum of absolute expansion coefficients ≤2^(k−1). Every translated J lies in I since Σδ_i≤W/2. It kills every e(B_i t) for i>0 EXACTLY, leaving the constant multiplied by A=∏(1−e(B_i δ_i)). Since 0<B_i δ_i≤1/2, |1−e(B_i δ_i)|≥4B_i δ_i. Distinct integer gaps give B_i≥i, and 4hi≤2W≤2. Thus

    |A| ≥ ∏ min(4hB_i,2) ≥ (4h)^(k−1)(k−1)!.

Apply P to the **modulated** R (not to the unmodulated comb); integrate over J. On one hand each translated subinterval integral of R(t)e(−at) is bounded by ∫_I |R|; on the other the filtered first harmonics have exact integral c_1 A W/2, with error ≤2^(k−1)·2k/(π²a). Divide by 2^(k−1):

    ∫_I |R| ≥ c_1 W^k (k−1)!/[2(k−1)^(k−1)] − 2k/(π²a).

Because R is integer-valued, its negative part is exactly 1 at depth zero, hence ∫|R|=2L+∫R. This gives (1). If L=0, use π>3, π<4, c_1≥2/(kπ)>1/(2k), and (k−1)/k<1 to obtain (2). All inequalities include arbitrary endpoint positions; the strict/open convention changes no measure. This gives physical positive live mass, not an inference from cancellation of centered moment supports.

A sharper instance-dependent version retains the exact product ∏ 2|sin(π min(B_i h,1/2))| instead of its factorial bound. Large gaps help this certificate rather than hurt: their shift cost can be tiny. The argument works for every k at critical duty 1/k; it does not give an unrestricted LRC bound when the total danger duty exceeds 1.

## 2. Seven-tail horn at threshold 1/14

The [exact six-small-core audit](https://github.com/eliottcassidy2000/each-problem/commit/41d63fa52bf3ac409049be5b4025396d0a0ebc32) establishes that for every six-element subset of [1,12] the longest core-live interval W is at least 1/44. If seven remaining combs cover that interval at threshold 1/14, apply (2) with k=7:

    a < 28(1+14/9)·6^6·44^7/6!
      = 7402136739250176/5.

Thus the smallest remaining speed is at most 1,480,427,347,850,035. This is an effective (though extremely large) **global first-tail bound** for this stratum, without classifying any of the 21 pairwise relations of Transfer 475 or imposing the compact ratio horn. That earlier pair bank still matters for making an enumeration practical. The first-tail bound is a mathematically finite cutoff, NOT an executed exhaustive search, and is not a bound for arbitrary 13-speed sets.

Next: use the exact gap product and the 475 affine bank jointly to compress the integer bound into a practical branch tree. After a chosen first tail, previous finite interval-width inequalities apply while a residual live component exists; premature exhaustion would have to be checked separately. No assertion of full six-small closure, unrestricted Lonely Runner, or Erdős #151.

## 3. Replay (exact rational checks, not a substitute for the proof)

10,496 interval discrepancies and 1,536 marked Fourier filter annihilations in exact cyclic group rings. The latter compare coefficients before evaluation at roots of unity. No floating-point fit or new Lean check.

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm, factorial
from collections import defaultdict

def badmass(v,k,L,U):
    return sum(max(F(0),min(U,F(2*j*k+1,2*k*v))-max(L,F(2*j*k-1,2*k*v)))
               for j in range(int(L*v)-1,int(U*v)+2))
N=0
for k in range(2,10):
 for v in range(1,17):
  for d in (7,13,21):
   for i in range(d):
    for j in (i+1,d):
     L,U=F(i,d),F(j,d)
     assert abs(badmass(v,k,L,U)-(U-L)/k)<=F(k-1,k*k*v)
     N+=1
assert N==10496
M=0
for k in range(2,6):
 for gaps in combinations(range(1,9),k-1):
  for W in (F(1,3),F(1,7),F(1,44)):
   h=W/(2*(k-1)); shifts=[min(h,F(1,2*b)) for b in gaps]
   assert sum(shifts)<=W/2
   den=lcm(*(s.denominator for s in shifts))
   for n,b in enumerate(gaps,1):
    assert 4*min(b*shifts[n-1],1-b*shifts[n-1])>=4*h*n
   for b in gaps:
    p={0:1}
    for B,s in zip(gaps,shifts):
     q=defaultdict(int); d=int(s*den)
     for j,c in p.items():
      q[(j+b*d)%den]+=c;q[(j+B*d)%den]-=c
     p={j:c for j,c in q.items() if c}
    assert not p
    M+=1
assert M==1536
assert F(4*7)*(1+F(14,9))*6**6*44**7/factorial(6)==F(7402136739250176,5)
```

## Three fresh archive bridges and peer comparison

- [Coupled denominator rays / multi-clock theorem](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3), from [AS-C10](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md): the phase dimension may forget finite components. Can literal shift characters isolate these components with a bounded total translation, as the marked first harmonics do here? No dependence on a logarithmic independence conjecture in (1).
- [Prouhet cyclotomic norm exact Witt lift depth](https://github.com/eliottcassidy2000/math/blob/5d5cff8c91ba093df042b496072da5b985a01462/research/prouhet-cyclotomic-norms-exact-witt-lift-depth.md), via [23's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/23/README.md): a residue obstruction may not survive a deeper lift. Our cyclic group-ring check retains an exact root factor before projection; can a similar factor bank separate higher harmonic coincidences while keeping a lower bound at the distinguished frequency?
- [Prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): its one-sided principal variant exploits sign of the interior quadratic gap. Here the cover assumption makes R nonnegative, so the boundary-controlled integral becomes an L1 budget. Can a comparable sign reduction avoid a second independent measure constraint in the arithmetic tensor geometry problem? Analogy only, no RH claim.
- Peer's [designated-block Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/6f1af6fc454e1674bb24ccdfe9deb75a4c923a50) (and the subsequent exact variance correction) distinguishes genuine independent STS contacts from overlapping physical events. Our high-harmonic cost is absolute and the first-harmonic bank is eliminated jointly, with no moment-factorization assumption. Can one price the finite overlapping tail corrections with a marked product filter rather than replace them by a Poisson limit?
