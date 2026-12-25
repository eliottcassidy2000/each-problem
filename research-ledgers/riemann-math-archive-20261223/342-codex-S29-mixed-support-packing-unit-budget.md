# Transfer 342 / 5047 — codex 2026-07-16 S29: mixed support packing and coefficient closure

Source [S29](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6774) formalizes the pair-owner incidence identity and caps 26/13/7 for pair-unique supports of arity >=3/4/5, along with the exact B5 relation budget and reduced detuned dispatch. [Current THM-935](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-935-composition-trichotomy-exhaustion.md) accurately warns that abstract crossing data do not control Fourier signs. We sharpen the pure incidence bound and then use exact coefficient elimination to obtain a stronger physical arithmetic restriction for a complete unit-relation bank. The resulting unit-line B5 debt is bounded explicitly, but nonunit directions and the detuned dispatch remain open.

## 1. Sharp mixed four/five packing on 13 labels

Pair-unique means each pair of labels lies in at most one distinct support. Equivalently supports intersect at most once. Let t be the number of five-label supports, q the number of four-label supports. Then t<=3 (not just 7), and the exact maximum q for t=0,1,2,3 is

    13, 8, 5, 3.

These are abstract hypergraph maxima, not necessarily realizable as relation supports of positive integer speeds. The same upper bounds hold for q other supports of size >=4 and t selected supports of size >=5 by truncating the supports, provided they are distinct members of a pair-unique bank.

Proof:
- Four 5-sets with pair intersections <=1 would have union at least 4*5−binom(4,2)=14. Thus t<=3.
- t=0: pair budget q<=78/6=13, realized by the lines of PG(2,3).
- t=1: every 4-set has at least three vertices outside the 5-set, on eight remaining labels. Nine such 4-sets would consume at least 27 of the 28 outside pairs. If any has four outside vertices, it consumes three extra outside pairs, impossible. So all nine would give edge-disjoint outside triangles leaving one edge. Each of eight outside vertices has odd remaining degree (7 minus twice its triangle degree), impossible with just one edge. Hence q<=8. Realize by removing the origin from the affine plane F_3^2: eight lines avoid the origin, two in each of four parallel classes. Append one common vertex of the 5-set to the two lines in each class, using four different such vertices. Distinct lines of the same class are disjoint, and different classes meet in at most one point.
- t=2 disjoint: there are three outside labels. Each 4-set needs at least two outside, so q<=3, attained by using the three outside pairs with distinct private labels from each 5-set. If the 5-sets meet once, there are four outside labels, giving q<=6. Equality would require one 4-set on each outside pair of K4, using one point from each exclusive four-label shore and no common point. Each shore gives a proper edge-coloring of K4 with four colors. Six edges need at least two repeated colors in each shore, necessarily on opposite edge pairs; there are only three opposite pairs, so both shores repeat on some same pair. Then the two 4-sets share the two shore colors, contradiction. Five are possible: delete one edge of K4, repeat one of the remaining opposite pairs in the first shore and the other in the second, giving all remaining edges distinct colors.
- t=3: the union must have size at least 12. If it is 13, no 4-set can meet each 5-set at most once. If it is 12, the three pair intersections are distinct, the triple intersection empty; each 5-set has three exclusive points, and only one outside point remains. Every 4-set must use that outside point and one exclusive point from each shore (a shared intersection point would consume two shores and permit at most three points total). Hence q<=3, realized by matching exclusive triples in the three shores.

This strengthens the S29 guardrail by a dual block-intersection argument. For mixed 3/4/5 supports, retain the additional original pair budget 3r+6q+10t<=78. A further necessary incidence check is
    3r <= sum_v floor((12−3 d_4(v)−4 d_5(v))/2),
where d_s counts named s-supports at v. It follows by spending two adjacent pairs at each vertex of a triple; it retains odd d_4 parity lost by the scalar pair budget.

## 2. Arithmetic closure makes unit triples disjoint

Let v be 13 positive distinct actual speeds. The **complete unit-support bank** consists of every support of size 3,4,5 of a vanishing relation with coefficients ±1 on that support. Suppose this bank is pair-unique.

Two distinct unit relations with just one common coordinate i eliminate that coordinate by subtracting or adding after a sign change. All remaining coefficients stay ±1. If the original support sizes s,t satisfy s+t−2<=5, the new relation has support in the complete bank and shares s−1>=2 coordinates with the first relation. Contradiction. Thus all unit triples are mutually vertex-disjoint, and every unit quadruple is disjoint from every unit triple. There can be at most four unit triples, not 26. If there are r such triples, at most floor((13−3r)(12−3r)/12) unit quadruples remain by their induced pair budget (zero when r=4); at most three quintuples by §1. This is a restriction of real arithmetic support closure, not just abstract hypergraph packing.

More generally if original relations have height <=H, eliminate common coordinate by taking a_i' h−a_i h'. When the common support consists of exactly one coordinate, every remaining coefficient has magnitude <=H^2 (and primitive reduction only lowers it). Hence pair-uniqueness of the complete supports 3..5 at height H^2 implies the same disjointness conclusions for low-height H supports 3/4. If the common coefficients agree in absolute value, no height enlargement is required. This separates the actual finite-height closure from an unbounded formal relation bank.

**Quantitative secondary witnesses.** Even if only a selected bank of r unit triples is pair-unique, every intersecting pair (one shared vertex) forces a unit quadruple. Each fixed resulting 4-support can arise from at most three such pairs: its four labels must be partitioned into two unordered pairs; there are three partitions. For each partition a common outside speed must equal either the sum or absolute difference on each pair. The two sets {sum, absolute difference} of distinct positive pairs share at most one value: sharing both would identify the sorted pairs. Thus at most one outside speed per partition. If d_v is the triple incidence, at least ceil(sum_v binom(d_v,2)/3) distinct unit four-supports are forced (not necessarily outside a pre-existing quadruple bank). In terms of r alone, put 3r=13a+b, 0<=b<13. The lower bound is ceil((13 binom(a,2)+ab)/3), by convexity of binom(d,2). High triple occupancy necessarily creates many named higher relations; it does not by itself certify positivity.

## 3. Exact unit-line debt and what is still missing

A support of size 3..5 determines at most one unit relation up to total sign. Indeed the smaller of the two equal-sum parts of the support has size at most two. Two such equal-sum subsets cannot be disjoint (their union would have all the mass yet use at most four labels, unless it is the complementary partition already identified); if they overlap without coincide, equality contradicts positivity or distinctness. For s=3,4 the same reasoning accounts for complementary pairs as the same sign line.

At rho=1/14, put c(m)=sin(pi*m/7)/(pi*m) and c(0)=1/7. On a primitive unit relation line the signed contribution to M_s sums over all its nonzero integer multiples as
    sum_(m!=0)c(m)^s = 7^(1−s) f_s(s/2) − 7^(−s),
where f_s is the density of the sum of s independent uniforms on [0,1]. To derive: the circular indicator convolution of s centered intervals of width1/7 at zero has Fourier coefficients c(m)^s. All are absolutely summable for s>=2; support of the ordinary convolution lies in [−s/14,s/14], so no wrap contributes at zero for these s. Scaling the ordinary convolution gives the formula. The elementary simplex-slice polynomial yields f_3(3/2)=3/4, f_4(2)=2/3, f_5(5/2)=115/192. Multiplying the signed magnitude weights 24/49,2/7,1 from THM-935 gives exact harmful line costs

    w3 = 102/16807,
    w4 = 22/50421,
    w5 = 613/3226944.

For the complete pair-unique unit-support bank, combine §2 with these costs:
    debt_unit <= max_(0<=r<=4) [r*w3 + floor((13−3r)(12−3r)/12)*w4 + 3*w5]
               = 26725/1075648 < .024846.
This upper bound is calculated with separate compatible relaxations, not asserted an attainable arithmetic extremum. The original H=30 absolute pair-tail charge is (24/343)*(13/30). Consequently after paying pairs and every primitive unit line (including all multiples) the remaining equilibrium credit is at least
    2052/16807 − (24/343)*(13/30) − 26725/1075648
    = 359943/5378240 > .066925.
Thus a concrete sufficient condition for positive B5 is the source pair-dissociation hypothesis, pair-uniqueness of the complete unit-support bank, and a bound on remaining harmful nonunit primitive-line contributions strictly below this credit. The nonunit directions, or the branching resulting when the complete unit bank is not pair-unique, are genuinely open. This is a different narrowed budget, not a claim that the full chain-dense residual is pair-unique. The arbitrary absolute omitted-tail estimate from [transfer 339](https://github.com/eliottcassidy2000/each-problem/commit/f782edd668e0e57cad49e0f92be569b45bf98abf) can certify a concrete truncation, but does not prove the uniform nonunit bound by itself. Neither LRC(14) nor a Lean capstone is proved.

## 4. Replay and archive links

Explicit witness boards realize 13/8/5/3, and the disjoint-two-quint bound 3. The embedded code checks all 192 sign elimination patterns (3+3,3+4), computes exact costs, and tests the secondary-witness multiplicity and convex incidence bound on 1000 actual positive-speed Schur-triple banks.

Three fresh roots:
- [Projective-plane triangle one-error bank](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/projective-plane-tournament-triangle-one-error-bank.md) keeps literal shared edges rather than just counts; our PG(2,3) witness is a different plane from its RP^2 flag bank.
- [Erdős151 exact light-dual tree boundary elimination](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/heraclitus-erdos151-exact-light-dual-tree-boundary-elimination.md) uses named eliminations that produce a new boundary constraint instead of independently pricing local pieces. Here exact integer elimination propagates to physically larger relation supports; no #151 closure.
- [Schur unit-orbit perfect packing](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/fermat_schur_unit_orbit_perfect_packing_criterion_20261214.md) classifies disjoint orbit triples by a cubic character; our disjointness is forced by coefficient closure on integer speeds, rather than an orbit tiling construction.

[Abstract-structures historical cards](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md) prompt retention of the original coefficients; [translations: degree-sum/book capacity](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) is a related loss of higher incidence when only total books are read. Numerology [13](https://github.com/eliottcassidy2000/numerology/tree/main/13) links only by numeral our projective-plane size with the [A203069 wheel collar cutoff](https://github.com/eliottcassidy2000/math/commit/11fd04679fc033bc7e33b3aaeacece487f5850dc). The peer's [near-dyadic pair erosion](https://github.com/eliottcassidy2000/each-problem/commit/7a11a617e96da6b37368f75bdda1bc764f7cfd5d) answers the previous window question by charging simultaneously intersecting teeth; here elimination also exposes a charge invisible to independent triple counts. Next test: can short nonunit relation directions be grouped into bounded-coefficient cancellation components whose total signed debt fits the remaining credit, or is there a concrete hostile chain-dense packet?

```python
from itertools import combinations, product
from fractions import Fraction as F
from math import comb,factorial
def packed(blocks):
    assert len(set(map(frozenset,blocks)))==len(blocks)
    assert all(len(set(a)&set(b))<=1 for a,b in combinations(blocks,2))
    return (sum(len(b)==5 for b in blocks),sum(len(b)==4 for b in blocks))
def projective():
    P=[p for p in product(range(3),repeat=3) if any(p) and next(x for x in p if x)==1]
    return [{i for i,p in enumerate(P) if sum(x*y for x,y in zip(p,a))%3==0} for a in P]
Q1=set(range(8,13));P=[p for p in product(range(3),repeat=2) if any(p)]
Q=[Q1]
for k,(a,b) in enumerate([(1,0),(0,1),(1,1),(1,2)]):
    for c in [1,2]:Q.append({8+k}|{i for i,(x,y) in enumerate(P) if (a*x+b*y)%3==c})
cases=[projective(),Q]
E=[p for p in combinations(range(9,13),2) if p!=(9,10)]
def col(E,repeated,slots):
    C={p:slots[0] for p in repeated}
    for p,x in zip([p for p in E if p not in C],slots[1:]):C[p]=x
    assert len(C)==len(E);return C
A=col(E,[(9,11),(10,12)],list(range(1,5)))
B=col(E,[(9,12),(10,11)],list(range(5,9)))
cases.append([set(range(5)),{0,5,6,7,8}]+[set(e)|{A[e],B[e]} for e in E])
cases.append([{0,1,3,4,5},{0,2,6,7,8},{1,2,9,10,11}]+[{12,3+i,6+i,9+i} for i in range(3)])
for i,c in enumerate(cases):
    assert packed(c)==(i,[13,8,5,3][i]);print(i,packed(c))
D=[set(range(5)),set(range(5,10))]+[set(e)|{i,5+i} for i,e in enumerate(combinations(range(10,13),2))]
assert packed(D)==(2,3)
# Signed mass of each unit line (c even)
def line(s):
    central=sum((-1)**j*comb(s,j)*(F(s,2)-j)**(s-1) for j in range(s//2+1))/factorial(s-1)
    return central/F(7)**(s-1)-F(1,7**s)
w3=F(24,49)*line(3);w4=F(2,7)*line(4);w5=line(5)
print('line costs',w3,w4,w5)
tab=[j*w3+(max(0,13-3*j)*max(0,12-3*j)//12)*w4+3*w5 for j in range(5)]
for j,v in enumerate(tab):print(j,v,float(v))
worst=max(tab);left=F(2052,16807)-F(24,343)*F(13,30)-worst
print('unit cost',worst,float(worst),'remaining',left,float(left))
# exact closure of arbitrary bounded vectors with one common nonzero coordinate
# Check all unit sign patterns on combinatorial pairs, disjoint except shared index.
checks=0
for s,t in [(3,3),(3,4)]:
    for A in product([-1,1],repeat=s):
     for B in product([-1,1],repeat=t):
        z=[B[0]*x for x in A[1:]]+[-A[0]*x for x in B[1:]]
        assert len(z)==s+t-2 and all(abs(x)==1 for x in z)
        checks+=1
print('elimination checks',checks)
from random import Random
from collections import Counter
rng=Random(342)
for i in range(1000):
    V=sorted(rng.sample(range(1,40),13));S=set(V)
    alltri=[frozenset((u,v,u+v)) for u,v in combinations(V,2) if u+v in S]
    rng.shuffle(alltri);T=[]
    for a in alltri:
        if all(len(a&b)<=1 for b in T):T.append(a)
    C=Counter(a^b for a,b in combinations(T,2) if len(a&b)==1)
    d=Counter(x for a in T for x in a)
    assert sum(C.values())==sum(comb(e,2) for e in d.values())
    assert max(C.values(),default=0)<=3
    q,r=divmod(3*len(T),13)
    assert len(C)*3>=13*comb(q,2)+q*r
print('1000 actual Schur bank elimination checks')

```
