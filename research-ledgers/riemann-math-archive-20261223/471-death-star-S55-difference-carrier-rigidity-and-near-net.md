# Transfer 471 — exact difference-carrier net and its near-equality interval law

Frozen source index 4035, [death-star S55 / THM-991](https://github.com/eliottcassidy2000/math/commit/63024013d8deadb712ca0ed97273926b392e4ab3). Its Lean proof establishes no canonical live phases off resonance and at least six on resonance. The source explicitly leaves its exact upper bound and generalized difference-closed version as next tasks. Transfer 470 supplied the elementary prefix proof. Here the result extends to **arbitrary finite integer difference carriers**, with a new quantitative neighborhood theorem. No new Lean replay, no unconditional general Lonely Runner or Erdős #151 proof.

## 1. Exact live law for arbitrary marked difference sets

Let A be m≥3 distinct integers. Subtract min A, divide by g=gcd(A−A)>0, and write B for the resulting normalized set, 0∈B, gcd(B)=1, H=max B. The runner speeds are the positive differences of A (duplicates discarded). Define M_A(t)=min_{a≠a'∈A} ||(a−a')t||, i.e. the minimum circular separation of the marked phases. Always M_A(t)≤1/m by summing the m circular gaps (a collision gives zero).

**The exact extremal set is empty unless B is a complete residue system mod m.** If complete, it is precisely the times with gt≡u/m mod 1, gcd(u,m)=1. Proof: equality means the m gaps each equal 1/m. The normalized points include 0, so each bgt is a multiple of 1/m mod 1. A Bezout combination of the b's gives mgt∈Z. If gt≡u/m, the m distinct phases force u to be a unit and B to meet every residue once. Conversely those conditions give the full equally spaced grid.

On any modulus q, set h=gcd(g,q), Q=q/h. The map p↦gp/q mod 1 is exactly the Q-grid with h lifts per point. The exact live count for p=1,...,q−1 is

    h φ(m) 1[m divides Q] 1[B is complete mod m].

No live point is 0. This includes the source upper bound, scaled arithmetic progressions, and nonprogression sets. E.g. A={0,1,6,7} is extremal at t=1/4,3/4 despite its nonconsecutive differences. A={0,1,3,4} is not extremal at 1/4; its differences include the whole prefix 1..4.

## 2. Quantitative near-net theorem; literal signed adjacent gaps

Fix integer Bezout coefficients λ_b with Σ λ_b b=1; put L=Σ|λ_b|. For
    0≤ε<ε0=1/[(m−1)(1+HL)]
let δ=(1−ε)/m. Work first in the normalized phase s=gt mod 1.

If B is not complete mod m, there is **no** phase with M_A(t)≥δ. Thus its maximum is at most (1−ε0)/m. If B is complete, the entire near-extremal set is a disjoint interval bank around u/m for units u. Sort the marks b_0,...,b_(m−1) by b_j u≡j mod m, set b_m=b_0, D_j=b_(j+1)−b_j (signed integer increment, including wrap), P_u=max_j D_j, N_u=max_j(−D_j). Then precisely

    u/m − ε/(m P_u) ≤ s ≤ u/m + ε/(m N_u).

All endpoints are closed. The case ε=0 is section 1. The chart is physical: keep the marked cyclic order before taking the slope extrema.

Proof of completeness. If the m ordered normalized residues y_j, starting at y_0=0, have gaps ≥δ, summing first j gaps and then the remaining m−j gives
    −jε/m ≤ y_j−j/m ≤ (m−j)ε/m.
Hence each b s is within circular distance (m−1)ε/m of a marked j/m, and ||m b s||≤(m−1)ε. By the Bezout relation, ||m s||≤L(m−1)ε. Choose u and a real lift e of s−u/m with |e|≤L(m−1)ε/m. The circular distance from b u/m to its marked j/m is then ≤(m−1)(1+HL)ε/m<1/m. Both are m-grid points, so they are equal. The j's run through all residues, which proves completeness and u unit, and identifies the literal order b_j.

At the center the adjacent gaps are all 1/m. On that lift their affine continuations are 1/m+D_j e. In the above small neighborhood they correspond to the actual positively ordered gaps: alternatively the distance of each marked lift from j/m is <1/m and the original y_j are already in the matching order. More explicitly, writing b_j s as j/m+b_j e modulo 1, the bound |b_j e|≤HL(m−1)ε/m<1/m, and the discrepancy of y_j from j/m is ≤(m−1)ε/m; the sum is <1/m, so no integer adjustment is possible. For the wrap, use j=m−1 to j=m (the lift of b_0=0). Consequently all gaps are ≥δ exactly when D_j e≥−ε/m, or −ε/(mP_u)≤e≤ε/(mN_u). Conversely on that declared interval these affine gaps sum to one and are ≥δ>0, so they actually give the cyclic order of the phases and certify all pair distances. The intervals are disjoint since their centers are ≥1/m apart and their halfwidths ≤ε/m. Scaling back by g gives the exact original time set.

Lebesgue measure is consequently exactly

    (ε/m) Σ_{u unit mod m} (1/P_u + 1/N_u),

unchanged by dilation of the physical marks. On a q-grid the count is h times the sum of closed-interval counts floor(Q R_u)−ceil(Q L_u)+1, truncated at zero. This is a finite endpoint compiler, not a probabilistic approximation.

## 3. The canonical prefix maximizes this entire near-net bank

For a complete normalized carrier and v=u^{-1} mod m in 1,...,m−1, every signed D_j≡v mod m. There are positive and negative increments because they sum to zero and none is zero. Thus P_u≥v, N_u≥m−v. For the canonical B={0,...,m−1}, the increments are exactly v or v−m, so all bounds are attained. The near-extremal bank of every normalized carrier is **contained interval by interval** in the canonical bank whenever ε is below both certified radii.

In particular the universal local maximum measure is
    (2ε/m) Σ_{1≤v<m,gcd(v,m)=1} 1/v.
Equality for ε>0 (within the common range) requires P_u=v and N_u=m−v for every unit u. Taking u=1 forces all increments to equal 1 or −(m−1), and the sum-zero condition forces exactly one negative increment. Traversing after that cut lists m consecutive integers, so B is the canonical set. This proves local uniqueness, up to translation and scaling of physical marks. It does not say every speed family is a full difference set or that this containment holds for arbitrary relaxations.

Example B={0,1,6,7}, m=4, Bezout L=1, H=7, ε0=1/24. At u=1 the increments are (1,5,1,−7), at u=3 they are (7,−1,−5,−1). The exact mass is 6ε/35, versus 2ε/3 for the canonical net. Equal zero-defect witness sets therefore need not have equal first relaxation derivatives.

## Connections and productive next test

- [Golay centroid fold](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md), retrieved via [residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): mod-100 merges 89 and −11, but additional marked reads and a range bound distinguish them. Here the Bezout/error bound forces exact grid membership, not only a modular alias.
- [Zeckendorf variable-spacing ribbon](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md), found in [7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): the anchor spacings govern actual interval-cycle conflicts. Here the signed adjacent spacings govern the one-sided stability interval; an unmarked residue census forgets them.
- [A5 signed quadratic return](https://github.com/eliottcassidy2000/math/commit/e4301dff8140d3547689564475b3523b0880c558) through [projective-register translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): equality of unmarked fixed-site observations can conceal the sign. Here the pair of extrema in the two opposite directions carries the first-order perturbation.
- [Peer shared-label obstruction on actual runner units](https://github.com/eliottcassidy2000/each-problem/commit/f0f32b7bfffdccd6d5467cc032dd9290a5c93930) separates joint fiber feasibility from pair feasibility. At the extremal net the entire shared assignment is forced by the single integer u, not independent per gap. Can the first off-net island be characterized by a short signed cut obstruction rather than the conservative global Bezout radius?

## Reproducible finite checks

375 marked carriers, m=3..5, subsets containing 0 of [0,10], all q=2..45 plus 60,97,140; 488,724 normalized phase checks, same grids checked for exact live counts, 520 direct boundary/outside tests. Python standard library:

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
def egcd(a,b):
    if b==0:return a,1,0
    d,u,v=egcd(b,a%b)
    return d,v,u-(a//b)*v
def norm(A):
    g=gcd(*A); return g,tuple(a//g for a in A)
def bezout(A):
    d=0; coeff=[]
    for a in A[1:]:
        d,x,y=egcd(d,a)
        coeff=[c*x for c in coeff]+[y]
    assert d==1 and sum(a*c for a,c in zip(A[1:],coeff))==1
    return sum(map(abs,coeff))
def windows(A,e):
    m=len(A)
    if len({a%m for a in A})!=m:return []
    out=[]
    for u in range(1,m):
        if gcd(u,m)!=1:continue
        L=sorted(A,key=lambda a:a*u%m)
        D=[L[(j+1)%m]-L[j] for j in range(m)]
        out.append((F(u,m)-e/(m*max(D)),F(u,m)+e/(-m*min(D))))
    return out
def ok(A,t,delta):
    Y=sorted((a*t)%1 for a in A)
    return min([Y[j+1]-Y[j] for j in range(len(Y)-1)]+[1-Y[-1]+Y[0]])>=delta
def ceil(x):return -((-x.numerator)//x.denominator)
nsets=0;checks=0;bdry=0
for m in range(3,6):
    for aa in combinations(range(1,11),m-1):
        g,A=norm((0,)+aa)
        B=bezout(A);H=max(A)
        e=F(1,2*(m-1)*(1+H*B));delta=(1-e)/m
        W=windows(A,e)
        for l,r in W:
            assert ok(A,l,delta) and ok(A,r,delta)
            for t in (l-(r-l)/100,r+(r-l)/100):assert not ok(A,t,delta)
            bdry+=4
        for q in list(range(2,46))+[60,97,140]:
            h=gcd(g,q);Q=q//h
            pred={p for l,r in W for p in range(ceil(Q*l),(Q*r).__floor__()+1)}
            actual=set()
            for p in range(Q):
                y=sorted(a*p%Q for a in A)
                gap=min([y[i+1]-y[i] for i in range(m-1)]+[Q-y[-1]])
                if gap*delta.denominator>=Q*delta.numerator:actual.add(p)
                checks+=1
            assert actual==pred
            actual0=sum(all(m*min((a-b)*g*p%q,(b-a)*g*p%q)>=q for a,b in combinations(A,2)) for p in range(q))
            assert actual0==h*sum(gcd(u,m)==1 for u in range(m))*(Q%m==0)*(len({a%m for a in A})==m)
        nsets+=1
assert (nsets,checks,bdry)==(375,488724,520)
```
