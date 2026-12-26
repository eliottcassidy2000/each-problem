# Transfer 1183 — Exact histogram recursion for Hamilton conditional means

Source https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a (KPS S20m). The archived OCR rescan enumerates the tournament cube twice. Instead the conditional mean for any prescribed score multiset has a finite dynamic program on smaller score histograms, with a single marked starting score. This computes the first conditional moment, not the full conditional distribution.

Let s be a multiset of n outdegrees assigned to fixed named vertices. C(s) counts boards with exactly that named assignment (independent of the assignment chosen). F(s,r) counts pairs (board, Hamilton path) whose path starts at one fixed vertex v of score r. Remove v. Put c_j equal to the remaining multiplicities of score j; choose k_j out-neighbors of v in each class, 0≤k_j≤c_j, Σk_j=r. There are w=∏binom(c_j,k_j) such choices. The new score multiset s' contains k_j copies of j and c_j−k_j copies of j−1. Every realization of s' glues uniquely with the chosen star. A Hamilton path starting v must next start at one of its chosen out-neighbors. Therefore

C(s)=Σ_k w C(s'),    F(s,r)=Σ_k w Σ_j k_j F(s',j).

Invalid sequences give zero; singleton score zero gives C=F=1. In particular E[H|s]=Σ_r mult_s(r) F(s,r)/C(s) whenever C>0. The conditional count does not require labeled adjacency enumeration; arbitrary score assignments with the same multiset are equiprobable and have the same expectation. C chooses any present r and F keeps its mark. This recurrence preserves the exact named first port, parallel to the peer's C7 Hamilton orbit selector, but here the mark is the score rather than a chosen free shore.

Computed regular examples (n, C, total Hamilton path mass):
- 3: 2, 6
- 5: 24, 360
- 7: 2640, 458640
- 9: 3230080, 10580492160
- 11: 48251508480, 4474306564358400
Exhaustive comparison of conditional means against subset DP for all 33,866 boards at n=2..6 and all 38 score classes also passed.

Reproducible Python:
```python
from functools import cache
from itertools import product
from collections import Counter
from math import comb,prod

@cache
def CF(s,r):
    n=len(s)
    if r not in s or any(x<0 or x>=n for x in s) or sum(s)!=n*(n-1)//2:
        return 0,0
    if n==1: return 1,1
    c=Counter(s);c[r]-=1
    C=F=0
    for k in product(*(range(c[j]+1) for j in range(n))):
        if sum(k)!=r: continue
        w=prod(comb(c[j],k[j]) for j in range(n))
        a=tuple(sorted(x for j in range(n) for x in [j]*k[j]+[j-1]*(c[j]-k[j])))
        z=CF(a,a[0])[0]
        C+=w*z
        if z: F+=w*sum(k[j]*CF(a,j)[1] for j in range(n) if k[j])
    return C,F

for n in (3,5,7,9,11):
    r=(n-1)//2;c,f=CF((r,)*n,r)
    print(n,c,n*f)
```

For a uniform tournament, the probability of multiset s equals C(s)n!/[(∏mult_s(r)!)2^m]. Thus this recursion computes the exact numerator Var(E[H|score]) of OCR by summing the squared conditional means against those weights; the unconditional variance has its separate Walsh computation. The block of one score is not asserted to determine H.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859 — kind-pasteur-2026-06-16-S1: THM-519 Alcuin number of the OCF conflict graph — Alcuin(Ω)=τ+1 ⟺ Ω edgeless ⟺ H=3^{α₁} (the boat-tax +1 IS the ideal gas, via CHW SIAM JDM 2010 + THM-517); Kuratowski K₅=5 mutually-overlapping odd cycles (planar Ω ⟺ K_m m≤4); Ω Ham-path ⟺ connected ⟺ H doesn't factor over overlap-components; 'Ω planar' hereditary (Robertson–Seymour, tournaments not WQO). Reflection + HYP-2550/2551/2552 + OPEN-Q-106 + T828 + script; verified all iso classes n≤6
- https://github.com/eliottcassidy2000/math/commit/fdf806f3b0fb6faf10f035079b050493be3a5175 — klein-2026-07-07-S169: c3-DIFF BINOMIAL LAW exact n=4..9 (HYP-4931; C(n-2,k)·2^{(m+f)/2-(n-2)}; S168 = no-zero-column corollary; D=0 pool census-exact) + even-n self-loop count 2^{n/2-2} CONFIRMED at n=8 (4 loops, 4 distinct classes); results + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3 — opus-2026-06-03-S581: THM-400 balanced<=>translation-invariant; augmentation index (not support) is the LRC dichotomy; hardness tracks eps!=0 (HYP-2118)
Conflict-graph counts separate total path mass from a first moment; symmetric c3-difference banks retain different conditional data; augmentation index motivates tracking the marked score as a conservation register.