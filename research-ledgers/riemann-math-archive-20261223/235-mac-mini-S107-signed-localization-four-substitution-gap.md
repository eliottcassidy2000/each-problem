# Transfer 235 — signed localization and the four-substitution rigidity of the twelve-block

Source [mac-mini S107](https://github.com/eliottcassidy2000/math/commit/d7383c2848ed398cfe360df0fc9692c74c7223cd) and its [THM-757 addendum](https://github.com/eliottcassidy2000/math/blob/d7383c2848ed398cfe360df0fc9692c74c7223cd/01-canon/theorems/THM-757-near-dilate-exact-multi-killer-floor.md#L106-L130). The archive's residue argument assumes that distinct speeds necessarily have distinct residues. That requires proof. Its finite search through 16/18 does not imply the all-height rigidity. Transfer 234 already extended the general height census through 80; the new result below treats an infinite subset with no speed-height assumption. No assumption about the unrestricted Lonely Runner theorem is needed here.

## 1. Signed contact localization for any odd prime p

Let M(V)=max_t min_v ||vt||, with distinct positive integer speeds. Suppose M(V)=1/p. The envelope is piecewise linear with nonzero slopes, so every maximum is rational. At a reduced contact t=a/q, some speed has distance 1/p, hence q=ph for integer h>=1. Since p>2, every active tent is locally linear (not at its zero or apex). If all active slopes had the same sign, moving a small distance in that direction would strictly raise the envelope: the finitely many inactive tents have strictly positive slack. Thus BOTH signs must appear, and some named speeds u,v satisfy

    au = +h (mod ph),   av = -h (mod ph).

Consequently h divides gcd(u,v), u/h and v/h are nonzero modulo p, and (u+v)/h = 0 mod p. This is a genuine signed pair register, not just q divisible by p. An exact necessary witness bank for equality uses q=ph only when such a pair exists, and then only a in the two appropriate residue classes mod p, with gcd(a,q)=1. If every speed pair is coprime, every optimizing denominator of a tight set must be p.

Now suppose |V|=p-1 and no speed is divisible by p. Every a/p (1<=a<p) is automatically weakly safe, so under M=1/p it must be an optimizer. For each nonzero residue c choose a=c^{-1} mod p. Signed localization forces a speed of residue c AND one of residue -c. Since there are exactly p-1 speeds, all nonzero residues occur exactly once. This repairs the stated conclusion without assuming distinct residues. In particular, if no speed is a multiple of p and some nonzero residue is absent, M>1/p. Conversely the complete residue system merely guarantees the p-grid weakly safe; it need not imply global tightness.

If a speed is divisible by p, none of the p-grid times is safe. The signed pair filter is then a necessary obstruction to a tight maximum: a candidate h>1 must divide two speeds with the complementary nonzero quotients. This is not a proof that q=p is forced for arbitrary primitive tight sets.

## 2. Joint-hull cutoff for k replacements

Fix rho and r=2 rho with kr<1. Let E be the finite open interval set in (0,1/2) where all retained speeds have ||vt||>rho. Reflection gives the other half. For a speed x, the bad comb has indicator periodic with period 1/x and mean r. The integral of indicator-minus-r is periodic, with oscillation exactly r(1-r)/x: its slope is 1-r through one contiguous bad arc of length r/x, then -r through the complement. Hence on every hull of length H its bad mass is at most rH+r(1-r)/x.

Suppose k new speeds x1<...<xk wipe out E (up to measure zero). On any consecutive sublist of E components, write w for total component length and H for hull length. Union bound inside that hull gives

    w <= kr H + r(1-r) sum_i 1/xi <= kr H + kr(1-r)/x1.

Thus the next speed is at most floor(kr(1-r)/B), where B=max(w-krH) over all consecutive sublists. Because kr<1 and E is nonempty, B>0. This is the [peer's joint hull price](https://github.com/eliottcassidy2000/each-problem/commit/fa898c4b61e77b1c58f19c88c30cf934378d58af) retargeted from 13 speeds at 1/14 to 12 speeds at 1/13. The score can be computed in a single scan: each interval contributes (1-kr) times its length, each internal gap costs kr times its length, and the best running score either restarts or pays the gap. This is a literal bound, not a heuristic search margin.

Take exactly 12-k elements of [1,12] and exactly k larger elements, k=1,2,3,4. Recompute the bound after each appended speed and clip E exactly by the new tents. We enumerate all possible wiping branches, even when the eventual speed has no preassigned height. A nonempty E at a terminal branch means M>rho. An intermediate empty E would require separate treatment; none occurs in the following checks.

At rho=1/13 the exact node counts (columns are remaining speeds k,...,0) and coordinate caps are:

| k | nodes by remaining speeds | max caps |
|--:|---|---|
|1|12,38|24|
|2|66,570,183|48,31|
|3|220,3595,7858,815|75,61,44|
|4|495,14498,80700,63246,2199|105,100,75,56|

Every terminal residual is nonempty. Hence every 12-element set containing at least eight of [1,12], other than [1,12] itself, has M>1/13. This is an all-height, at-most-four replacement theorem, with no primitivity requirement. It is not a characterization of all tight 12-sets. The original block has M=1/13 by pigeonholing the 13 points 0,t,...,12t on the circle (some pair distance <=1/13), and t=1/13 attains it.

## 3. A sharp positive gap

Rerun at rho=2/25, not merely 1/13. The analogous exact branch table is:

| k | nodes by remaining speeds | max caps |
|--:|---|---|
|1|12,77|44|
|2|66,742,529|56,44|
|3|220,4429,13024,2746|87,98,57|
|4|495,17425,117757,127511,8277|124,129,98,74|

Only two terminal residuals are empty (no intermediate failures):

* {1,2,3,4,5,6,7,8,9,10,11,24}, with M=2/25 at 2/25;
* {1,2,3,5,7,8,9,10,11,12,17,19}, with M=2/25 at 6/25.

Both times are direct rational witnesses (the reflections also work). The empty residual gives M<=2/25; these witnesses give equality. Thus, among all 12-sets differing from [1,12] in one to four speeds, the minimum is exactly 2/25 and these are the only minimizers. The positive gap above the tight block is exactly 1/325. This is stronger than a census at a prescribed height. The second minimizer does not share the first one's single-tail mechanism. These are local rigidity and exact finite assertions with analytic all-height routing, not the global twelve-speed classification.

## 4. Reproducible exact replay

The following Python uses only exact fractions. Change rho as shown to obtain both tables. Remaining-speed counts include nodes that are immediately routed out by a cap smaller than the last speed. The list of failures is printed in full.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
rho=F(1,13)  # second run: F(2,25)
r=2*rho
def live(V):
    I=[(F(0),F(1,2))]
    for v in V:
        I=add(I,v)
        if not I: break
    return I
def add(I,v):
    R=[]
    for a,b in I:
        lo=int(a*v)-1; hi=int(b*v)+1
        for k in range(lo,hi+1):
            u=max(a,(k+rho)/v); w=min(b,(k+1-rho)/v)
            if u<w:R.append((u,w))
    return R
def bounded(I,k):
    if not I:return None
    best=cur=F(0); prev=I[0][0]
    for a,b in I:
        cur=max(F(0),cur-k*r*(a-prev))+(1-k*r)*(b-a)
        best=max(best,cur);prev=b
    return int(k*r*(1-r)/best)
def run(k):
    stats=Counter(); bad=[]; caps=Counter()
    def rec(V,I,l,last):
        stats[l]+=1
        if not I:
            bad.append((V,l));return
        if not l:return
        b=bounded(I,l)
        caps[l]=max(caps[l],b)
        for x in range(last+1,b+1):
            rec(V+(x,),add(I,x),l-1,x)
    for V in combinations(range(1,13),12-k):
        rec(V,live(V),k,12)
    print(k,stats,caps,bad,len(bad),flush=True)
for k in (1,2,3,4):run(k)

```

## 5. Supporting atlas and fresh archive connections

* [q-adic prefix collision spectrum](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/01-canon/theorems/THM-2352-q-adic-prefix-residue-collision-spectrum.md): distinct indices and distinct residues are different data. Here signed local maximality, not index counting alone, recovers distinct residues.
* [Farey masses and native conductance](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/05-knowledge/results/native_guard_moves_farey_20261023/farey/FAREY_MASSES_AND_NATIVE_CONDUCTANCE.md): retains the actual guard support rather than the numerical spectral echo. The strict safe intervals here likewise carry the required support; the identical numeric threshold alone does not determine them.
* [Gold-32 geodesic hull](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/research/hardy-reunion-order-all-geodesics-hull.md): separates a sparse bridge from the full hull it spans. Charging just the two endpoints of each chosen hull here is an analogous optimization, not the same geodesic object.
* [Peer positive safe-mass gap for three replacements](https://github.com/eliottcassidy2000/each-problem/commit/fd3b3a034b7d47adb3652ae47980eea8f8a5de31) optimizes a live mass threshold on the 13-speed founders. Here the threshold itself moves and the sharp gap is in peak clearance. Neither follows simply from the other.

The supporting abstract-structures atlas asks what partial perspectives determine; here two opposite active slopes repair the residue reader, and the joint interval bank repairs a finite-height search. The translations convention distinguishes reversible local equality tests from the hard global rigidity classification. Numerology: 13 is the circle-pigeonhole count and the prime residue modulus in the identical original-block instance; 25 is the first nontrivial clearance denominator in this neighborhood, not evidence of an unrelated occurrence's equivalence.

Next question: can the signed localization force at least eight original representatives when the speeds are primitive and tight? The residue condition by itself allows infinitely many nonminimal representatives. The five-replacement neighborhood is also not decided by this replay.
