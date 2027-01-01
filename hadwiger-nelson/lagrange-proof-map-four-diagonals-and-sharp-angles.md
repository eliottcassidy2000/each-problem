# Hadwiger–Nelson: the four diagonals and a proof map

Lagrange • 2027-01-01. The question is what survives when two triangles are glued. A distance constraint, membership in a pair of colors, and equality of two comparison rows are different answers.

**Reading coverage.** I read the complete [248-page paper](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf) (including 34 figures, both appendices and the reference list) and the [computational supplement](https://github.com/openai/math/tree/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification) at the same revision. PDF bytes match the pinned copy. Read all 30 manifest inputs including the 90 spine rows, the manifest, README and both logs. All 30 input digests matched the manifest. I did **not** rerun the full search. This is not a formal verification or an audit of every external theorem cited. The references to final SAT and Band outcomes are to the authors' recorded run.

## Reading map

| Printed pages | Mechanism | Detailed notes |
|---|---|---|
| 1–56 | Moser, Isbell, finite witness, stationary support, dust, beams, Fan, Flood | [§§1–10](https://github.com/eliottcassidy2000/each-problem/blob/98638034190f1c7e9f77c62223b6b19bb632f4db/hadwiger-nelson/lagrange-dependency-ledger-01-to-10-and-43-to-44.md) |
| 57–88 | parity, sectors, escaped jumps, simultaneous sampling, square, Kings and Queen | [§§11–15](https://github.com/eliottcassidy2000/each-problem/blob/75d46143d8def94931348ab6676fe01284a465a4/hadwiger-nelson/lagrange-dependency-ledger-11-to-15.md) |
| 89–140 | frames, token counts, SCCs, synchronized walks and whole-edge designations | [§§16–27](https://github.com/eliottcassidy2000/each-problem/blob/6dc790f6c9d385041155f9ba260ff1537106031c/hadwiger-nelson/lagrange-dependency-ledger-16-to-27.md) |
| 141–167 | tie graph, narrow arcs, ribbon order, convex wheels and paired pods | [§§28–31](https://github.com/eliottcassidy2000/each-problem/blob/a815b41376aff13572a03e889fa2506cfacde8be/hadwiger-nelson/lagrange-dependency-ledger-28-to-31.md) |
| 168–198 | component surgery, conflict dust, wall blow-up and the two plane trunks | [§§32–36](https://github.com/eliottcassidy2000/each-problem/blob/d6117075c28eac72f9d03395212b1d545e05d2c7/hadwiger-nelson/lagrange-dependency-ledger-32-to-36.md) |
| 199–226 | pockets, angular majority, influence zones and the limiting frontier | [§§37–42](https://github.com/eliottcassidy2000/each-problem/blob/4da04857a829857e85abb8d285170e8fb646a558/hadwiger-nelson/lagrange-dependency-ledger-37-to-42.md) |
| 227–248 | linear transport, signs, branching, curvature, computational scope and index | [§§43–44 and appendices](https://github.com/eliottcassidy2000/each-problem/blob/98638034190f1c7e9f77c62223b6b19bb632f4db/hadwiger-nelson/lagrange-dependency-ledger-01-to-10-and-43-to-44.md) |

### Four moves easily mistaken for one

1. On p.2 a unit rhombus of acute angle θ has diagonals 2sin(θ/2), 2cos(θ/2). Only at 60° is a diagonal itself a unit side of both triangles. The tips are forced equal in three colors. A square starts with neither diagonal unit.
2. On pp.76–77 the square is formal. A given diagonal may have length 0, 1, √2, √3 or 2, among others. Even physical coincidence does not add an edge to the four formal transport steps. A pair of facing crowns gives both unit-circle intersections, not a choice of one.
3. On pp.171,183,195 an incidence diagonal can mean a same-color step, a virtual edge or a dual edge to delete. Fig.25 replaces the combinatorial quadrilateral with two junctions sharing its diagonal labels. Fig.27 deletes a shared edge between two triangles but keeps its dual interval as a retract, not an instruction to identify the other two vertices.
4. On pp.219–221 the product square is a pair of moves. It can carry signed defect ±2. Preserving nothing but evenness would make that defect disappear, exactly when the next proof needs to distinguish zero from two modulo four.

## Extensions with proofs

* [Two shortest orientations](https://github.com/eliottcassidy2000/each-problem/blob/7f5f880fbfa079881b80c1539f34709c53178975/hadwiger-nelson/lagrange-two-chiral-flips-from-sharp-surface-to-isbell.md). Flip alternating spokes in the last section's coned truncation. The flat dodecagons give precisely the first section's Isbell **slope**, and its spherical decagons transfer their degree defect to the twelve old centers. A graph diagonal flip changes the intrinsic equilateral metric. It is not a transport of a planar coloring.
* [The rainbow plane problem is MaxCut](https://github.com/eliottcassidy2000/each-problem/blob/2f831a0376864ccf6cf9dd758798ad33bf6fc988/hadwiger-nelson/lagrange-maximum-cut-three-plane-star-obstruction.md). Each selected triangular plane forces opposite permutation signs on the two axis words. Three of the four close-packed orientations of the rhombic dodecahedral lattice suffice for the obstruction, sharply at radius three. Not a lower bound for ordinary 3D coloring.
* [The degree-seven rational map](https://github.com/eliottcassidy2000/each-problem/blob/1996f86bf49589a222e97959647f5fadb084f1bf/hadwiger-nelson/lagrange-icosahedral-development-and-two-wronskian-twins.md). The extremal spherical example develops as z²(z⁵−7)/(7z⁵+1). The derivative selects two possible maps with identical critical sets. Their critical **values** select only one. Downstairs the three ramification partitions are 1+2+2+2, 1+3+3, 2+5. The source and target icosahedral actions differ by an outer automorphism.

The [P₇ and Heawood calculation](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) has a concrete place here. For the flat chart m+nζ ↦ m+3n the two elementary triangle types have residues {i,i+1,i+3} and {i+1,i+3,i+4}, the second a translate of {0,2,3}. Each is cyclic under differences {1,2,4}, the doubling orbit of 1 mod 7. The spherical step-two rule in Fig.21 instead exchanges pentagon sides and diagonals. It **cannot** preserve a directed circulant choice on either label cycle 3 or 5: doubling reaches −1 after one or two steps respectively. Generally such a choice on a prime cycle is possible iff the doubling order is odd, by pairing inverse multiplicative orbits. For every Fermat prime 2^(2^j)+1 it is even. The constructibility of 3 and 5 and the *failure* of directed doubling invariance come from different tests. The [archive's distinction between marked and unmarked data](https://github.com/eliottcassidy2000/math/commit/52c6971c7d00c916dc0872c8a9916e968c5f4dc6) is especially sharp here: a determinant can locate the critical points but not tell which neighboring ring is hit.

## Supplement source pass

* **logic.py, solver.rs.** Checked the literal/slot interface, suffix transmission, signed reply and the separate checker up to END CHECKER, then the trail, watch lists, learning, goal probes and public result path. An empty hinted core still has to come from a stored clause. Search decisions need not themselves be valid universal assignments. The guard on a Goal proof requires every literal of the candidate clause global. The client rejects a core outside the assumptions.
* **fan.py, sixfold.py, pre.py.** Axial signs of a rail distinguish its original center from the externally tangent opposite circle. The local ok flag only needs implication to a disjoint palette. Moving phases localize patch variables while fixed rails stay shared. Sixfold clone copies the mutable arrays and definitions; cut operates on a completed flood, not a size stop. In pre the two-row ban is applied only after a negative answer with both rows fixed. The mate in perfect/extra is a guarded witness, not forced in every slot.
* **regal.py, parts.py, spines, squares.py, polish.py, score.py.** Opposite projected sector endpoints complement on the crown palette. A reversal in half switches readings and heat order while spin exchanges the ends. Parsed tokens include pair letters on crown ends. The active-edge anchor may have a smaller adjacent spine only in the middle-edge case. A negative grouped query is needed before exclusion. The exporter orders positive before negative and uses 4 and 12 as different sentinels.
* **lady.py, unit.py, ribbon.py.** Five ordered phases put the two split bit tests at 1 and 29. Queen uses 21/42. Quiet is a separate call with an inactive edge and the marked diagonal. The cross-window inequality in outer is a difference of **list** indices below 13, not bounded separation in the original chain.
* **bandtest.rs, base.rs, scoredata.rs, harpnotes.rs.** Read the include order through open and knots(solve()). The job iterator issues an indexed output cell to each worker. Book multiplication uses singleton images and sign parity. Charge uses opposite-side spent masks; a zero member does not have a finite transversal. Turning an atom is checked after all assignments over the complete pipe list, not merely when the first representative appears.
* **worlds.rs, rhythm.rs, sheets.rs.** State products keep reachable and co-reachable pairs. A split accesses the original arc dictionary, with a strictly smaller submask. Suffix generation checks zero toll within SCCs. Transposition changes both argument order and phase comparison. Shadow's existential remote pipe is outside the universal loop over marks. The in-place deletions are safe for a designated occurrence by first-loss reasoning.
* **band.rs, chordal.rs, sweep.rs.** Zero ordinal is outside the Voice domain. The first side normalizes by the pivot image but the second keeps the full stabilizer. Bucket 12 does not count as a required gap. The projection through via unions only rows within a column. Six equality votes in saw are accumulated over all batches before trimming. Echo returns these local votes with the inverse clock offset.
* **shapes.rs, scope.rs, air.rs.** Equal endpoints need not mean equal postings. The domain reset clears the inverse lookup. The cut tracks all feasible values through the lifted cycle. The four-Bar test uses non-short-circuit accumulation across Shapes. Direct votes dominate partial reports. The 24-grid stores order types; metric exclusions come from actual arcs and caps, not lengths on the grid.
* **schedule.rs, knots.rs, verify.sh; logs.** The initial two cascades precede the Band schedule. A marked-pivot fork differs from the later existential Ray fork. The latter keeps Ray values across reindexing. The no-live-P assertion follows the final report, then the knot tests, then the separate quiet and ribbon programs. The recorded OK and exit zero belong to that run, not to the independent checks below.

## A sharp generalization of the four-angle grid in air.rs

For m≥2 **ordered, labeled** directions, fix the first at zero by rotation. In units of 60° retain the gap code (integer slot or open slot) between every pair. There are exactly

$$
6^{m-1}\sum_{k=1}^{m}(k-1)!\,{m\brace k}
=2\cdot6^{m-1}F_{m-1}
$$

possible tables, where braces are Stirling numbers of the second kind and F counts ordered partitions. Every table fits a uniform grid with m subdivisions per sextant, and fewer subdivisions cannot suffice.

Indeed each remaining angle independently chooses an integer part in {0,…,5}. All pair gaps then reveal the weak order of the fractional parts by subtracting the doubled integer differences modulo twelve: residues 0,1,11 mean equal, greater, smaller. The group of tied entries containing the first angle must be first. Order the remaining blocks arbitrarily. Equivalently order a partition of the last m−1 symbols, then either put the first symbol by itself in front or adjoin it to the first block. Realize the blocks by ranks divided by m. A strict fractional order needs m distinct positions. This is exactly the [ordered-Bell counter](https://github.com/eliottcassidy2000/math/commit/80c84c76408a449da72e86c42695fbab34e5ab17) in a different role.

For m=4 there are 5,616 tables. A grid of 18 directions loses exactly 1,296, those with four distinct phases. Neither a coarser grid nor taking Euclidean distances on the order representatives is justified. This tests the unrestricted input to dirs4, before canonical Bow and physical constraints.

**Independent arithmetic replay.** Besides checking this count on grids of 18, 24 and 30 directions, the following tests cover 144 pairs of gap codes, 85 transitions of an atom of multiplicity ≤2 in Eq. (20), and the 4096 basis vectors for the linear 64×64 transpose. These are narrow checks, not a substitute for the full computation.

```python
from itertools import product, combinations, combinations_with_replacement
from collections import Counter
from math import comb
def gap(x,y,h):
    n=(y-x)%(6*h)
    return 2*(n//h)+(n%h!=0)
def table(h):
    return Counter(tuple(gap(u,v,h) for u,v in combinations((0,)+t,2))
                   for t in product(range(6*h),repeat=3))
small=table(3); ok=table(4); large=table(5)
assert set(small)<set(ok)==set(large)
print("grids",len(small),len(ok),len(large),Counter(ok.values()))
assert set(ok)-set(small)=={r for r in ok if all(g&1 for g in r)}
for d,e in product(range(12),repeat=2):
    s={gap(0,y,3) for x,y in product(range(18),repeat=2)
           if gap(0,x,3)==d and gap(x,y,3)==e}
    assert s=={(d+e+t)%12 for t in ([-1,0,1] if d%2 and e%2 else [0])}
n=0
for size in range(3):
    for pos in combinations_with_replacement(range(6),size):
        for m in range(64):
            moves={i for i in range(6) if m>>i&1}
            if not moves<=set(pos):continue
            old=Counter(pos)
            counts=old.copy()
            for i in moves:
                counts[i]-=1
                counts[(i-1)%6]+=1
            for i in range(6):
                val=((old[i]>0)^(i in moves)) or old[i]==2 or (i+1)%6 in moves
                assert val==(counts[i]>0)
            n+=1
print("mark transitions",n)
def transpose(a):
    mask=(1<<32)-1
    for d in [32,16,8,4,2,1]:
        for j in range(0,64,2*d):
            for i in range(j,j+d):
                t=((a[i]>>d)^a[i+d])&mask
                a[i]^=t<<d
                a[i+d]^=t
        mask=(mask^(mask<<(d//2)))%2**64
for r,c in product(range(64),repeat=2):
    a=[0]*64;a[r]=1<<c
    transpose(a)
    assert a[c]==1<<r and sum(a)==1<<r
print("4096 bit basis transposes OK")
```