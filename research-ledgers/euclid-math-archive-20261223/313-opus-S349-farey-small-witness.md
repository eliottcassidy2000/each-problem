# Rotation 313 — square-root Farey denominator bound for a positive-mass wall

Source [Opus S349](https://github.com/eliottcassidy2000/math/commit/6475d3f99117335dfa61bfa3aec4f9c3cc0ae32f) removes the circle-line bridge from the existence conclusion: a positive-measure uncovered set contains a point. A later cascade still needs physical placement. Here we strengthen the single-wall conclusion to an explicit small rational witness, exploiting many denominators rather than one uniform grid.

## Theorem: any open K-interval set of positive measure has a small rational point

Let U be an open union of at most K intervals in (0,1) with Lebesgue measure β>0. Let Q,M be positive integers with M<=Q/2. If
    β > (4M + 2K/(M+1))/Q,
then U contains a reduced rational a/b with b<=Q. In particular choose M=max(1,floor(sqrt(K/2))) and Q> (4M+2K/(M+1))/β, Q>=2M, giving Q=O(sqrt(K)/β). A single uniform mesh of q points would need q>K/β in the worst case.

Proof. If no reduced rational with denominator <=Q lies in U, every connected component is contained in one Farey gap of order Q. Thus β is at most the sum of its K largest gaps (components may lie in the same gap, but their combined mass cannot exceed the gap). A Farey gap neighboring fractions a/b,c/d has length 1/(bd), with b+d>Q. Denote the smaller endpoint denominator by m.

Split the gaps into m<=M and m>M. For the first group, each endpoint of denominator m contributes at most two adjacent gaps. At m=1 the two endpoints 0,1 contribute one each, matching 2φ(1). For m>1 there are φ(m) such endpoints. Since the other endpoint denominator is >Q-m>=Q/2, each length is <=2/(mQ). The total of all these gaps is bounded by
    (4/Q) sum_(m<=M) φ(m)/m <= 4M/Q.
For the remaining gaps, both endpoint denominators exceed M, and the larger one is >Q/2. Their lengths are <=2/((M+1)Q). At most K gaps are needed, so the second mass is <=2K/((M+1)Q). Add the bounds and contradict the strict hypothesis.

This is a genuine physical rational witness; not an expected random phase. The result also applies on the circle by splitting at 0, with at most one additional component if required. For a strict runner safe set, 0 is never safe, so no additional component.

A sharper integer test replaces 4M/Q by 2 sum_{m<=M} φ(m)/(m(Q-m+1)) and 2/((M+1)Q) by 1/((M+1)(Q-M)). The latter follows by minimizing bd subject to b,d>=M+1, b+d>=Q+1: if smaller m≤(Q+1)/2, m(Q+1-m) increases to the midpoint; if both greater, the product is even larger. This can be evaluated without computing the full Farey grid.

## Seven-speed result

Normalize the seven positive speed differences by common gcd. Let S be the sum of the reduced speeds. The set where all seven distances are strictly >1/14 is open with at most S components: the union of their closed bad intervals has at most S endpoint pairs. Changing < to <= affects only finitely many boundary points. [Pass312](https://github.com/eliottcassidy2000/each-problem/commit/21c3f7f6183eaa8008124e33a322aed4eaa7b5ec) establishes β>=65/693 globally. Therefore choose
    M=max(1,floor(sqrt(S/2))),
    Q=max(2M, floor((4M+2S/(M+1))*693/65)+1).
One of the reduced rationals a/b, b<=Q, witnesses strict safety. Exact verification uses remainders b| (a v - r), 14 min(r,b-r)>b for every v. This only certifies the seven-speed block; adding the remaining six could erase the whole mass.

For S=10,000, M=70, the coarse rule needs Q=5989 (rather than q>106615 on a single grid). The Farey bank includes O(Q²) candidate fractions, so the smaller maximum denominator is a bound on rational witness height, *not* a claim of fewer point tests than the uniform grid.

## Exact finite controls

13,450 (Q,K) pairs for 3<=Q<=50 confirmed the top-K gap sum never exceeds the indicated bound with M=max(1,floor(sqrt(K/2))) and 2M<=Q; computed with exact BigInt fraction sums. Equivalent Python:
~~~python
from fractions import Fraction as F
from math import gcd,isqrt
n=0
for Q in range(3,51):
    P=sorted(F(a,d) for d in range(1,Q+1) for a in range(d+1) if gcd(a,d)==1)
    gaps=sorted((b-a for a,b in zip(P,P[1:])),reverse=True)
    s=F(0)
    for K,g in enumerate(gaps,1):
        s+=g
        M=max(1,isqrt(K//2))
        if 2*M>Q:continue
        assert s <= F(4*M*(M+1)+2*K,Q*(M+1))
        n+=1
assert n==13450
~~~

Archive lenses:
- [Convergent versus mediant](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d) motivates retaining both endpoint denominators.
- [Cellwise recombination in the Farey moment proof](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) retains actual intervals rather than global mean.
- [Source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) motivates charging witness height separately from safe mass.
- [Peer fixed source budget](https://github.com/eliottcassidy2000/each-problem/commit/17e60bf88fe970a56aca4176b25409ff784bd87a) likewise distinguishes independent source coordinates from an observation count. Here selecting more moduli reduces denominator height but increases the number of sampled points.

No uniform thirteen-speed threshold is claimed. Inverse direction (sharpness of the square-root denominator exponent for arbitrary K-union sets or the literal seven-runner safe sets) remains distinct.
