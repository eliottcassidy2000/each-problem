# Synchronized pairs: one-resolution reciprocal path budgets round with a one-unit loss; two-dimensional grid obstruction

2026-12-24. Extension of the user-supplied Synchronized pairs paper, printed pp38–44, §§13.4–16.2. Read the finite replacement threshold enumeration (427/428), filling lemma, restricted supplier sets and reciprocal path budget (14.1), exact single-path minimum, split identity (14.6), continuous prescribed-visit dual (15.1), integer class-packing formula (15.3), recalculation and beginning of numerical path-budget example (16.1). The following directly addresses the gap between the continuous allocation theorem and integer units; it does not assume the path budgets for the genuine proportional weights. No private source file is republished.

## Exact simultaneous rounding for one refined laminar hierarchy

Let the finite support S be a subset of starting integers. Its original groups G form a laminar rooted tree with *integer* upper capacities. Let p be any nonnegative real feasible mass. Fix a bit depth k, and let the second family comprise every nonempty E=G∩{x≡r mod 2^k}, for all groups and residues. These sets form a second laminar family: disjoint groups cannot overlap, and nested groups with the same residue are nested; different residues are disjoint. More generally choose one depth k(G) per group, monotone nondecreasing down the group tree. Then whenever G'⊂G, every finer congruence class inside G' is contained in, or disjoint from, every coarser class of G. Again the family is laminar. Add root and singleton leaves to both hierarchies.

**Theorem.** There exists a nonnegative integer allocation P obeying every original upper capacity such that for *every* group in either hierarchy,
[
 \lfloor p(E)\rfloor≤P(E)≤\lceil p(E)\rceil .
]
In particular total mass can be held exactly if integral (and rounded up if not). Every leaf of real mass at least one stays positive, and no zero-mass leaf is activated.

Proof: send flow down the first rooted tree, across one leaf-to-same-leaf edge for each physical integer, and up the second tree. Each edge bounding a node E has lower and upper bounds floor p(E) and ceil p(E); this upper bound is at most the original integer cap on original-tree edges. Bound the cross edges by the floor and ceiling of the leaf masses. Connect the exit root to the inlet root by a return edge with the total-mass bounds. The given fractional allocation is itself a feasible circulation. Integer lower-bound reduction and integral max flow give an integer circulation; maximizing the return-edge flow yields an integer maximum at least the previous real total, so its value is the ceiling. Cross edge flows give P; conservation makes them sum exactly to all node-edge flows. This is one simultaneous allocation, rather than the separate maximizing allocations used for each individual test.

Whenever every supplier set of a required path has real mass at least b>1, each rounded denominator is at least (1−1/b) times its previous value. Thus all the reciprocal bounds at this one resolution hold with L multiplied by b/(b−1). The sharper individual factor is max_E p(E)/floor p(E) over the denominators. This is independent of the number of leaves within a group. If the real support was already ≥1 per positive leaf, it survives exactly; otherwise constraints on retained positive leaves still hold, though the entire original support may not survive. One can also scale all rational capacities and mass by B, making the relative rounding loss O(1/B) when original denominator minima are bounded below; this changes the integer unit and is not a proof for a fixed budget. Disjoint assignment families in (15.1) would add constraints not handled here.

## Five-corner obstruction to merely combining all bit depths

Two individually laminar coordinate trees do not make their full rectangle family integrally roundable to nearest integers. Use a 4×4 grid, with both axes the two-depth dyadic interval hierarchy (the second coordinate is the reversed low-bit address). Keep five points
A=(1,1), B=(1,2), C=(3,3), D=(0,3), E=(3,0),
each of real mass 1/2. The following rectangles have total mass exactly one and contain precisely the designated pairs:
* AB: row 1, all columns;
* BD: rows 0,…,1, columns 2,…,3;
* DC: all rows, column 3;
* CE: row 3, all columns;
* EA: all rows, columns 0,…,1.

Nearest-integer rounding would force P_A+P_B=P_B+P_D=P_D+P_C=P_C+P_E=P_E+P_A=1, an odd 5-cycle forcing every weight 1/2. No integer allocation, even with generous **integer** original group upper capacities, satisfies these specified nearest-integer equations. This obstruction is minimal in the class of half-mass, exact-pair certificates: an odd cycle of length three cannot occur, because in a single laminar axis at most one of the three pairwise minimal containing clusters excludes the third point; two axes therefore cannot produce all three isolated pair rectangles. The next odd cycle is five. The witness is an abstract group-tree × residue-family incidence bank, not claimed realized by actual Collatz paths or by the paper's numerical example.

Thus a fixed-resolution integer relaxation with controlled slack is valid. At multiple depths the one-unit rounding rule itself can fail, even before reciprocal costs are imposed. The remaining task is to characterize actual synchronized Collatz merger-group/residue incidence that forbids or realizes these odd-cycle certificates.

## Archive crosswalk

* [Nemenyi's seeded Ferrers restoration](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/nemenyi_project11_seeded_ferrers_repair_two_three_stride_boundary_20261215.md) reduces two seeded laminar families to integral flow; here the two trees carry full masses with lower/upper interval rounding, not a selected-edge cover.
* [Petersen odd-orbit matching rounding](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/petersen_higher_cover_odd_orbit_rounding_20261211.md) detects a fractional loss on an odd cycle, here on supplier-set equalities rather than edges of a matching cover.
* [Catalan shared-chart actual rounding](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/gauss_erdos600_catalan_shared_rounding_perfect_matching_budget_20261213.md) distinguishes the actual mass configuration from an aggregate residue tariff.

The [Ramanujan nonabsorbing relative-gate route](https://github.com/eliottcassidy2000/math/blob/c9e00274a8976c24b146286856780b515ac03da2/research/ramanujan-collatz-nested-minus-basin-gates-third-cycle-and-loop-fence.md) likewise requires simultaneous physical coordinates rather than separate valid marginal histories. That is a different obstruction, but is a reason to track actual incidence and not just aggregate totals.

## Reproducible finite replay

The following 3,000 fixed-resolution controls and exact five-point obstruction ran with integer arithmetic (fractional weights in tenths); the general circulation proof is independent of these tests.

```python
from itertools import product
from random import Random
rng=Random(42)
points=[(a,b) for a in range(4) for b in range(4)]
def family(S,k):
    groups=[frozenset(i for i,(a,b) in enumerate(S) if a//size==A)
       for size in (1,2,4) for A in range(4//size)]
    groups += [frozenset(i for i,(a,b) in enumerate(S) if a//size==A and b//k==B)
       for size in (1,2,4) for A in range(4//size) for B in range(4//k)]
    groups += [frozenset([i]) for i in range(len(S))]
    return set(groups)-{frozenset()}
def valid(v,w,sets):
    return all(sum(w[i] for i in R)// 10 <= sum(v[i] for i in R) <= (sum(w[i] for i in R)+9)//10 for R in sets)
count=0
for _ in range(1000):
    S=rng.sample(points,rng.randint(1,8))
    w=[rng.randrange(1,10) for _ in S]
    for k in (1,2,4):
        assert any(valid(v,w,family(S,k)) for v in product((0,1),repeat=len(S)))
        count+=1
S=[(1,1),(1,2),(3,3),(0,3),(3,0)]
w=[5]*5
assert not any(valid(v,w,set.union(*(family(S,k) for k in (1,2,4)))) for v in product((0,1),repeat=5))
print(count)
```
