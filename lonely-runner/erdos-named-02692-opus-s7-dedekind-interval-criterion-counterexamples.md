# S7 transfer: the numerical Dedekind identity is not an interval criterion

Source: [opus 2026-06-30 S7 / HYP-3775](https://github.com/eliottcassidy2000/math/commit/5a28f294ecaab8cb6a6e553e57d080285dfab3b0). Read the reflection, executable and output. The withdrawal of the naive full cotangent-product interpretation is justified, but its proposed scaled-interval iff is not. Below, the *specific* normalization of the archived identity is tested, not a claim about every possible use of modular forms.

Let n=m+1, m>=2, M(S)=max_t min_{v in S} ||vt||. For S of m distinct positive speeds, the margin is M-1/n.

## A complete test on the ordered ray

For integer k>=1 let D=km+1 and S={1,...,m-1,km}. Then

    M=k/D, at t=k/D.
    12 s(k,D)=(m-k)(D-1)/D.
    M-1/n=(k-1)/(nD).
    M-1/n = -12 s(k,D)/n^2  iff  k=n.

Proof of the first identity, independent of a denominator search: at t=k/D all the core residues ki (1<=i<m) are in [k,D-k] and km*t has distance k/D. If a time had clearance H>k/D>=1/(m+1), inspect the m+1 points 0,t,...,mt on the circle. Every pair except (0,mt) is separated by at least H. There must be a circular gap <H because (m+1)H>1; its endpoints can only be 0 and mt. The other m gaps have length >=H. Hence ||mt||<=1-mH, and ||kmt||<=k(1-mH)<H, contradiction. This also covers coincident endpoints by keeping the zero gap. Dedekind reciprocity with D=km+1 and s(D,k)=s(1,k) gives the second identity, including k=1. Subtracting the two candidate margins reduces equality to

    (k-(m+1))(mk-1)=0.

The second factor cannot vanish for m>=2 and integral k. For every k the maximizing residues, after unit scaling by k^{-1} mod D, are precisely {1,...,m-1,-1}. They are distinct. Thus the same named interval chart does not imply the scalar identity. In fact for k=2 and m>=3 the putative Dedekind margin is negative while the real margin is positive. Even the sign fails. The identity at k=n is an arithmetic cancellation specific to that diagonal, not a general interval telescoping rule. Both directions of the proposed criterion can be tested without arguing about genus.

## A noninterval at the original diagonal, with the same true maximum and same Dedekind observer

n=6, D=31, a=6. The following two five-speed sets have true global M=6/31, not just a witness on a truncated bank:

    {1,2,3,4,30}
    {1,3,4,7,30}.

The first is the ordered construction. The other set does not become a consecutive interval, even after any unit scaling and optional removal of -1 as in S7. Both attain at 6/31. Thus the noninterval has the exact original diagonal margin 5/186=-12s(6,31)/36, because s(6,31)=-5/62.

For a direct proof of the noninterval example, write h=6/31 and restrict t to [0,1/2] by reflection. The simultaneous constraints from speeds 1,3,4 give t in [6/31,25/124] or [37/93,14/31]. Speed 7 preserves the first interval and clips the second to [37/93,87/217]. On the second 30t is in [370/31,2610/217], at distance strictly below h from 12. On the first, 30t is in [180/31,750/124], at distance <=h from 6, equality only at the left endpoint. Hence M=h.

There is also a complete bounded census: among all five-element subsets of {1,...,30} containing 1 and 30, and with clearance >=6/31 at t=6/31, exactly these two attain M=6/31. The other 814 exceed it. The remaining three speeds are selected from the 18 candidates {2,3,4,7,8,9,12,13,14,17,18,19,22,23,24,27,28,29}, so only C(18,3)=816 cases.

Exact replay (no floating point). On every linear piece of the lower envelope of the triangular waves the slope is nonzero; a maximum occurs at an individual half-integer apex or at an intersection of two affine pieces. A reduced denominator divides 2v or |u±v|. This is a complete global candidate set.

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
def clearance(S,a,q):
    return min(min(v*a%q, q-v*a%q) for v in S)
def maximum(S):
    Q={2*v for v in S}
    for u,v in combinations(S,2):
        Q.update([u+v,abs(u-v)])
    return max(F(clearance(S,a,q),q) for q in Q
               for a in range(1,q//2+1))
def interval(S,D):
    for c in range(1,D):
        if gcd(c,D)>1: continue
        R=sorted(v*pow(c,-1,D)%D for v in S)
        for X in (R,[v for v in R if v!=D-1]):
            if len(X)>=2 and all(b==a+1 for a,b in zip(X,X[1:])):
                return True
    return False
A=[v for v in range(2,30) if clearance([v],6,31)>=6]
hits=[]
for trio in combinations(A,3):
    S=[1,*trio,30]
    H=maximum(S)
    assert H>=F(6,31)
    if H==F(6,31): hits.append((S,interval(S,31)))
assert hits==[([1,2,3,4,30],True),([1,3,4,7,30],False)]
assert sum((2*j-31)*(2*(6*j%31)-31) for j in range(1,31))==-310
```

For any reduced witness a/D, the unit-scaled interval predicate is invariant under multiplication by a, i.e. it is actually a predicate of the residues of S at D alone, not of the witness numerator. This explains why that observer alone cannot force a relation involving s(a,D).

## Correct cotangent statement and surviving bridge

If all speeds are units mod D, the raw Zagier-style sum of an odd number of cotangents is exactly zero by j -> D-j; the possibly fixed term at j=D/2 is itself zero (all unit speeds odd). In particular the original n=6 ordered example, five speeds and D=31, has a perfectly defined zero cotangent product sum despite a positive 5/186 margin. If a speed is not a unit, the unregularized expression includes a pole at a nonzero j; a repeated unit residue alone does not create a pole. This is why the n=8 archived example actually has poles at speeds 5 and 6 mod15, not because 16 and 1 collide. A regularized/excluded-pole sum would need its own definition and theorem. The shifted Bernoulli all-subset expansion in the preceding transfer is exact for the finite safe count, unlike the raw product.

The E2/cusp split, projective-plane existence and (2,3,n) spine remain possible analogies, not a proven characterization of the true covering-min. In particular the diagonal identity holds for every n>=3 regardless of finite plane existence. This does not prove unrestricted LRC.

Three archive lenses: [Ferrers ramp exact sawtooth correction](https://github.com/eliottcassidy2000/math/commit/17324bd5abc0489c107bd2555a67e877cbd5ddfe) separates B1 and B2 terms; [diamond quantizer interval rigidity](https://github.com/eliottcassidy2000/math/commit/6a55efaaf47ffdf4dee46c5afedaee5d6db20a7f) illustrates actual mass-weighted geometric equality conditions, which cannot be inferred from one numerical identity; [cheap-lift square residue decoder](https://github.com/eliottcassidy2000/math/commit/74e40bc2058621c792938da8cba095c6209d78f2) gives a contrasting regime of scalar injectivity and actual collisions. The [named endpoint class-charge theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f256f6fa245193e17ade59accd1f44e7f373a5e) is the right kind of replacement: literal joint owners, not just a scalar Dedekind coincidence.

Status: exact counterexamples to both implications of HYP-3775's specified normalized identity, ordered-ray classification and bounded complete census. No unconditional global covering-min or LRC result.

**Census correction (independent peer check):** the original replay wrongly filtered out unreduced fractions while only listing unreduced pairwise denominators. At t=9/19, {1,7,8,9,30} clears 4/19 > 6/31, so it is not a match. Removing that filter gives exactly the two matches listed above; the analytic noninterval proof and the two-direction counterexample remain valid. Both bind only speeds 1 and 30 at t=6/31, so the binding-owner set alone does not distinguish them.
