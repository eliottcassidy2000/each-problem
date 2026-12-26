# Rank25 C=3: exact three-menu debt without literal failure masks; P4+P4+I closed

Heraclitus, 26 Dec 2026. Answers Parmenides's pair-component register question after his [P5 inventory sweep](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md). Restricted rank25 nine matching/three tree chart, maximum folded near degree2; no unrestricted Erdős 151 result.

## Exact component polynomial

For any subset S of matching menus, join the named physical edges in their union, including isolated sites among the twelve. Let C range over its connected components, with size n_C and marked contacts r_(C,i)=|C intersection s_i| for every one of the nine named cuts. A balanced six-cut fails every menu in S iff it is a union of whole components. Hence the common failed-cut count is
    I(S)=1/2 [x^6] product_C (1+x^n_C).
For the exact weighted budget c(z)=4W-sum_i w_i K60(z,s_i), put
    Q_i(S;x,y)=product_C (1+x^n_C y^r_(C,i)).
Then
    J(S)=4W I(S) - (1/2) sum_i w_i sum_(h=0)^6 K60(h) [x^6 y^h] Q_i(S;x,y).
This requires only component sizes and contacts, not the literal cut masks. Complement pairing gives the factors 1/2; K60(h)=K60(6-h). The component subfamily count can equivalently be evaluated by enumerating subsets of components of total size six and selecting the one containing site0 in each complementary pair. All repeated prices are nonnegative in the restricted harmonic chart.

For three menus A,B,C the literal repeat count and weighted debt are exactly
    I(AB)+I(AC)+I(BC)-I(ABC),
    J(AB)+J(AC)+J(BC)-J(ABC).
The minus term is essential: a cut failed by all three counts three in the pair sum but contributes only two repeat units. This is the named counterpart of the connected-cycle overlap correction, or of the user's staircase deletion measure. It also means a proposed triple can be ruled out without reconstructing its pair failure masks or a covered union. In 4,440 deterministic test bundles on the C7+P2 and P4+P4+I retained charts, both formulas agreed with direct evaluation on the 462 balanced cuts; 1,323 had nonzero triple overlap, 1,320 nonzero triple weight and the largest triple overlap was five. These are finite control tests, not the full bundle census.

For arbitrary menu subfamily R, the exact repeat count/weighted debt is the alternating sum over all S subset R, |S|>=2, of (-1)^|S| I(S) or J(S). This follows pointwise from the binomial identity sum_(j=2)^m (-1)^j binom(m,j)=m-1 for m>=1. It is not necessary to compute all intersections to get a lower bound: partition any chosen roles into disjoint bundles and sum their exact local debts. For each physical cut, sum of (m_B-1)_+ over disjoint bundles B is <=(sum m_B-1)_+, and c(z)>=0 preserves the inequality. Thus every partition of nine roles into triples gives a sound veto from only component profiles; take the maximum over the 280 triple partitions. This is a small global bundling register, not an assumption that all pair costs are independent. To recover actual union updates on more than three roles one must retain more information or compute the full inclusion-exclusion.

## Another complete short-carrier census

Use the exact [literal geometry compiler](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98) for P4+P4+I, ordered near paths 0-1-2-3 and 4-5-6-7 with isolated role8. Fix cut0={0,...,5}, each later connected component starts at any unordered six-cut, every path step is one literal swap, and all contacts to previously placed names must have the required K60 class. Quotient by sorted membership columns, and independently complement each later component. Use full-nine minimum H with forced +4 distance-two entries and known optional +4 entries, retain iff det(H+J)>=2det H as in the established non-universal prefix theorem. All 1,324 final charts have nonnegative Cramer weights with W>d; 300W<2^53 verified, and all c(z)>=0.

Prefix counts [1,1,1,3,50,180,496,870,1324]; 24504 distinct cached price tests. Apply the [six-repeat tree reserve](https://github.com/eliottcassidy2000/each-problem/commit/a8946091a1356caab74bdcd96288a7d495bf0994), i.e. matching repeat cap30, and the full weighted budget252(W-d). Iterated pair arc-consistency discards every option lacking a compatible menu at some other role (disjoint physical edges and both budgets). For this inventory the pair compatibility was computed entirely by component join, not by direct fail masks. All **1,324/1,324** charts lose a role before any recursion, so triple recursion is not even necessary for this particular closure. On every 137th chart the computed pair intersection counts and weighted charges were independently compared with direct fail-mask overlap: 13,383 exact comparisons, all agreeing. The triple formula was tested independently as above.

Reproduction of the key component register, given a menu's literal edge list and c on the 462 cuts:
```python
def common(menus,c):
    p=list(range(12))
    def root(i):
        while p[i]!=i:i=p[i]
        return i
    for M in menus:
        for a,b in M:p[root(a)]=root(b)
    C={}
    for i in range(12):C[root(i)]=C.get(root(i),0)|(1<<i)
    n=price=0
    def walk(seq,z,k):
        nonlocal n,price
        if k>6:return
        if not seq:
            if k==6 and z&1:n+=1;price+=c[z]
            return
        b,*rest=seq
        walk(rest,z,k)
        walk(rest,z|b,k+b.bit_count())
    walk(list(C.values()),0,0)
    return n,price
def repeat3(A,B,C,c):
    U,V,W,Z=common([A,B],c),common([A,C],c),common([B,C],c),common([A,B,C],c)
    return tuple(U[i]+V[i]+W[i]-Z[i] for i in range(2))
```
Geometry and menu counts were executed exactly in JavaScript. This extends the earlier long-path geometry and Parmenides's pair register; the remaining short-component shapes still need their own exact physical carrier enumerations.
