# Transfer 752 — arbitrary-dimensional exact floor grids from commuting AP accelerations

Source [opus S393 / THM-1220](https://github.com/eliottcassidy2000/math/commit/050a666f93af7d4c9a26be51fccd6cf93984d89a) found one exceptional single swap in n=10…18, with a height cap; it explicitly did not classify multiple replacements. The [S51 all-height one-replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) and [transfer 740](https://github.com/eliottcassidy2000/each-problem/commit/3525bdda2c08b6645bbc85c60836c7cd1d4bcc67) supply the exact individual tail gates and two example squares. We prove that **all individually floor-neutral tail accelerations commute**, with no bound on the number of holes, and build grids of arbitrarily high dimension and arbitrarily long coordinate lines. This is a local construction of genuinely tight speed sets, not an unrestricted LRC result or a full classification of the connected component.

## 1. The entire independent product at a fixed order

Write H=n, B={1,…,H−1}, M(V)=max_t min_{v∈V}||vt||. For a tail hole v≥H/2 put d=H−v and J_v=min{a≥d:gcd(a,v)=1}. The known single-hole theorem is

    M(B−{v}+{mv})=1/H   iff   m d ≤ J_v,

for m≥2, v in the upper half, and mv≥H. It follows from the exact primitive collar: a strict-safe point of B−{v} lies within 1/(Hv) of a primitive fraction k/v; on each side the available width is d/(Hv A), A the largest binding unit representative between d and H−1. Its maximum is d/(Hv J_v). The new runner arrests the whole collar iff the width is at most 1/(Hmv). In particular J_v≤H−1.

Define the gate set G={v≥H/2 : J_v≥2(H−v)}, and let L_v=floor(J_v/(H−v)). For every choice m_v in {1,…,L_v}, form

    V(m)=(B\G) ∪ {m_v v : v∈G}.

**Theorem.** Every V(m) has H−1 distinct speeds and M(V(m))=1/H. Distinct tuples give distinct sets. Hence there are exactly ∏_{v∈G} L_v sets in this constructed product, with the original AP and all vertices included. Their Hamming-1 graph is the Cartesian product of complete graphs K_{L_v}: a one-coordinate change is exactly a single replacement. This does not exclude additional tight sets or further edges out of the product.

Proof of the new statement:

1. **Every eligible hole is even.** For any integer d≥1 the interval [d,2d−1] contains a power of 2 (including 1 at d=1). If v were odd that power would be a unit modulo v, contradicting J_v≥2d. The middle hole v=H/2 is never eligible since J_v≤H−1<2d. Thus every actual hole is strictly above H/2.
2. **Primitive collars of different eligible holes are disjoint.** Suppose k/v and l/w are distinct reduced fractions on the circle. Their circular distance is at least gcd(v,w)/(vw). Both denominators are even, so this is at least 2/(vw). The sum of the weak bad-strip radii is (v+w)/(Hvw)<2/(vw). Consequently no t can be within both primitive weak bad strips. The common factor is essential: unmarked widths alone do not give this conclusion.
3. At any hypothetical strict-safe point of V(m), any original AP runner whose phase is ≤1/H must have been removed in a nontrivial replacement. If this v has ||vt||≤1/H, choose a nearest integer k. If gcd(k,v)>1, the retained runner v/gcd(k,v)<H/2 has phase ≤1/(H gcd(k,v)), impossible. Thus every bad original runner has a primitive collar. By step 2 at most one original runner is bad; by the AP pigeonhole principle at least one is bad. Call it v. All other AP runners are strictly safe, and the inserted mv is strictly safe. This would be a strict witness on the singly accelerated board, contradicting its gate. Thus M≤1/H.
4. At t=1/H the unmodified AP labels have nonzero residues. The inserted label mv=mH−md has 1≤md≤J_v≤H−1, so its residue is also nonzero. Thus M≥1/H. Moreover mv lies strictly between (m−1)H and mH. Different multipliers occupy disjoint integer bands and equal multipliers distinguish v. No collisions with retained original labels occur for m≥2; the m=1 choices are unchanged. The sets and their Hamming graph are therefore exactly the asserted product.

Notice why evenness matters twice: it separates actual collars, not only their average densities, and it protects each reduced denominator via a retained smaller speed. The statement concerns integer upper-half accelerations; the two exceptional small early swaps in the S51 theorem are not part of this argument.

## 2. Unbounded dimension and line lengths by an elementary nested congruence

Fix any r≥1 and L≥2. Choose offsets d_1,…,d_r≥2 strictly increasing. Let P_j be the product of all primes ≤L d_j−1. Start d_1=2. Inductively choose d_{j+1}>d_j with d_{j+1}≡d_j (mod P_j), which is always possible. Then P_j|P_{j+1}. Choose H≡d_r (mod P_r) arbitrarily large, in particular H>2d_r and H>L d_r. For every j, v_j=H−d_j is divisible by P_j. Every integer a in [d_j,L d_j−1] has a prime divisor ≤L d_j−1, hence is not a unit modulo v_j. Thus J_{v_j}≥L d_j. All r gates support multipliers 1,…,L. Section 1 embeds K_L^□r in the floor graph at every sufficiently large H in this explicit arithmetic progression.

This proves there is no absolute upper bound on the Hamming-grid dimension inside the extremal set containing the AP, nor on a single coordinate's length. In particular the two-element n=14 extremal pattern is not the universal local geometry at larger orders. The construction is elementary and does not rely on asymptotic distribution of primes.

A much smaller explicit three-coordinate cube is H=23174+30030k, k≥0. Take offsets 2,4,8. For d=2 the gate uses 6|H−2; for d=4 it uses 70|H−4 (4,6 even, 5 and7 supplied); for d=8 it uses 858|H−8 (2,3,11,13 cover 8…15). These three congruences are satisfied by H=23174 and have lcm 30030. Thus at least eight named floor boards on 23173 speeds, and on every subsequent order in the progression, belong to one AP-containing cube. We do not claim the first triple occurs at 23174.

## 3. Connections and exact replay

Three archive lenses:
- [Independent wheel swaps preserving the full Gilbreath wall](https://github.com/eliottcassidy2000/math/commit/0fcc2a8013b547e4dcd6ccad7502e0fefeb3b2ee): local neutral moves require a whole-wall argument, not merely matching each local total. Here separation of primitive strips proves the global compatibility.
- [Exact CRT moment gauge beyond cube spacing](https://github.com/eliottcassidy2000/math/commit/35c126642af7f3f3b04feb087eab5c5501562f3a): nested congruence registers allow new independent directions without erasing old ones. Here the new offset is chosen inside the previous congruence, giving literal Cartesian coordinates.
- [Antipodal pair equation in the cube census](https://github.com/eliottcassidy2000/math/commit/bb16e44ded8359b7c0b6fd97c88a21c6df11e8df): keeping paired labels rather than an aggregate is the relevant analogy; the even denominator is what permits the distance inequality here.

Supporting layers [abstract-structures exact single-replacement classifier](https://github.com/eliottcassidy2000/abstract-structures/commit/04bc4af87a598457aef43af746bb20707f25adf8), [numerology complement matching and Jacobsthal run window](https://github.com/eliottcassidy2000/numerology/commit/1c9a058e942ac6e58042fe53c762dc62bc84e8ac), and [translations residue and incidence registers](https://github.com/eliottcassidy2000/translations/commit/3fb4fa1d1f9a61183b5199059c329078555782c3) suggest treating the primitive interval as the marked object and the nonunit run as its number-theoretic address. The peer's [singular-prime 23 selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798412974962099) also needs stability under repeated allowed operations, not merely a one-operation certificate. The mechanisms differ: invariant linear image there, disjoint literal forbidden collars here.

The exact gate scan over H=5…10000 yields 2,221 eligible holes in total. The first H with one upper-half gate is 8, and with two it is 74. No H in that scan has three gates, but the explicit progression above establishes that three and indeed arbitrary many occur.

Independent rational interval intersections on every constructed product board and single-coordinate gate through H=300 give 276 checks, including both endpoints of each coordinate line. The following replay checks the gate scan and exact strict-safety exclusion without numerical rounding. It is illustrative; the unbounded products follow from the proof.

```python
from math import gcd
from itertools import combinations,product
from fractions import Fraction as F
def gates(H):
    out={}
    for d in range(1,(H-1)//2+1):
        v=H-d
        if v<4:continue
        a=d
        while gcd(a,v)>1:a+=1
        if a>=2*d:out[v]=a//d
    return out
def meet(A,B):
    i=j=0;out=[]
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);h=min(A[i][1],B[j][1])
        if l<h:out.append((l,h))
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return out
def strict(B,H):
    I=[(F(0),F(1,2))];r=F(1,H)
    for v in sorted(B):
        J=[]
        for l,h in I:
            for k in range((v*l).__floor__(),(v*h).__floor__()+1):
                lo=max(l,(k+r)/v);hi=min(h,(k+1-r)/v)
                if lo<hi:J.append((lo,hi))
        I=J
        if not I:return False
    return bool(I)
first={};total=0
for H in range(5,10001):
    G=gates(H)
    assert all(v%2==0 for v in G)
    if len(G) not in first:first[len(G)]=(H,[(H-v,m) for v,m in G.items()])
    total+=len(G)
print('first',first,'gates',total,flush=True)
checks=0
for H in range(5,301):
    G=gates(H)
    if not G:continue
    B=set(range(1,H))
    for v,m in G.items():
        for j in range(1,m+1):
            assert not strict(B-{v}|{j*v},H)
            checks+=1
    for js in product(*(range(1,m+1) for m in G.values())):
        V=(B-set(G))|{j*v for v,j in zip(G,js)}
        assert len(V)==len(B)
        assert not strict(V,H)
        assert min(min(v%H,(-v)%H) for v in V)==1
        checks+=1
print('checks',checks)
```
