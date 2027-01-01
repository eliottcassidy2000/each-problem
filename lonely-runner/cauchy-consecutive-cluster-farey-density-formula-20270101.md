# Transfer 2222: exact large-k Farey formula for consecutive-cluster max-gap density

Actual [mac-mini S1](https://github.com/eliottcassidy2000/math/commit/5910550b8ee302b963e8882415980c520d2e1714) establishes the consecutive-cluster three-distance picture and tabulates measures at 2/7. Its conjectured bounded-spread extremality and uniform via-max floor are not established (later sources refute the latter). Here the *consecutive* pure max-gap density is evaluated for every rational threshold and all sufficiently large k by a short exact formula, no arc clipping sweep over the whole shape space required.

Let
    μ_θ(k)=meas{x∈R/Z : maxgap(0,x,...,(k−1)x)>θ},
    0<θ<1, Q=ceil(1/θ)-1.
For k>=2Q+1, exactly

    μ_θ(k)=2 Σ_{q=1}^Q (1/q−θ)
                 Σ_{r=k−q}^{k−1, gcd(q,r)=1} 1/[r−q·1_{q+r>k}].

Consequently k μ_θ(k) converges to 2 Σ_{q<=Q} φ(q)(1/q−θ). Along each residue class of k modulo lcm(1,...,Q), the formula is literally a finite sum of rational functions of k, with an exact expansion in powers of 1/k. This is stronger than the prior qualitative "neighborhoods of small denominators" statement; it does not compare arbitrary nonconsecutive clusters.

## Proof from literal successor gaps
Put N=k−1. If a/q<b/r are Farey neighbors of order N, q+r>=k and qb−ra=1. For t strictly between them define α=qt−a and β=b−rt. The k sorted orbit points are distinct. At point j t, 0<=j<k, propose the forward step:
- to (j+q)t when j+q<k (k−q possible indices), length α;
- to (j−r)t when j>=r (k−r indices), length β;
- otherwise to (j+q−r)t (q+r−k indices), length α+β.
The first two ranges cannot overlap, since q+r>=k, and the third endpoint index is inside [0,k−1]. These are legal forward circular displacements of positive length: for α+β use the corresponding combined index shift; it is <1 on the open Farey interval unless q=r=1, which is excluded by k>=3. Their total proposed length is rα+qβ=1. Every true clockwise successor distance is no larger than its proposed step, while their sum is also one. Thus each proposed step must itself be the actual successor step. This proves the three gap types and literal multiplicities.

So the largest gap is α+β if q+r>k, or max(α,β) if q+r=k. At a rational endpoint of denominator q the largest gap is exactly 1/q (all q residues occur since q<=N). On the cell the largest gap is convex (linear in the first case, maximum of two lines in the second). Hence no good interior can occur unless one endpoint has denominator q<=Q. If k>=2Q+1 the two endpoint denominators cannot both be <=Q, because their sum >=k. On the cell adjoining a good rational a/q, write its other denominator r>q. The good interval from a/q has length (1/q−θ)/(r−q) if q+r>k, because α+β is linear with derivative magnitude r−q. If q+r=k, the opposite flank has endpoint height 1/r<=θ, so the length is (1/q−θ)/r. These intervals are disjoint except possible endpoints of zero measure. The two neighbors of a reduced a/q have denominators in [k−q,k−1]; for a running over units mod q, the congruence ar≡±1 modq gives every coprime r in that range exactly once per left and right side. The circle denominator-one point has two sides with r=k−1. Summing gives the formula. Multiplying by k and using bounded q and r=k+O(Q) proves the limit and rational-residue expansion.

At θ=2/7, Q=3 and the formula applies at k>=7: μ_13=829/4620, and limit k μ=43/21. At θ=1/7, Q=6 and applies at k>=13: μ_13=477/1078, limit k μ=146/35. Both published k13 anchors independently reproduced. Thus if cluster size were allowed to grow without bound, the consecutive pure density itself decays like a reciprocal size; all fixed-cardinality statements must retain their size restriction.

Exact independent replay: reduced rational thresholds 0<a/b<1/2, b<=14, and each k=2Q+1,2Q+4,...,<=80 (743 cases). Independently enumerate full Farey order k−1 and integrate the actual largest-gap linear pieces, using BigInt rational fractions. Every value agrees with the local small-denominator formula. Equality threshold boundaries have zero measure. No inference about arbitrary offset-bank extremality or unrestricted LRC enters the theorem.

Three archive lenses: [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare the actual [transfer 2219 EWLB counterexample](https://github.com/eliottcassidy2000/each-problem/commit/a093b6279369ca36645279eeb02c3f7a2de2f084): that is a different fixed-window functional, and does not undermine this exact pure consecutive max-gap formula.
