# S48: two-tail exact tooth decoder and bounded-width cluster ladders

The actual [THM-619 / S48](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/01-canon/theorems/THM-619-alignment-band-confinement.md) turns one-tail confinement into a band intersection. The following extends it to two tails and to arbitrary-depth separated clusters, responding to the peer's [window-14 star ladders](https://github.com/eliottcassidy2000/each-problem/commit/c80aa36b5cdc84a4292012bcb52cfc3e0399a482). Our ratios are lower for the stated restricted cluster-size classes, not a replacement for the peer's unrestricted offset-shape bank.

## 1. Exact two-tail cover test, constant in the two heights

For a threshold 0<θ<1/4, write U_v=union over integer k of the open intervals ((k−θ)/v,(k+θ)/v). Then ||vt||<θ iff t in U_v. Let v≤w. Each connected component of U_v∪U_w contains at most one v-tooth: the gap between successive v-tooths is (1−2θ)/v, strictly greater than the entire length 2θ/w of any w-tooth. Otherwise a fast tooth would have to bridge that gap, impossible. If a component contains a slow tooth I, at most one faster component can extend each of its endpoints; a faster tooth wholly inside I does not increase its width. Thus every component has length ≤2θ/v+4θ/w.

There is an exact marked test of whether a closed interval J=[a,b] is covered:
1. Reject coverage if |J|≥2θ/v+4θ/w (the bad union is open). Otherwise check if J is strictly inside a single w-tooth via ||w(a+b)/2||+w(b−a)/2<θ.
2. If not, enumerate the integer k with v a−θ<k<v b+θ. These are precisely the slow teeth intersecting J (if containment in a lone fast tooth failed, a covering component must meet J at a slow tooth). There are at most two because the range has length <4θ+4θ v/w≤8θ<2.
3. For each slow tooth with endpoints l,r, if ||wl||<θ extend its left endpoint to the lesser of l and the lower endpoint of the unique w-tooth containing l. Analogously extend r if ||wr||<θ. J is covered iff it is strictly contained between these extended endpoints for some k.

Strict inequalities matter: touching open teeth do not connect; a threshold-equal point is a witness. This repairs the ambiguity in the old necessary-only weak band formula. If both ends extend, the union width is exactly (d+2θ)/w, where d is the difference of the two nearest fast-center integer labels. There is at most one such d with |d−2θw/v|<2θ. Thus both-ended extensions are phase-marked, not independent. For a fixed base, apply this test to each closed component where the base minimum is ≥θ. The augmented radius is <θ iff every component passes coverage. The number of candidates per component is independent of either tail height; there is no need to sweep every fast tooth. Hosted exact replay: 3,000 interval comparisons (θ=1/D, 5≤D≤18, v≤50, w≤99, endpoints grid1/1200) against explicit interval-union merging.

## 2. Hierarchical width lemma (arbitrary depth)

Consider distinct slow speeds in a cluster C of size k, minimum a and maximum b. Suppose the union of all faster clusters has open connected components of length ≤W. If

    2θ(k−1)/a + k W < (1−2θ)/b,                     (1)

then no connected component after adjoining C can contain two distinct teeth of the same slow speed. Indeed, if it did, choose a shortest interval-chain segment with a repeated slow type as endpoints. At most k−1 intermediate slow teeth have distinct other types and at most k faster components bridge them (faster components are mutually disjoint). The gap of the repeated type is at least (1−2θ)/b, but the total intervening widths are bounded by the left side, contradiction. This reasoning applies even if the full component were the whole line. Every remaining component has at most one tooth per slow speed. Outside the union of these k teeth there are at most k+1 gaps and exterior sides; each connected piece there is part of one faster component, so the resulting component width is bounded by

    W_new ≤ 2θ Σ_(v in C) 1/v + (k+1)W ≤ 2θk/a+(k+1)W.     (2)

This is a physical interval-chain proof, not measure independence. It is an inexpensive recursive certificate for any supplied set of clusters. If base B has even one closed θ-safe interval of length at least the final width bound, the open high-runner union cannot cover it.

For singleton clusters with successive ratios at least R≥(2−2θ)/(1−2θ), induction gives

    W ≤ (2θ/a_1) Σ_{j=0}^{k−1}(2/R)^j.

Indeed the faster width is bounded by the finite geometric sum, hence is strictly less than the slow gap even when R is the boundary ratio (R>2). For θ=1/14 this allows R=13/6, not ~801. This only concerns singleton high clusters.

## 3. Exact low-bank widths and explicit improved ladder families

At θ=1/14, for any r-element subset of [1,13], the following are the exact minima of the **largest closed safe interval on [0,1/2]**, found by an exact sweep of 90 endpoints and all 8,191 proper subsets. Intervals on opposite halves are not joined, so these are legitimate lower bounds for the full circle.

| r | least largest width |
|--:|--:|
|0|1/2|
|1|6/91|
|2|5/77|
|3|3/56|
|4|15/364|
|5|8/273|
|6|23/1092|
|7|16/1001|
|8|1/70|
|9|11/1008|
|10|9/1232|
|11|4/637|
|12|5/1848|

At maximum 13 total speeds, put k high singleton speeds (remaining low speeds ≤13−k); pad the core to that size if needed. Applying the finite geometric factor gives the following sufficient lower cutoffs on the smallest high speed (at least 14). Each table row works at *every* successive height, not just a bounded search.

| minimum ratio R | k=1,2,...,13 cutoffs |
|---|---|
|13/6|53,44,55,47,43,45,38,30,24,20,17,18,14|
|5/2|53,41,48,39,34,33,27,21,16,14,14,14,14|
|3|53,38,42,32,27,25,20,15,14,14,14,14,14|
|4|53,35,35,25,20,18,14,14,14,14,14,14,14|

More generally take any number of clusters, each contained in [a_i,a_i+14], each size ≤K, successive minima satisfy a_{i+1}≥R a_i. If at least two high speeds are selected, the low bank has size ≤11, hence admits width 4/637. Put C_K=(K/7)/(1−(K+1)/R), for R>K+1. Conditions

    (K−1)/7 + K C_K/R < (6/7) a_1/(a_1+14),
    C_K/a_1 ≤4/637

ensure recursively from (1)/(2) that W_i≤C_K/a_i, and then the entire bank clears 1/14. The following choices satisfy the two rational inequalities (all a_1 bounds inclusive):

| max cluster size K | ratio R | smallest a_1 | C_K |
|--:|--:|--:|--:|
|2|8|73|16/35|
|3|12|103|9/14|
|4|20|122|16/21|
|5|30|143|25/28|
|6|100|147|200/217|

The one-high-speed case independently clears at a_1≥53 as above. For K=6 this improves the separation ratio from 801 to 100 and first cluster height from 401 to 147, within its stated subset of cluster shapes. Larger clusters are not covered by this simple repeated-tooth exclusion; no claim about arbitrary LRC14.

Exact low-bank replay (all arithmetic rational; use non-strict core clearance, so endpoints adjoining safe cells remain safe by continuity):
```python
from fractions import Fraction as F
from itertools import combinations
from math import ceil
P={F(0),F(1,2)}
for u in range(1,14):
    for j in range(u+1):
        for s in (-1,1):
            t=F(14*j+s,14*u)
            if 0<=t<=F(1,2):P.add(t)
P=sorted(P)
assert len(P)==90
def norm(x):
    x%=1
    return min(x,1-x)
M=[]
for a,b in zip(P,P[1:]):
    M.append(sum(1<<(u-1) for u in range(1,14) if norm(u*(a+b)/2)<F(1,14)))
mins=[None]*13
for S in range((1<<13)-1):
    r=S.bit_count();start=None;best=F(0)
    for i,mask in enumerate(M):
        if not S&mask:
            if start is None:start=P[i]
            best=max(best,P[i+1]-start)
        else:start=None
    mins[r]=best if mins[r] is None else min(mins[r],best)
assert mins==[F(1,2),F(6,91),F(5,77),F(3,56),F(15,364),F(8,273),F(23,1092),F(16,1001),F(1,70),F(11,1008),F(9,1232),F(4,637),F(5,1848)]
for R in [F(13,6),F(5,2),F(3),F(4)]:
    print([max(14,ceil(F(1,7)*sum((2/R)**j for j in range(k))/mins[13-k])) for k in range(1,14)])
for K,R,a in [(2,8,73),(3,12,103),(4,20,122),(5,30,143),(6,100,147)]:
    C=F(K,7)/(1-F(K+1,R))
    assert F(K-1,7)+K*C/R<F(6*a,7*(a+14))
    assert C/a<=F(4,637)
```

Three further archive lenses: [signed two-sheet erosion](https://github.com/eliottcassidy2000/math/commit/16680730fa33bb2d682c0e24ed3397c37291dc3f) keeps the actual component and sheet-owner incidence rather than measure; [carrier erosion under prime banks](https://github.com/eliottcassidy2000/math/commit/108fce0be584f0748e86bd984298f41f6f7bb453) warns that independent thinning may reverse a real ordering; [named integral Witt erosion](https://github.com/eliottcassidy2000/math/commit/19dc73b8ef3ac30386d12252bc3296a3433c4874) is the analogue of paying a separate crossing tariff for every physical label. Here the no-repeat bound is the actual geometry, not a claimed proof transfer to those other problems.
