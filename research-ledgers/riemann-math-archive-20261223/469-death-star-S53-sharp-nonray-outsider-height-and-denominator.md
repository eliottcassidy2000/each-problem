# Transfer 469 — exact nonray outsider height at a common base ray

Frozen index 4033, death-star S53. The selected [coordination checkpoint](https://github.com/eliottcassidy2000/math/commit/d4599e8a0ff00b9feb8535efad7b6632df53f11b) identifies the actual mathematical result: [THM-982 both directions of the two-circle theorem, Lean proof source](https://github.com/eliottcassidy2000/math/commit/28eadead8e885f09493534336f4190592d0da8f5). Its proof uses a finite smallest-runner compatibility bank; the generic near-multiple circle extension is named next. Transfer 468 proved robust ray closure for controlled outsider heights. Here is the sharp first break for one, two, or three outsiders in the 13-speed threshold, a general exact formula for a bank of genuine nonray outsiders, and minimal reduced grid witnesses. No new Lean run.

## 1. Minimal top height for h shared base failures and r genuine outsiders

Let m≥4, tolerance δ=1/m, 3≤h≤m−1, and 1≤r≤h. The base is an arbitrary subset of [1,m−1]. Suppose at least h base speeds fail, and there are at least r distinct failing outsiders >m whose witness fractions differ from the common base ray. This latter qualification is important: a new speed may fail on the same ray and is not counted in r here.

By Transfer 467 the base witnesses have common reduced center u/s (gcd(u,s)=1), with s≤floor((m−1)/h). The largest failing base B≥hs. Put e=t−u/s in a real lift, so |e|<1/(mB). For an outsider M with witness w define the nonzero signed determinant D=s w−M u. Then
```
|M e−D/s|<1/m,
m |D| < s + s M/B ≤ s+M/h.
```
Because s<m, every nonzero D must have the sign of e. In particular M>h(m−s).

For fixed s define A_s as the smallest integer strictly greater than h(m−s) coprime to s. Then the **exact minimum of the largest of the r genuine outsiders**, over possible base subsets, phases and reduced centers of denominator s, is
```
T_s = A_s+(r−1)s .
```
Proof of lower bound: A_s≤h(m−s)+s (one of s successive residues is 1 mod s), so T_s≤h(m−s)+r s≤h(2m−s) because r≤h and s<m. If all outsiders are at most T_s then the displayed cross constraint forces |D|<2, hence D=±1 with one common sign. All outsider speeds are therefore congruent to the same unit residue mod s (since u is a unit). Each exceeds h(m−s), so the smallest is ≥A_s and the largest is ≥A_s+(r−1)s. Larger proposed caps cannot improve the minimum.

Attainment: take base s,2s,...,hs and outsiders A_s,A_s+s,...,T_s. Choose u mod s with A_s u≡−1 mod s (u=0 if s=1), so the outsider determinant can be +1. Select e inside
```
(m−s)/(m s A_s) < e < min(1/(m h s), (m+s)/(m s T_s)).
```
This interval is nonempty: the left endpoint is smaller than the base bound because A_s>h(m−s); and it is smaller than the last outsider upper bound because (r−1)(m−s)<2A_s (r≤h). Every base and outsider satisfies its strict error bound there. The outsiders are >m because h≥3 and s≤(m−1)/h. Reflection supplies the opposite signed cell. The global exact minimum is min_{1≤s≤floor((m−1)/h)} T_s. Every step addresses actual speed/phase compatibility; no independence approximation or modulus preselection is needed.

This theorem is about r *genuine* nonray outsiders; arbitrary additional shared-ray outsiders can only shrink the available phase interval by increasing B. Also, in a family with exactly r outsiders and target depth h+r, one must separately eliminate possibilities with some shared-ray outsiders and fewer genuine ones before using the general formula directly.

## 2. Sharp first nonray depth-six height in thirteen-speed LRC14 with 1–3 outsiders

Use m=14, base arbitrary subset of [1,13], exactly r outsiders >14, r=1,2,3. Aim for depth≥6 with at least one outsider failing away from the common base ray. There must be h≥6−r base failures. Apply §1 with h=6−r if all r outsiders are genuine and fail. The tables of candidate (s,A_s,T_s) are:

- r=1,h=5: (1,66,66),(2,61,61); minimum **61**.
- r=2,h=4: (1,53,54),(2,49,51),(3,46,49); minimum **49**.
- r=3,h=3: (1,40,42),(2,37,41),(3,34,40),(4,31,39); minimum **39**.

We must eliminate other cases at or below those proposed caps. If one more than h base runners fails, then s≤floor(13/(h+1)); the single-genuine-outsider bound M>(h+1)(14−s) is strictly larger than the candidate cap in every case (r=1: >72, r=2: >60, r=3: >44). This also excludes an outsider that is safe and would have had to be replaced by an extra base failure. If a failing outsider shares the center, B≥s ceil(15/s). For r=2 the maximum denominator is s≤3, and M>B(14/s−1)≥55 for any genuine outsider, exceeding 49. For r=3 with s≤4 the bound gives M>40 at s=4, stronger at smaller s, exceeding 39. For r=1 no shared outsider can coexist with a genuine one. Therefore at the sharp height all r outsiders are genuine and exactly h base runners fail. This proves the sharp minima including the shared-ray alternatives, not just the pure branch.

Moreover, at each minimum the optimizing denominator is unique, the first speed is A_s and the r outsiders have to fill the entire r-term spacing-s progression. The common base interval then forces exactly the following bad base speeds and outsider speeds, with no alternative (for the given number of outsiders; unused base labels may be added arbitrarily if not bad). Reflection included:

|r|max speed|bad base|outsiders|one positive-e phase interval|shortest reduced p/q|
|---:|---:|---|---|---|---|
|1|61|2,4,6,8,10|61|(433/854,71/140)|36/71|
|2|49|3,6,9,12|46,49|(433/644,113/168)|39/58|
|3|39|4,8,12|31,35,39|(111/434,43/168)|11/43|

Justification of base identity: at the optimal high speed, B must be <s M/(14−s) by the determinant bound. For these optimum data the right hand side is strictly below (h+1)s, so B=hs and exactly the first h multiples fail. All three upper phase bounds are the base radius (no final outsider truncation). The interval widths are respectively 1/8540,1/3864,1/5208. The least reduced denominators are 71,58,43. The corresponding middles and previous Farey bounds can be found by the Stern–Brocot algorithm in Transfer 461 (replace left bound when mediant≤L, right when ≥R; unimodular neighbor determinants give the minimal-next-denominator property). Reflected intervals have the same denominator. These are literal first breaks of universal deep common-ray closure in the given bounded outsider-count stratum. For thirteen speeds, fill out the base with any remaining safe distinct labels in [1,13] to realize the example; these are *bad phases*, not failures of the LRC conjecture.

## 3. Exact endpoint replay and arithmetic certificate

```python
from fractions import Fraction as F
from math import gcd
def min_top(m,h,r):
    Z=[]
    for s in range(1,(m-1)//h+1):
        a=h*(m-s)+1
        while gcd(a,s)>1:a+=1
        Z.append((a+(r-1)*s,s,a))
    return min(Z)
assert [min_top(14,6-r,r) for r in (1,2,3)]==[(61,2,61),(49,3,46),(39,4,31)]
def bad(V,t):
    return [(v,round(v*t)) for v in V if 14*abs(v*t-round(v*t))<1]
def sweep(M,r):
    V=list(range(1,14))+list(range(15,M+1))
    X=sorted({F(0),F(1),*[F(14*a+sg,14*v)%1 for v in V for a in range(v) for sg in [-1,1]]})
    out=set()
    for l,h in zip(X,X[1:]):
        t=(l+h)/2;B=bad(V[:13],t)
        if len(B)<6-r:continue
        O=bad(V[13:],t)
        if len(O)<r:continue
        base=F(B[0][1],B[0][0])
        if not any(F(w,v)!=base for v,w in O):continue
        out.add((tuple(v for v,w in B),tuple(v for v,w in O),base))
    return sorted(out)
for r,M in [(1,61),(2,49),(3,39)]:
    assert not sweep(M-1,r)
assert sweep(61,1)==[((2,4,6,8,10),(61,),F(1,2))]
assert sweep(49,2)==[((3,6,9,12),(46,49),F(1,3)),((3,6,9,12),(46,49),F(2,3))]
assert sweep(39,3)==[((4,8,12),(31,35,39),F(1,4)),((4,8,12),(31,35,39),F(3,4))]
for r,(s,u,A) in enumerate([(2,1,61),(3,2,46),(4,1,31)],1):
    h=6-r;T=A+(r-1)*s
    L=F(u,s)+F(14-s,14*s*A)
    U=F(u,s)+min(F(1,14*h*s),F(14+s,14*s*T))
    a,b=F(0),F(1)
    while True:
        t=F(a.numerator+b.numerator,a.denominator+b.denominator)
        if t<=L:a=t
        elif t>=U:b=t
        else:break
    assert t==[F(36,71),F(39,58),F(11,43)][r-1]
```
The six exact endpoint sweeps verify sharpness at M−1 and M even with *all* possible outsider speeds through the cap available for selection. Since strict bad conditions are open, interior sampling of exact event cells cannot miss a positive-depth witness at an endpoint. The analytic inequalities are what extend the bound to all phases and general m.

## 4. Three archive lenses and peer link

- [Abstract-structures height vs precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md): the source determinant argument separates a forced integral unit from a small analytic error; here one literal |D|=1 forces the spacing-s register and sharp height cost.
- [Numerology 39, three-site Laurent support-return endpoint](https://github.com/eliottcassidy2000/math/blob/54028212c24a62295a1c58a2b8fada81020d2b52/05-knowledge/results/long_frontier_sep06_endpoint39.md): the unrelated 39 endpoint is not our top-speed bound. Both motivate retaining the exact first boundary, not the length of a finite scan.
- [Translations smaller positive Frobenius registers](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md): the actual class support of a register determines what its extra rows buy; here a repeated ray row is inert or tightens B, whereas a genuinely new ray consumes determinant budget.
- [Peer consecutive two-top five-cell theorem](https://github.com/eliottcassidy2000/each-problem/commit/4829d4ce647939937145455ef9c25159a5c7f235) resolves nearby tops. Our first helpful separated top masks are residue rails 46,49 and 31,35,39, not consecutive, with a literal Fermat/Euclid-style coprime first-hit structure. The [peer p43 two-shore finite transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798272487645419) also has a sharp minimal index, but 43 here is a shortest witness denominator at the three-outsider depth-six break, not the p43 coverage certificate. Next aim: classify higher determinant layers and whether the sharp height formula can be integrated with a live-count floor rather than only a deep-mask exclusion. No unrestricted LRC14 or Erdős151 proof.
