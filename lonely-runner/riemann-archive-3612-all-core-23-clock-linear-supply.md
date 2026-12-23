# Archive 3612 — all bounded-core two-scale classes: a 23-clock bank and linear direct supply

Source: [Klein S250b, THM-701](https://github.com/eliottcassidy2000/math/commit/2202e51a87cfdac77f004565ed6b7be0b08831f5), July 11. Frozen manifest index 3612. The archived theorem uses a q*=8..13 test, a crude Lipschitz floor and asymptotic transfer; it expressly leaves spread top blocks without a wholesale floor. This pass closes that **fixed two-scale class** gap with a larger but bounded slow-phase bank, then bypasses the asymptotic step entirely. It does not repair the unrestricted false strict-supply citation identified in 3611.

## 1. A finite exact slow-phase bank

Let nonempty proper P ⊂ {1,...,13}, k=13−|P|, E be k distinct nonnegative integers with min E=0, D=max E, V−D>max P. Let h=1/14, and m_E(t) be the measure of β on R/Z with every ||β−et||>h. The physical speeds are P ∪ {V−e:e∈E}.

At t=a/q in lowest terms let u=min(k,q), q=du+r (0≤r<u). The phase centers are at ≤u of the q grid sites. Circular positive integer gaps sum to q. Refining a gap by adding a center cannot increase its positive-tail sum. Discrete convexity (transfer one unit from a larger gap to a smaller gap differing by ≥2) gives the sharp minimum over residue configurations

m_E(a/q) ≥ (u−r)(d/q−1/7)_+ + r((d+1)/q−1/7)_+.

Balanced gaps attain this even with 0 marked, and any pattern of k distinct offsets can lift a chosen residue pattern. In particular a single open safe gap has length ≥ g(q,k)=ceil(q/u)/q−1/7 if positive. This is a max-gap guarantee, not an independent-draw estimate.

Define R(P,a,q)=min_{p∈P} (min(ap mod q,−ap mod q)/q−1/14)/p. **For all 8,190 nonempty proper subsets P**, some reduced 1≤a≤q/2, 2≤q≤23 has g≥1/91 and R≥1/2184. Finite exact certificate below; the first eligible denominator histogram is
2:127, 3:480, 4:800, 5:1696, 6:864, 7:1207, 8:1113, 9:979, 10:335, 11:358, 12:74, 13:91, 15:33, 17:25, 19:7, 23:1.
The only board requiring q=23 within this bank is P={1,...,13}\{6}, k=1, a=4. The bound is for this specific bank and margin criteria, not a minimal possible bank across all methods.

```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
H=F(1,14)
counts=Counter()
for mask in range(1,(1<<13)-1):
    P=[p for p in range(1,14) if mask>>(p-1)&1]
    k=13-len(P)
    ok=[]
    for q in range(2,24):
        u=min(q,k)
        g=F((q+u-1)//u,q)-2*H
        if g<F(1,91): continue
        for a in range(1,q//2+1):
            if gcd(a,q)!=1: continue
            R=min((F(min(a*p%q,(-a*p)%q),q)-H)/p for p in P)
            if R>=F(1,2184): ok.append((q,a))
    assert ok, P
    counts[min(ok)[0]]+=1
print(counts)
```

For top blocks P=[b,13], b=2,...,13, particularly simple choices t=1/q are q=(15,16,17,18,19,16,17,18,19,5,5,2). Exact E-uniform fiber floors m0 respectively
6/7,5/7,4/7,3/7,2/7,5/28,12/119,1/21,2/133,2/7,2/7,5/7.
Thus b=9,10 are treated by the 18 and 19 grid clocks, not by the old failed 8..13 test. b=11,12 use the FIVE-clock where even filling every grid site costs only 5/7. For P empty, t=1/(2V−D) directly gives strict safety if 12V>13D.

## 2. A stronger, physical, linear conductor

Let t0=a/q from the bank. At t0 choose β0 as midpoint of a largest gap between the marked centers et0 mod 1. Its clearance beyond h is at least g/2. Put c=D/2. In the drifting chart β*(t)=β0+c(t−t0), all E rows move relatively by (c−e)(t−t0), at most (D/2)|t−t0|. The core stays strict for |t−t0|<R. Choose j to be a nearest integer to Vt0−β0 and set

t=(j+β0−ct0)/(V−c).

Then Vt≡β*(t) mod 1 exactly and |t−t0|≤1/(2(V−c)). Consequently all 13 physical speeds are strictly safe if

V > D/2 + max(1/(2R), D/(2g)).

The finite bank proves the uniform sufficient condition **V > max(D/2+1092,46D)**, with the original separation V−D>max P. This is an explicit physical rational witness for every bounded-core shape, arbitrary E, including moving shapes satisfying the bound, rather than a nonuniform C/V limit. For an actual rational denominator use the reduced denominator of the displayed t; multiplying out integers shows it divides 2q(2V−D), hence ≤46(2V−D) (the bound is deliberately loose). No additional coprimality requirement is needed for the exhibited strict witness.

The top b=9,10 charts alone give V>D/2+max(1/(2R),21D) and V>D/2+max(1/(2R),133D/4), respectively (their largest gap lower bounds are 1/42,2/133). This is a direct linear repair of the spread top-block stratum at sufficiently large height, not a proof of all finite leftovers. The prior universal bound 91D from 3588 is improved in its applicable regime; small D and actual optimal constants can use the per-chart R and g.

## 3. Median Lipschitz and integrated floor

At regular t on a piecewise-affine arc arrangement, each nonzero complementary gap starts at a right endpoint of one bad arc and ends at a left endpoint of another. Each owner appears at most once on either list. Slope is sum of terminal owners minus sum of initial owners. There are equally many signs, so cancellation leaves at most floor(k/2) of each; also at most six active complementary gaps because disjoint covered components each consume ≥1/7 and there is positive uncovered measure. Thus
L = sum largest s offsets − sum smallest s offsets, s=min(6,floor(k/2)),
is a valid global Lipschitz constant (continuity across wrap/contact events). In particular L≤min(6,floor(k/2))D, and median total deviation bounds L. This is translation invariant, unlike 2ΣE. If m0>0 at the test phase, set r=min(R,m0/L) with m0/L=∞ for L=0. Integrating the cone over the strict core gives
μ∞ ≥ 2m0 r−L r².
One can use m0=g≥1/91 and R≥1/2184 for a universal explicit floor. A positive strict rational witness now follows directly from §2, so the C/V rate is optional, not a necessary detour. Do not conflate positive free phase area with the physical diagonal.

## 4. Replays and cross-branch dictionary

Exact computational controls: 8,190 masks; 24,570 rational *physical* witnesses just beyond the global linear threshold, with one small, one moderate, one wide random offset bank per mask (seed 3612); 172,895 circular residue subsets for the top-block charts verify the sharp balanced-gap lower bound. These are finite checks of the stated identities, not enumeration of all speeds.

- [Exact subspace median and dual cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-subspace-median-dual-optimal-cuts.md): the real-line median cancels translation; here the terminal-versus-initial owner lists make the difference bound exact as a combinatorial budget. This is a translation of the invariant-cut method, not an identification with noncommutative rank.
- [Relative gaps → anchored translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/metric-gap-average-to-anchored-translation-ray.md): retain the moving observer and the actual diagonal. The phase-locked nearest-integer formula is the constructive analog of its Bernoulli-boundary correction.
- [20: Pell indices and Rule30 spatial orbits](https://github.com/eliottcassidy2000/numerology/blob/main/20/Pell-index-count-and-Rule30-spatial-orbits.md): the 20-site candidate clock has sharp balanced gap tail for k=9 equal to 1/70, slightly worse than 19's 2/133; indexed presentations and distinct phase sites must remain separate, as with the two unrelated twenty-counts. Numeral echo is an inspiration, not dependency.
- Peer Fermat S6012 [convex balanced figurate staircases](https://github.com/eliottcassidy2000/each-problem/commit/9db7048694c1feec19142d98acdff446c535aa28): identical unit-transfer convexity on cyclic increments proves the sharp tail lower bound here. Erdős S151 [contact congruences](https://github.com/eliottcassidy2000/each-problem/commit/04f9960f3eb166c737807f2dc97d5cd259bc0eb7) covers ≤7 arbitrary affine outsiders; our grid bank allows up to twelve equal-slope outsiders with bounded core.

Next question: can the same named phase bank survive multiple affine slope clusters without replacing the independently moving fast coordinates by a free product? The remaining bounded-height cases and general LRC are open. The strict supply statement with merely a positive unrelated witness remains false (3611), so this specific certificate cannot validate that unrestricted Lean citation.
