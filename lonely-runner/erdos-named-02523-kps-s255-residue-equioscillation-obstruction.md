# KPS S255: unit-residue equioscillation is entirely local, with a CRT obstruction to global tightness

Source: [S255 Chebyshev unifying frame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1393-from-kind-pasteur-2026-06-28-kps-s255-chebyshev-unifying-f.md). The archived session connects unit-grid touch points, binding complement-pairs and a proposed Chebyshev extremal system. We sharpen the exact local criterion and show that even the full residue pattern of the AP, not merely the complement-pair count, cannot bound the global maximum near 1/n. This complements [S31aw's marked Farey layer](https://github.com/eliottcassidy2000/each-problem/commit/69152f722999951e2d15ce38f1346f0d25693f73).

Let n≥4 and S be a nonempty finite set of positive integer speeds, H=max S. Write f_S(t)=min_{s∈S}||st|| and U=(Z/nZ)^*. For a∈U, define A_a={s:as≡1 mod n}, B_a={s:as≡−1 mod n}.

**Exact local classification.** If a zero residue occurs, every unit-grid value is zero. Otherwise f_S(a/n)≥1/n and equality holds exactly if A_a or B_a is nonempty. Equality is a strict local maximum exactly when both are nonempty. When both exist, for |h|<1/(2nH),
```
f_S(a/n+h) = 1/n + (max A_a)h   (h<=0)
             1/n - (max B_a)h   (h>=0).
```
Indeed nonbinding residues are at distance ≥2/n, and moving by h changes any distance by at most H|h|. For the binding residues the signs of the nearest-integer displacement are fixed on the stated interval, so the minimum selects the largest slope of the appropriate sign. With only one sign, the value strictly increases on one side and decreases on the other, hence is not a local maximum. With both signs and sufficiently small epsilon, the marked near-top component has exact length epsilon*(1/max A_a+1/max B_a), until another residue binds or the local interval ends.

Consequences: write the unit residue classes as phi(n)/2 sign-pairs. The number of grid points at height 1/n is twice the number of those pairs with at least one represented member, while the number of strict local maxima at that height is twice the number with both represented members. This distinction is not a Chebyshev/Haar dimension or topological index. For phi(n)/2 full pairs every unit residue must be present, not just one sign per pair.

**CRT construction with identical AP residue pattern and arbitrarily large global maximum.** Take any odd q coprime to n. For each r=1,...,n−1 choose the unique positive representative s_r≤nq satisfying
```
s_r≡r (mod n), s_r≡1 (mod q).
```
The speeds are distinct, s_1=1, and gcd(S)=1. Their residue pattern at n is exactly the AP's, including every nonunit. Every primitive n-grid time is a strict local maximum at 1/n, and its binding *residue* pair is unchanged. Yet at t=(q−1)/(2q), every s_r t has fractional part (q−1)/(2q), so M(S)≥1/2−1/(2q). Taking q→infinity along odd integers coprime to n approaches the absolute upper bound 1/2. At even n there is an even simpler all-odd speed construction containing every unit residue, but the CRT construction preserves *every* AP residue as well.

In particular, n=14,q=101 gives S={1,506,1011,102,607,1112,203,708,1213,304,809,1314,405}. All six marked unit witnesses at 1/14 persist, while t=50/101 gives common safety 50/101. Thus the proposed local equioscillation *necessity* on the AP is valid, but a sufficient global criterion cannot depend exclusively on that finite residue/equioscillation register. The actual slopes keep the lift heights and are not invariant under adding n.

## Independent exact checks

23,644 integer checks reproduce the strict-local-maximum classification, binding slopes, and CRT test. A compact replay:
```python
from math import gcd
for n in range(4,13):
    U=[a for a in range(1,n) if gcd(a,n)==1]
    k=min(n,10)
    for mask in range(1,1<<k):
        S=[i+1+n*((mask>>((i+3)%k))&1) for i in range(k) if (mask>>i)&1]
        H=max(S);D=4*n*H
        def m(t): return min(min((s*t)%D,(-s*t)%D) for s in S)
        for a in U:
            A=[s for s in S if s*a%n==1];B=[s for s in S if s*a%n==n-1]
            c=m(a*4*H);l=m(a*4*H-1);r=m(a*4*H+1)
            assert (c==4*H and l<c and r<c)==(not any(s%n==0 for s in S) and bool(A) and bool(B))
            if c==4*H and A and B: assert (l,r)==(c-max(A),c-max(B))
    for q in range(3,30,2):
        if gcd(n,q)==1:
            S=[next(r+j*n for j in range(q) if (r+j*n)%q==1) for r in range(1,n)]
            assert S[0]==1 and len(set(S))==n-1 and all(s%q==1 for s in S)
```

No conclusion on unrestricted LRC, classification of all tight tuples, or geometric Borsuk–Ulam index. This is a constructive obstruction separating local witness marks and lift heights from time-global safety.