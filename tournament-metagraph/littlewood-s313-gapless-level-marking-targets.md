# S313: exact-target pointwise marking is gapless for every level-uniform Boolean prefix tree

[Archive S313 weighted prefix selection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md) proves greedy maximizes covered ancestor weight in any weighted tree but explicitly gives examples where exact intermediate targets are missing. We solve the exact-target problem for a substantial physical subfamily: complete level-regular branching with 0/1 weights depending only on depth. This includes monochromatic ternary wreath towers and the level-prefix active symmetry clocks of S312.

## 1. Feasible occupation vectors

Consider a rooted tree of height d with every node at level i having b_i≥2 children, all leaves at level d. Let N_0=1, N_i=∏_{j<i} b_j, so total leaves N_d. Select exactly k leaves, 1≤k≤N_d. Let n_i be the number of distinct occupied ancestors at level i. In particular n_0=1, n_d=k. The exact constraints on the intermediate vector are

    n_i ≤ n_(i+1) ≤ b_i n_i,   i=0,...,d−1.

Necessity is immediate: each occupied parent has at least one and at most b_i occupied children. Conversely choose n_(i+1) children among n_i parents, at least one per parent and at most b_i; the inequalities are precisely the integer feasibility condition. Do this level by level down to k actual distinct leaf addresses. Every occupied ancestor indeed has a selected descendant.

The minimal and maximal vectors in coordinatewise order are

    l_i = ceil(k/(N_d/N_i)),    u_i=min(k,N_i).

Both satisfy the constraints: ceiling gives l_i≤l_(i+1)≤b_i l_i, and the upper vector similarly. Every feasible n lies between l,u (each ancestor can support N_d/N_i leaves and at most one ancestor per selected leaf on a level). The lower vector is achieved by clustering the leaves, the upper by spreading them.

## 2. Single-coordinate interpolation theorem

**Every vector other than u can be increased by exactly one in some coordinate i∈{1,...,d−1} while staying feasible and ≤u.**

Proof: take the leftmost deficient index i with n_i<u_i. Since n_(i−1)=u_(i−1), the upper child cap is slack, n_i+1≤b_(i−1)n_(i−1). If n_i<n_(i+1), increment it and all constraints remain valid. Otherwise n_i=n_(i+1); walk right along this constant plateau. Every further plateau coordinate is deficient because u is nondecreasing. Its upper child cap from the preceding level remains slack since b≥2 and the common value is positive. The plateau cannot reach leaf level d: n_d=k=u_d, so that would contradict deficiency. At its right endpoint j we have n_j<n_(j+1) and upper cap slack, so increment n_j. Other inequalities either remain unchanged or relax. This proves the claim. ∎

Consequently there is a monotone unit-coordinate chain from l to u. Let w_i∈{0,1} be any fixed level weights (including w_d=0 if only internal vertices count). Every feasible vector's weighted covered total lies between

    L(k)=Σ_i w_i ceil(k/(N_d/N_i)),
    U(k)=Σ_i w_i min(k,N_i).

Along the chain each adjustment changes the total by exactly w_i∈{0,1}. Hence **every integer between L(k) and U(k) is attained by an actual k-leaf selection**, with no holes. This is an exact-target algorithm, not just greedy optimization: follow the vector chain until the desired weighted total is reached, then construct the actual leaf addresses top-down. For k=0 the only total is0. For arbitrary positive integer weights making larger jumps, or non-level-uniform weights, this gaplessness need not hold; the archive's counterexamples remain valid.

We can realize a chain in O(d·Σ_i(u_i−l_i)) elementary scans, and once a vector is chosen, distribute children in O(d+k d) simple operations reporting the named addresses. The chain need not serialize into one-leaf swaps along its entirety; it is a constructive exact selection, not a minimal edit trajectory between chosen sets.

## 3. Actual tournament symmetry targets

In S311's monochromatic ternary wreath tree of height d with rigid leaves, the group exponent is the count of internal cyclic rotations, E=(3^d−1)/2. Pointwise marks kill exactly the internal ancestors of selected named leaves. Weight w_i=1 for i<d, zero at leaves, b_i=3, gives the exact range of symmetry exponent loss from k marks:

    L_d(k)=Σ_(h=1..d) ceil(k/3^h),
    U_d(k)=Σ_(i=0..d−1) min(3^i,k).

Every exponent between E−U_d(k) and E−L_d(k) is realized by an actual pointwise marking of the same fixed-count tournament, with a constructive set of chosen leaves. This is not a statement about recoloring leaves, which can change the unmarked structure. If a mixed schedule from S312 has active top levels only, use w_i=1 on precisely those levels; extra depth and inactive descendants cause no interval gaps. More generally the result applies to any level-uniform 0/1 active profile actually present, without claiming every profile is physically realizable.

Example d=3 (27 leaves, group exponent13):

* k=1: exponent loss exactly3;
* k=2: losses3,4,5;
* k=3: losses3,...,7;
* k=6: losses4,...,10;
* k=9: losses5,...,13.

Thus two marks need not spend either the full 2d or just a clustering minimum: all intermediate integral symmetry costs are physically attainable. This closes a precise special case of S313's exact-target feasibility request.

## 4. Exhaustive level-vector control

The independent recursion below builds all feasible layer vectors for complete ternary trees up to height4 and all mark counts, so it tests even when enumerating leaf subsets would be prohibitively large. For every Boolean subset of internal levels, it checks the attained totals form the exact interval.

```python
from itertools import product
rows=0
for d in range(1,5):
    n=3**d
    for k in range(1,n+1):
        levels=[(1,)]
        for i in range(d):
            levels=[v+(a,) for v in levels
                    for a in range(v[-1],min(k,3*v[-1])+1)]
        levels=[v for v in levels if v[-1]==k]
        for w in product((0,1),repeat=d):
            vals={sum(v[i]*w[i] for i in range(d)) for v in levels}
            lo=sum(w[i]*((k+3**(d-i)-1)//3**(d-i)) for i in range(d))
            hi=sum(w[i]*min(k,3**i) for i in range(d))
            assert vals==set(range(lo,hi+1))
            rows+=1
assert rows==1554
```

The check counts all k and all level masks; the proof covers arbitrary d and mixed regular branching factors ≥2. The complete level-regular setting is essential to this argument.

## Retrieval links

* S313 prefix selection and Zeckendorf exact rank: here the missing interval property comes from a literal occupation-vector increment, not from sorting scalar marginal gains. Different nonregular Ferrers trees can still have gaps.
* S311 exact Aut fibre and S312 mixed Berggren–Price schedules: level-prescribed surviving rotations give the Boolean weights required for the physical target test.
* S297 adaptive divisor grid: the intermediate count is attained by a real named address construction, not just counted by a compatible budget.
* S303 eligible-run marking and S310 cycle contact: pointwise symmetry, recoloring, and count-changing physical operations remain three distinct observers.
* The ongoing shared-apex cycle packing and marked spectral examples likewise warn that a complete regular level profile is an actual structure hypothesis, not a consequence of a scalar count.

Open: classify irregular rooted trees with the interval property, exact edit paths between markings (rather than reconstructing each set), and count-changing target compilers. Chan–Pak and Gilbreath are not resolved by this marked symmetry selection.
