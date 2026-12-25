# S116n29 transfer 728: sharp robust subdivision identifiability with unknown scale

Historical source: [S116n29](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104), a script for analyzing onset intervals. Only the script's text and aggregate diagnostics were inspected; no recording was fetched or reconstructed. The following is a generic mathematical measurement result, not a transcription or a claim about any particular performance.

## Observation model

An unordered or labeled list of positive lengths L_i obeys L_i=T/d_i * exp(e_i), d_i in {2,3,4}, unknown common T>0, |e_i|≤epsilon. The factor labels are to be inferred, not T exactly. In log units z_i=log L_i, a label vector d is feasible iff the intervals [z_i+log d_i−epsilon,z_i+log d_i+epsilon] intersect. In particular

max_i(z_i+log d_i)−min_i(z_i+log d_i)≤2epsilon.

This is a precise common-scale test; it cannot treat each label as an independent locally centered bin.

## Sharp uniform radii

1. If single-type inputs are permitted, labels are not identifiable even at zero noise: changing a constant label is absorbed by T.
2. If the true input uses at least two distinct labels, the sharp uniform threshold for unique labeling is epsilon < (log(9/8))/4.
3. If it uses all three labels, the sharp threshold against even arbitrary rival labelings is epsilon < (log(4/3))/4.
4. If T is independently known, the sharp threshold is epsilon < (log(4/3))/2.

All thresholds are strict; at equality indistinguishable pairs exist.

Proof. Two label vectors d,f can generate the same data with possibly different scales precisely when the diameter of the list log(d_i/f_i) is ≤4epsilon. Indeed subtract their predicted log centers; relative scale translates the list uniformly, and a shared observation can be placed in the overlapping error intervals iff each translated difference has absolute value at most 2epsilon. Centering at the interval midpoint gives sufficiency. A single type can change its constant ratio. With two or more true types, a constant ratio is impossible for distinct rival labels: the off-diagonal ratios of the set {2,3,4} are exactly {1/2,2/3,3/4,4/3,3/2,2}, all distinct as ordered off-diagonal ratios; ratio 1 makes every coordinate match. The smallest gap between distinct log ratios, including 1, is log(9/8), attained by 2/3 and 3/4. For example d=(2,3), f=(3,4) attains this diameter.

For all-three inputs, select representatives of true types 2,3,4 including any changed coordinate. The possible competing ratios are independent selections from {1,2/3,1/2}, {3/2,1,3/4}, and {2,4/3,1}. Other than (1,1,1), their largest divided by smallest is at least 4/3: this follows by checking the 26 triples (exact rational replay below). Equality is achieved by f=(2,3,3) or (2,4,4). Thus even rivals allowed to omit a category are excluded below the stated radius. Known-scale classification is simply separation of the three log centers, whose smallest gap is log(4/3).

The same argument gives a general finite alphabet compiler: calculate the smallest nonzero ratio spread across two alternative label vectors satisfying any named type-coverage requirement, explicitly excluding constant-ratio aliases. It gives the exact worst-case log-noise threshold without fitting a statistical model.

## The old 20 percent linear windows are nonexclusive

Writing time length in units of T, the script uses strict bands (1/5,3/10) for label 4, (4/15,2/5) for label 3, and (2/5,3/5) for label 2. The only overlap is (4/15,3/10) between labels 3 and 4; two other bands are disjoint, and the boundary 2/5 is unclassified. Thus reported category-hit totals are not an exclusive frequency distribution. In the archived output the triplet-hit total is lower than the sixteenth-hit total; the script's comparison only against the eighth-hit count cannot certify dominance across the three categories.

More generally, if marginal counts m_2,m_3,m_4 among n observations are reported with those windows, the overlap c between 3 and 4 can be any integer between max(0,m_2+m_3+m_4−n) and min(m_3,m_4), with admissibility m_2+m_3≤n and m_2+m_4≤n. Each such c is attainable by taking observations in the appropriate nonempty open cells, including the complement. The exclusive count of label 3 candidates lies in [m_3−min(m_3,m_4), m_3−max(0,m_2+m_3+m_4−n)]. This is an exact loss of information from marginal summaries, not evidence of a genuine time-grid structure.

## Exact replay

```python
from fractions import Fraction as F
from itertools import product
D=(2,3,4)
spreads=[]
for f in product(D,repeat=3):
    if f==D:continue
    x=[F(a,b) for a,b in zip(D,f)]
    spreads.append(max(x)/min(x))
assert len(spreads)==26 and min(spreads)==F(4,3)
Q=sorted({F(a,b) for a in D for b in D})
assert min(y/x for x,y in zip(Q,Q[1:]))==F(9,8)
```

Archive roots: [dyadic–ternary affine repeat clock](https://github.com/eliottcassidy2000/math/commit/f609cac5bc7b4f0ee2f82b24fad136ef67f4f651) keeps the exact named scale; [clamped grid-port and detuned interval](https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c) keeps the common phase across bands; [Petersen overlapping hidden bands](https://github.com/eliottcassidy2000/math/commit/a5718435df213c1405172459cd7477268601b2fc) treats ambiguity in a combinatorial instead of metric observer. The peer's [shared-phase arithmetic-triple fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) shows a separate three-phase dependency where individual interval coverage does not determine the joint behavior. These analogies do not claim the rhythm model proves a Collatz or Lonely Runner result.