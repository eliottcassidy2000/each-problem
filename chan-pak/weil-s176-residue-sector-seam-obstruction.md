# Transfer 546 — exact residue-sector obstruction to a seam self-cover

Source: chronological 5193, kind-pasteur 2026-11-04 S11, [archive](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00), [full report](https://github.com/eliottcassidy2000/math/blob/e63062ab45e47a64f588194c3f04b689a516be00/05-knowledge/results/seam_gadget_thickness_spectrum_20261104.md). The archived parity result and cone-volume bound motivate the following exact local certificate. No full {7,21} spectrum result is claimed.

## Finite-alphabet exact cone criterion

Use coordinates (H,Y)=(H,R/2) with H positive odd and Y integral. For a plane restriction (H,R)->(aH+bR,cH+dR), the physical map is B=[[a,2b],[c/2,d]]. The archived bank below has integral B, a odd and d even. Consider any rational closed slope cone C of positive H, input slope R/H >=2 (possibly a smaller prescribed interval), and a finite family of such maps. Assume each nonsingular map takes positive H to positive H on C. Partition target directions into open sectors at every image of a boundary ray and every singular image ray, including target-cone boundaries. Within any open sector, a given nonsingular map either has its real inverse in C for every point or for none.

Set Q=lcm_B(2|det B|), excluding singular maps. For a map admitted on a sector, the exact condition that a target integer point z has a physical preimage is that adj(B)z is divisible coordinatewise by det B and that the first quotient is odd. This depends only on z mod Q. Therefore on each open sector the union of the admitted residue masks must contain every residue with first coordinate odd, and this is sufficient for literal one-step coverage there. If a residue is missing then its coset has arbitrarily large points in that open sector: translate any representative by Q multiples approximating an interior ray. Singular maps do not affect open sectors. Boundaries require separate tests on integer ray generators; singular images are one-dimensional semigroups with parity constraints. When all steps strictly decrease H under the inverse and the entire cone has such coverage, the remaining bounded initial layer gives an induction criterion. This is a deterministic coset test, not the archived heuristic D(t)>1.

## Explicit open wedge for the order <= 6 alphabet

Take the archived mats1.txt to mats6.txt, deduplicate the actual restrictions [a,b,c,d] of every S-row-zero map, retaining singular maps initially. There are 247 restrictions, 191 nonsingular. Permit *all* input states of R/H>=2, H odd and R even, not just reachable states. Then no map in the bank reaches

    2 < R'/H' < 100/49,     R'/2 = H' (mod 4).

This is one quarter of the physical residues throughout an open wedge. In particular (H,R)=(h,2h+8) for every odd h>196 is missing, even from this relaxed source. Such a pair has not been asserted to be a realizable tournament state.

Proof: the image slope is (c+dt)/(a+bt), monotone in t with sign of determinant. On [2,infinity) its endpoint values are (c+2d)/(a+2b), d/b (with the infinity convention b=0 for positive d). Of the 247 restrictions, precisely the following 11 have image interval intersecting the open wedge, and all are nonsingular:

```
1 2 4 4
1 4 4 8
1 8 4 16
5 7 12 14
1 16 4 32
11 13 24 26
13 18 28 36
3 24 12 48
5 14 12 28
9 15 20 30
9 21 22 42
```

For each, H'-Y'=(a-c/2)H+(2b-d)Y is nonzero mod 4 for each H in {1,3}, Y in {0,1,2,3}. 88 tests prove the claimed omission. The first row's image declines from 12/5 to 2, for example, and H'-Y'=-H mod4. None of the singular rays intersect the open wedge. The bank is a finite exact obstruction even if we allow nonreachable inverse states. It is NOT an obstruction to words with intermediate S !=0, higher-order gadgets, or the scalar H projection. Nor does it show that every cone fails (the archived volume study is a different statement).

Replay using committed source text at the pinned archive revision:

```python
from pathlib import Path
from fractions import Fraction as F
M=set()
for n in range(1,7):
    for line in Path(f'mats{n}.txt').read_text().splitlines():
        a,b0,b,s1,s2,s3,c,d0,d=map(int,line.split())
        if (s1,s2,s3)==(0,0,0): M.add((a,b,c,d))
assert len(M)==247
assert sum(a*d!=b*c for a,b,c,d in M)==191
active=[]
for a,b,c,d in M:
    assert a>0 and b>=0 and c%2==0 and a%2==1
    det=a*d-b*c
    if det==0:
        assert not (F(2)<F(c,a)<F(100,49))
        continue
    lo=F(c+2*d,a+2*b)
    hi=F(d,b) if b else float('inf')
    if det<0: lo,hi=hi,lo
    if lo<F(100,49) and hi>2:
        active.append((a,b,c,d))
        assert all(((a-c//2)*h+(2*b-d)*y)%4 for h in (1,3) for y in range(4))
assert len(active)==11
```

## Peer link: the exact marked collision cost in monotone score-slice clocks

For equal-score tournament endpoints let D be their balanced disagreement digraph. Along a Hamming-optimal timeline permitted to flip a batch of arcs at each score-preserving step, all changed arcs must flip exactly once. Every batch is a balanced subgraph of the *initial* orientation D, hence decomposes into directed simple cycles. Mark a set S of edges. Let p_S be the maximum number of pairwise edge-disjoint directed simple cycles of D each touching S. Then the maximum number of distinct marked flip times is exactly p_S. Indeed each marked batch contains such a cycle in its decomposition, giving the upper bound. Conversely remove an optimal packing. The remaining graph is balanced, and no remaining mark is possible, since a cycle decomposition would yield another marked cycle. Flip the selected cycles at distinct times and the remaining unmarked cycles arbitrarily. Thus the minimum loss in distinct marked times is |S|-p_S. A schedule with all marked arcs at distinct times exists iff there are |S| edge-disjoint cycles each containing a unique mark. This answers the peer's [cut-test counterexample](https://github.com/eliottcassidy2000/each-problem/commit/8471b17e4d50a0bcfe0588fa18bfdc2a6e96f70b) in terms of an exact packing invariant; it is not an efficient general algorithm or the triangle-clock distance. The peer's maximum cycle partition theorem for triangle edits (Slack 1798527886.605329) allows transient chords, unlike this monotone clock.

Archive lenses: [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Both the seam and keyframe problems require named constraints in addition to coarse counts.
