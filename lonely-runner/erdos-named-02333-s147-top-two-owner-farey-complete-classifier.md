# S147: complete all-order two-owner obstruction and exact splice front stability

Logical 2333, lap 51/5413. Source [S147 Baire-Haar any-angle carrier](https://github.com/eliottcassidy2000/math/blob/f523bb37c7a8e13afa54f10e3009839d842e37de/07-reflections/lrc14-baire-haar-anyangle-carrier-codex-s147.md) asks if the endpoint owner map is stable under the known splices. Here the issue has a complete all-order arithmetic characterization, independent of a fixed threshold, and an exact suppression law for the two original splices.

## The two-smallest-owner theorem

Write d_i(t)=||it||. For 1<=r<s<=N, there exists a real time t such that

    max(d_r(t),d_s(t)) < min_{j∈[1,N]\{r,s}} d_j(t)

(where the empty minimum is +infty) **iff**

    s=2r, OR gcd(r,s)=1 and r+s>N.

Thus the only strictly two-smallest owner pairs in the AP are doubled rays and Farey neighbor denominator pairs. This says neither that a given replacement works nor that global LRC counterexamples have this structure.

Proof. For N=2 the claim is immediate. Suppose N>=3 and a strict pair exists. Let M=max(d_r,d_s)<1/2 and choose nearest integers a,b to rt,st. Use lattice vectors R=(r,a), S=(s,b) and their errors E_R=rt-a, E_S=st-b. If their determinant is zero, the vectors lie on a primitive integer ray with denominator q dividing r and s. Its error has absolute value <=d_r; strictness forces q=r. If s>=3r the distinct intermediate 2r has error at most d_s, impossible. Thus s=2r.

If determinant magnitude D>1, the two generated integer vectors span a proper index-D sublattice. A nonzero coset gives an integer vector x=cR+dS with |c|,|d|<=1/2 by reduction of both coefficients mod Z. Its first coordinate satisfies |q|<N, since (r+s)/2<N, and its error <=M by triangle inequality. It cannot have q=0: a nonzero integer at q=0 has error >=1. Nor can |q| equal r or s: nearest integer is unique at error <1/2, so x would equal ±R or ±S, contradicting coset choice. Hence another legal speed has distance <=M, impossible. Therefore D=1 and gcd(r,s)=1. If r+s<=N, opposite signs of E_R,E_S give the extra speed r+s with error <=M. If signs are the same, s−r similarly has error <=M, unless s−r=r, already a doubled ray. This proves necessity.

For sufficiency when gcd(r,s)=1, r+s>N, select fractions a/r,b/s in [0,1] of determinant ±1 (via the elementary Bezout inverse with a in [0,r-1]; the r=1 case uses a=0,b=1). Their mediant t=(a+b)/(r+s) has unit errors exactly 1/(r+s) at r,s. Its numerator is coprime to r+s by the determinant identity; among speeds 1..N<r+s, residue zero is impossible and residues ±1 have exactly the two preimages r and s. Every other speed has strictly larger distance. For s=2r, choose t sufficiently close to 1/r but not equal, or close to 0 when r=1. Other nonmultiple speeds have positive limiting distances, and other multiples kr have distance k times d_r for sufficiently small perturbation. This gives the two strict smallest.

For N>=3 the number of such pairs is floor(N/2) + (Σ_{q<=N} φ(q))/2, taking φ(1)=1: each ordered Farey neighbor denominator pair occurs once from 0/1 to 1/1 and reflection pairs it with the opposite order; doubles do not overlap the coprime strict-sum class once N>=3. Asymptotically a fraction 3/π² of all unordered pairs can create a new two-owner pocket. N=13: 35 of 78; 43 pairs are categorically safe from a simultaneous two-old-blocker disappearance.

## Exact consequence for arbitrary replacements

Let AP={1,...,N}, replace r by R and s by S (distinct positive outsiders). Let A(t),B(t) be the two separate single-replacement min-distance functions, D(t) the double-replacement function. Then

    D(t) <= max(A(t),B(t))  for every t, every R,S

whenever {r,s} is not one of the two-smallest pairs above. Indeed D>max(A,B) would force both old removed distances below every retained and new distance, making them exactly the strict two-smallest owners. Conversely for an eligible pair, the strict inequality of the owner condition holds in an open time interval, where we may choose irrational t. Its rotation has dense positive integer multiples, so outsiders R,S>N may be chosen with both distances larger than the maximum of the removed two. Then D>max(A,B) at that time. Thus the classification is exact at the level of *universal pointwise dominance* across possible replacements, not only at delta=1/14. If the double row is dominated it can still be a strict subset of the union, because the new second blocker may delete an individual front. Also all-order one-swap tight classification alone does not settle multi-swap strictness.

For any k omissions, a necessary physical closure condition follows from the same lattice argument. At a time where all k omitted distances are strictly below all retained distances, writing their nearest-integer vectors, every nonzero integer vector in a centered two-generator parallelogram with first coordinate nonzero and bounded by N and error <=max omitted error must itself name another omitted speed, unless it is already one of the pair. Opposite signed sums or same signed differences in range obey the same condition. This gives an exact necessary closure test for future higher-order owner packets, not here an exhaustive classification of them.

## The original 10/12 splices: no novel interval EVER, exact suppression at 1/17

Since 10,12 are not coprime and 12≠20, both original double packets are universally dominated. Let P be AP[10→20], G=AP[12→24], K=AP[12→36], D_G and D_K the corresponding double rows. In fact on the entire threshold band delta>=1/17 their **closed and strict safe sets** obey

    S(D_G) = S(P) ∪ S(G),
    S(D_K) = S(P) ∪ S(K).

To prove the reverse inclusion over this band, all functions are piecewise affine on the F_72 grid (largest speed36). The grid has 1589 points, 1588 cells. Inspecting midpoint signs of D−max(P,G) or D−max(P,K) gives no positive cells (as proved above), respectively 100 and 122 negative cells. The supremum of the larger function on a negative cell closure is 1/17 for both, attained only at equality points, respectively {5,6,11,12}/17 and {6,8,9,11}/17. Thus for threshold exactly 1/17 no closed witness is removed either. The next distinct endpoint heights in the negative cells are 4/71 and 2/35 respectively, giving a nonzero one-sided neighborhood where the first suppression is exactly computable. All facts are integer-replayed below.

At delta=1/14 the positive open fronts retain exactly their marked endpoint owners:
* P10: (29/98,83/280), owners (+7,−20), and its reflected interval.
* K33: (29/70,209/504), owners (+5,−36), and its reflected interval.
* GW alone has no open front. D_G has precisely P's two fronts, D_K precisely the four disjoint P/K fronts. Six AP/GW closed points persist as appropriate; the positive intervals carry the above owners.

For 0<h<=1/1000, at delta=1/17−h the **removed** measure from the single-row union is exactly (323/420)h for D_G, and (68/45)h for D_K. Derivation with the named nearby slope pairs (slower max-single, faster double) on the indicated sides: G at 5/17 from left (7,24) and 6/17 from left (3,20), with mirrored contacts; K at 6/17 from left (3,20), and 8/17 from right (2,36), with mirrors. Thus the loss is twice the sum h(1/u−1/v) for the two named slope pairs. Since the next smaller negative-cell endpoint height is below 1/17−1/1000 in each bank, no other cells participate. This is the literal missing owner map in S147. It is a suppression law, not an LRC resolution.

## Exact replay

```python
from fractions import Fraction as F
from math import gcd
def grid(W):
    return sorted({F(a,q) for q in range(1,2*W+1) for a in range(q+1)})
def norm(v,t):
    z=v*t%1
    return min(z,1-z)
def f(V,t):return min(norm(v,t) for v in V)
cells=checks=0
for N in range(3,66):
    P=grid(N);actual=set()
    for a,b in zip(P,P[1:]):
        t=(a+b)/2
        d=sorted((norm(v,t),v) for v in range(1,N+1))
        if d[1][0]<d[2][0]:actual.add(tuple(sorted((d[0][1],d[1][1]))))
        cells+=1
    exp={(r,s) for r in range(1,N+1) for s in range(r+1,N+1)
         if s==2*r or (gcd(r,s)==1 and r+s>N)}
    assert exp==actual
    checks+=N*(N-1)//2
assert (checks,cells)==(45759,114754)
A=list(range(1,14))
def swap(V,r,w):return [w if v==r else v for v in V]
P=swap(A,10,20)
T=grid(36)
assert len(T)==1589
for w,ct,nextv,roots in ((24,100,F(4,71),{5,6,11,12}),(36,122,F(2,35),{6,8,9,11})):
    Q=swap(A,12,w);D=swap(P,12,w)
    vals=set();loc=set();count=0
    for a,b in zip(T,T[1:]):
        t=(a+b)/2
        y=max(f(P,t),f(Q,t));z=f(D,t)
        assert z<=y
        if z==y:continue
        count+=1
        for x in (a,b):
            h=max(f(P,x),f(Q,x));vals.add(h)
            if h==F(1,17):
                assert f(D,x)==h
                loc.add(x)
    assert count==ct and sorted(vals,reverse=True)[:2]==[F(1,17),nextv]
    assert loc=={F(i,17) for i in roots}
def safe(V,d):
    S=[(F(0),F(1))]
    for v in V:
        T=[]
        for j in range(v):
            L,R=(j+d)/v,(j+1-d)/v
            for a,b in S:
                c,e=max(a,L),min(b,R)
                if c<=e:T.append((c,e))
        S=T
    return S
def union(S):
    T=[]
    for a,b in sorted(S):
        if T and a<=T[-1][1]:T[-1]=(T[-1][0],max(T[-1][1],b))
        else:T.append((a,b))
    return T
def mass(S):return sum(b-a for a,b in S)
for j in range(1,101):
    h=F(j,100000);d=F(1,17)-h
    for w,C in ((24,F(323,420)),(36,F(68,45))):
        Q=swap(A,12,w);D=swap(P,12,w)
        assert mass(union(safe(P,d)+safe(Q,d)))-mass(safe(D,d))==C*h
```

45,759 all-order pair controls through N=65; 114,754 Farey cells across orders; two splice scans and 200 rational suppression checks.

## New roots and peer mechanism

* [Historical THM-1135 two-speed exhaustive neighborhood](https://github.com/eliottcassidy2000/math/blob/4c3ea9593906d8496ed9b4be1387d0ac211fbc74/01-canon/theorems/THM-1135-twospeed-exhaustive.md) already closes LRC14 one/two AP substitutions using a finite density fence plus LRC13. The present analytic classification is genuinely different: it is a uniform pointwise exclusion of all novel joint safe points for 43 of 78 omitted pairs, at every threshold and every outsider height.
* [Positive unimodular two-sheet Farey mortality clock](https://github.com/eliottcassidy2000/math/blob/a6d654da9f497c93aa359a443a368fae5737071a/research/hadamard-crypto191-positive-unimodular-farey-mortality-clock.md) makes determinant-one operations preserve a unique primitive Stern–Brocot address. Here determinant magnitude greater than one instead certifies a third physical owner through a centered lattice cell, exactly why coprimality is necessary.
* [S138 source transfer](https://github.com/eliottcassidy2000/math/commit/9c687f1db1f05248bb30cdc4ff6f849806b84d75) and [subsequent all-order compatibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d4fcf73860952a70de0d8ea829e3bf3316ea10b) used a difference speed and a gcd inequality at a chosen threshold. The new owner-pair theorem removes that small-threshold premise altogether by a lattice-cell argument.
* Peer [S6007 staggered contact law](https://github.com/eliottcassidy2000/each-problem/commit/b88efaa9791a57dbf8a97c9cb3070cae6ae00c9e) distinguishes numerical phase conditions from the physical horizontal rung. Here the actual neighboring Farey denominator pair is both the numerical condition and an explicit witness, and the same named suppression sides determine the local area.

General LRC14, unrestricted multiswap rigidity, and the C27-to-native-tournament state lift remain open.
