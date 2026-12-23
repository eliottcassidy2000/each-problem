# Corrected critical-torsion germs: exact free-direction census and linear-height repair

Rotation index 3591, [klein S241 / THM-692](https://github.com/eliottcassidy2000/math/commit/eda485ae4f14ba4098a8ce4b0ce4601595d9db10). Credit its aim to eliminate the spread sliver by using the critical seven-grid. However the asserted one-sided dichotomy **at every multiplier a** is FALSE, even after the source's recorded wrap correction. The negative perturbation reverses the endpoint ownership of every non-singleton group, not just class zero. The [S236 proof](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe) already correctly chose the multiplier to make a pair of singleton groups adjacent and proves the intended bounded-core closure; the [S240 uniform floor](https://github.com/eliottcassidy2000/each-problem/commit/a6d71f7d175f4f909385a2edf2f0fa9a764c00c6) is unaffected. Below is the exact two-sided replacement, a sharp count of free directions, and substantially improved physical finite-height and volume bounds.

## 1. Literal local slopes, including wrap

Let p≥2 be the denominator of the bad-arc length 1/p; E is a finite offset set meeting all residues mod p; D=diam E>0. At a/p with gcd(a,p)=1, group offsets by j=ae mod p, and write L_j=min E_j,R_j=max E_j. Indices are cyclic. For |h|<1/(pD) all these clusters remain cyclically ordered: use real lifts j/p+eh, and lift class 0 by +1 at the final seam. Any pair of offsets differs by ≤D, so movement of a gap from 1/p is <1/p. No inter-group gaps close, and all intra-group gaps are <1/p. Even when cluster 0 wraps there is no ambiguity in these cyclic lift coordinates.

For h>0 the between-group gap j→j+1 is 1/p+(L_(j+1)−R_j)h. For h<0 the **same actual gap** becomes 1/p+(R_(j+1)−L_j)h. Consequently the exact local uncovered mass is

    m_E(a/p+h)=h C_+(a)          (h>0)
             =|h| C_−(a)        (h<0),

    C_+(a)=Σ_j (L_(j+1)−R_j)_+,
    C_−(a)=Σ_j (L_j−R_(j+1))_+.

Only the inter-group gaps can contribute, and each contributes its positive excess above 1/p. A fixed multiplier has both slivers dead iff all cyclic-neighbor interval hulls [L_j,R_j] intersect. It need not have a free side.

**Counterexample to S241:** p=7, E={0,…,11}, a=2. In cyclic order j=0,…,6 the underlying mod7 labels are 0,4,1,5,2,6,3. Their hulls are [0,7],[4,11],[1,8],{5},[2,9],{6},[3,10]. Every neighboring pair overlaps, including wrap. Thus C_+=C_−=0 and m_E(2/7+h)=0 for EVERY |h|<1/77. For example the exact rational tests h=±1/154 give zero. This is not an overall dead-zone counterexample because another multiplier separates the two singleton groups. It refutes the source's per-multiplier claim and the erroneous reuse of L_(j+1)−R_j as the negative-side slope.

## 2. Prime direction bank: sharp lower bounds and obstruction threshold

Take prime p. Let s be the number of singleton residue classes of E. For k=|E|≤2p−2 and surjective E there are s≥2p−k≥2. Any two singleton residues can be made cyclically adjacent by a unit multiplier: multiply their difference to 1. Their distinct integer offsets have disjoint singleton hulls. One sign then gives a genuinely free sliver, proving the needed existential result. The source's bounded-core conclusion follows by the earlier missing-q argument for P containing7 and this corrected chosen-direction argument otherwise.

More sharply, let A be the set of singleton residues. The number of unit multipliers with **at least one free side** is at least

    |A−A|−1 ≥ min(p−1,2s−2).

The first inequality is exact as a guarantee: every distinct nonzero difference d makes a=d^−1 a multiplier with an adjacent singleton pair (direction reversal is included). The second is Cauchy–Davenport. For completeness when 2s>p any translate of A intersects A by pigeonhole. Otherwise suppose A−A has size≤2s−2 and pad its elements to a set C of exactly that size. The polynomial ∏_{c∈C}(x−y−c) vanishes on A×A although its x^(s−1)y^(s−1) coefficient is (−1)^(s−1) binomial(2s−2,s−1), nonzero modulo p. The coefficient of a total-degree 2s−2 polynomial is, by the leading coefficients in grid Lagrange interpolation, the weighted sum of its grid values (each weight product of reciprocal differences). Contradiction.

Equality is physically attainable for every p≤k≤2p−1: take s=2p−k consecutive singleton integer offsets 0,…,s−1. For every other residue r take two offsets r−p,r+p. Their hulls contain all singleton values and overlap one another. Add a common translation to make min E=0. Exactly the singleton pairs have disjoint hulls, so the lower bound is attained. At p=7 the worst free-direction counts among the six unit multipliers are:

|k|7|8|9|10|11|12|13|
|--:|--:|--:|--:|--:|--:|--:|--:|
|min free directions|6|6|6|6|4|2|0|

This diagnoses exactly why the S241 universal-a claim could look correct at smaller k. At 2p−1 the whole unit bank CAN be stalled (all hulls intersect). For composite p even k=2p−2 doesn't guarantee a free unit: p8, E=[0,2,3,4,5,6,7,9,16,18,19,20,21,22] has only two singleton residues differing by2 and all other hulls enclosing them; no unit makes them adjacent, and every C_± vanishes. This does not disprove positivity at other phases.

## 3. Sum of slopes is exactly the interval-separation ledger

Label residue hulls with their original residues i mod p. For prime p each ordered pair i≠j becomes clockwise consecutive at precisely one multiplier. Thus

    Σ_{a=1}^{p−1} C_+(a) = Σ_{a=1}^{p−1} C_−(a)
                         = Σ_{i≠j} (L_j−R_i)_+ =: W.

This is the total gap between disjoint hulls, counted once per unordered pair, and reduces to S238's total variation receiver in the singleton case. For s singleton groups, W≥s(s²−1)/6: sort their distinct integer offsets, use every difference at least its positional separation, and sum. The construction above attains equality (the only separated pairs are s successive integers), so this is a sharp lower bound even when the other offsets are arbitrarily distant.

If no core speed is divisible by p, every α_a=a/p has core clearance at least 1/p. Write B=max(1,max P) and r=min(1/(pD),1/(2p B)). The r-neighborhoods of all unit anchors are disjoint up to endpoints; all remain core-safe. Integrating EXACT local germs on both sides gives the explicit lower bound

    μ∞(P,E) ≥ r² W ≥ r² s(s²−1)/6.

This strengthens the existential proof into a named, quantitative all-directions sum. It is not a uniform-in-D floor; the separately proved S240 compactness theorem supplies one.

## 4. The actual moving-midpoint witness beyond height ≈8D (p=7)

Suppose prime p, no p-divisible core speed, E normalized min0, p≤k≤2p−2 and all residues occupied. Choose a and a sign with positive gap slope as above; let x,y be the actual boundary offsets (R_j,L_(j+1) for positive h; L_j,R_(j+1) for negative h). Put c=(x+y)/2. In the selected directed interval of length r, the midpoint of the widened gap is the exact affine function β(t)=(2j+1)/(2p)+c(t−a/p) (mod1), including wrap j=p−1. Solve physically:

    (V−c)t ≡ (2j+1)/(2p)−ca/p (mod1).

Its real solution grid has spacing 1/(V−c). If V>c+1/r one solution is strictly inside the interval, so core and cluster clearances are strictly >1/(2p). No independent resampling. Uniformly, since c≤D,

    V > D + max(pD,2p B)

suffices. For p=7 this is V>8D for large D, instead of the previously conservative 29D/91D. If E is not surjective, a fixed gap at a/p has length ≥2/p, so center-offset rounding gives strict witness once V>c0+p max(B, max_e|e−c0|) with c0 the integer midrange; large-D cutoff approximately (p+1)D/2. These are linear per-shape bounds, not all-height or unrestricted LRC claims. Exact finite-height witness tests at V=D+max(7D,14B)+1 passed for all 1,800 deliberately surjective cases.

## Archive and peer bridges
* [Gauss cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): the last-first seam has an actual lift voltage and must not be deleted by reindexing. Here using the periodic class-zero lift gives the correct cyclic slope; the gain-matroid rank theorem is a separate construction.
* [Connected interval conductor / two-window recurrence](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/interval-conductor-to-two-window-prefix-recurrence.md): actual occurrence order matters; our sign flip also changes the extremal endpoint selected from a cluster. No six-tail general proof is claimed.
* [Odd rib width / seven-sheet reflection clock](https://github.com/eliottcassidy2000/numerology/blob/main/7/1797265052602969-odd-rib-width-and-seven-sheet-reflection-clock.md): seven is the critical zero-slack modulus, while the reflection sheet label is an unrelated archive occurrence.
* [Peer S5899 tetrahedral height fence](https://github.com/eliottcassidy2000/each-problem/commit/ecef10e494d5d6aeda81f5a8a98b366660e2f28e): local congruence coverage alone need not yield an absolute integer height. Here the affine midpoint grid supplies the actual phase-height receipt after the local germ has opened; the Pollock gap result is distinct.

## Exact replay

26,720 exact two-sided germ controls (p=3,5,7,11,13), all sharp constructions, composite obstruction and 1,800 exact finite-height witnesses.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random
def grp(E,a,p):
    g=[[e for e in E if a*e%p==j] for j in range(p)]
    assert all(g)
    return [(min(es),max(es)) for es in g]
def germ(E,a,p):
    G=grp(E,a,p)
    return (sum(max(0,b[0]-a[1]) for a,b in zip(G,G[1:]+G[:1])),
            sum(max(0,a[0]-b[1]) for a,b in zip(G,G[1:]+G[:1])))
def mass(E,x,p):
    Z=sorted((e*x)%1 for e in E)
    return sum(max(F(0),v-u-F(1,p)) for u,v in zip(Z,Z[1:]+[Z[0]+1]))
E=list(range(12));p=7;a=2
assert germ(E,a,p)==(0,0)
eps=F(1,p*(max(E)-min(E)))
assert mass(E,F(a,p)+eps/2,p)==mass(E,F(a,p)-eps/2,p)==0
print('counterexample',E,a,'both slopes',germ(E,a,p))
rng=random.Random(241); n=0
for p in (3,5,7,11,13):
    for k in range(p,2*p):
        # sharp construction: s singleton consecutive residues; all other hulls contain them
        s=2*p-k
        E=list(range(s))+[r-p for r in range(s,p)]+[r+p for r in range(s,p)]
        E=[e-min(E) for e in sorted(E)]
        h=[germ(E,a,p) for a in range(1,p)]
        assert sum(bool(x or y) for x,y in h)==min(p-1,2*(s-1))
        assert sum(x for x,y in h)==s*(s*s-1)//6
        if p==7:print('sharp',k,s,sum(bool(x or y) for x,y in h),sum(x for x,y in h))
        for _ in range(40):
            E={r+p*rng.randrange(40) for r in range(p)}
            while len(E)<k:E.add(rng.randrange(p*40))
            E=sorted(e-min(E) for e in E);D=max(E)
            s=sum(len([e for e in E if e%p==r])==1 for r in range(p))
            G=[germ(E,a,p) for a in range(1,p)]
            assert sum(bool(x or y) for x,y in G)>=min(p-1,2*(s-1))
            assert sum(x for x,y in G)==sum(y for x,y in G)>=s*(s*s-1)//6
            for a,(cp,cm) in enumerate(G,1):
                h=F(3,4*p*D)
                assert mass(E,F(a,p)+h,p)==cp*h
                assert mass(E,F(a,p)-h,p)==cm*h
                n+=2
print('exact slope controls',n)

# Literal finite-height strict midpoint test, on the exceptional 7-grid surjective branch.
def norm(x):
    t=x%1;return min(t,1-t)
def construct(P,E,V):
    D=max(E);B=max([1]+P);a,sgn,j=next((a,sgn,j) for a in range(1,7) for sgn in (1,-1) for j in range(7) if
       ((grp(E,a,7)[(j+1)%7][0]-grp(E,a,7)[j][1]) if sgn==1 else (grp(E,a,7)[j][0]-grp(E,a,7)[(j+1)%7][1]))>0)
    G=grp(E,a,7)
    x=G[j][1 if sgn==1 else 0];y=G[(j+1)%7][0 if sgn==1 else 1]
    u=F(a,7); b=F(2*j+1,14);c=F(x+y,2)
    # beta(t)=b+c(t-u) modulo1
    delta=min(F(1,7*D),F(1,14*B));lo,hi=sorted([u,u+sgn*delta])
    b0=b-c*u
    z=((V-c)*lo-b0).__floor__()+1
    t=(z+b0)/(V-c)
    assert lo<t<hi
    assert all(norm(v*t)>F(1,14) for v in P+[V-e for e in E])
for k in range(7,13):
    P=list(range(k+1,14))
    for _ in range(300):
        E={r+7*rng.randrange(50) for r in range(7)}
        while len(E)<k:E.add(rng.randrange(350))
        E=sorted(x-min(E) for x in E);D=max(E);B=max(P)
        construct(P,E,D+max(7*D,14*B)+1)
print('finite-height witnesses',1800)
from math import gcd
p=8;E=[0,2]+[r-p for r in range(p) if r not in(0,2)]+[r+p for r in range(p) if r not in(0,2)]
E=sorted(e-min(E) for e in E)
assert len(E)==14 and all(germ(E,a,p)==(0,0) for a in range(1,p) if gcd(a,p)==1)
print('composite obstruction',E)

```
