# Transfer 1212 — the Hamilton sublevel landscape is connected but has positive persistence

Source [Kind-Pasteur S20co](https://github.com/eliottcassidy2000/math/commit/389167a59c92b38525a31b09de221ea64b64e0f1). Its adjacent HYP-1734–1736 and earlier H-sublevel conjecture separate graph questions from topological summaries. The archived phrase “equivalently, H has trivial persistent homology” does not follow from connected sublevels. We verify the H0 part through eight, and produce exact positive finite H1 bars.

## Exact filtration

Use the *flag complex on the ordinary or converse-folded simple arc-flip metagraph*, not the labeled cube, GLMY, or independence complex of a single tournament. Each vertex is given its Hamilton count H; a simplex arrives at the maximum H of its vertices (lower-star filtration). Use F₂ for the persistence results here. The graphs through seven were verified in transfer1204, and order eight in transfers1207 and1209.

Every nonempty H-sublevel is connected for n=5,6,7,8, in **both** graphs. In particular 1212 extends the old connectedness census rather than proving the all-order conjecture. Positive persistence in degree 1 already disproves the stronger “trivial persistence” equivalence. Exact results:

```json
[
 {
  "n": 5,
  "fold": false,
  "positiveFinite": 0,
  "essential": 2,
  "longest": []
 },
 {
  "n": 5,
  "fold": true,
  "positiveFinite": 0,
  "essential": 2,
  "longest": []
 },
 {
  "n": 6,
  "fold": false,
  "positiveFinite": 8,
  "essential": 37,
  "longest": [
   [
    25,
    33
   ],
   [
    29,
    33
   ],
   [
    29,
    33
   ]
  ]
 },
 {
  "n": 6,
  "fold": true,
  "positiveFinite": 2,
  "essential": 15,
  "longest": [
   [
    29,
    37
   ],
   [
    29,
    33
   ]
  ]
 },
 {
  "n": 7,
  "fold": false,
  "positiveFinite": 49,
  "essential": 1821,
  "longest": [
   [
    101,
    137
   ],
   [
    129,
    153
   ],
   [
    135,
    159
   ]
  ]
 },
 {
  "n": 7,
  "fold": true,
  "positiveFinite": 24,
  "essential": 815,
  "longest": [
   [
    93,
    135
   ],
   [
    101,
    131
   ],
   [
    105,
    131
   ]
  ]
 }
]
```

At folded order eight:
- f-vector = (3528,45550,14184,453,2).
- F₂ boundary ranks = 3527,13628,451,2, hence Betti numbers (1,28395,105,0,0).
- 337 positive-length finite H1 bars, 13291 zero-length edge/triangle pairs and 28395 essential H1 bars.
- Longest positive finite bar [477,653), length176. The birth-edge and death-triangle canonical representatives, using lex-upper bit1 reversed and least score-group representative, are [95375349,95915870] and [18766196,19986810,85907830]. These are reduction pivots, not necessarily the entire cycle or filling.
- Earliest nonzero H1 at H=9 (rank2); final rank28395 at H=661. The maximum clique size is only 5 (two five-cliques). This does not determine the chromatic number.

The integral unit-pivot proof through seven remains valid, but the order-eight checks here are F₂ only; no torsion-free claim at eight.

## Reproducibility

For H0 sort vertices in increasing H and activate *all* with a common H simultaneously. Union all edges with both endpoints active; count components after each plateau. For H1, order edges by (maximum endpoint H, lex endpoints) and triangles by (maximum vertex H, lex triple). Put vertices before edges and edges before triangles at equal H. A graph edge that closes an existing connected component births an H1 class at its height. Reduce ordered triangle boundaries over F₂, using the greatest-index nonzero edge as pivot; XOR any earlier reduced triangle having that pivot. If the remaining column is nonzero, its pivot is a birth-edge; record the interval from its birth height to the current triangle height. Zero-length pairs are ignored from the positive barcode; unpaired birth-edges are essential. This is ordinary persistent simplicial homology, with tie-breaking chosen only to make pivot witnesses reproducible.

For independent Betti-curve verification at any threshold h, let a_h,e_h be vertex/edge counts and r_h the F₂ rank of the triangle boundary. Because the sublevel graph is connected, β₁(h)=e_h−a_h+1−r_h. The flag complex at eight has 14,184 triangles, and r_final=13,628. Higher boundary ranks come from direct binary reduction on increasing cliques. The pivot counts agree with this independent rank calculation.

## Archive lenses

- [S87 deep topology](https://github.com/eliottcassidy2000/math/commit/353c3a420167d180a272b80f7cdbb9705c7c3759) explicitly distinguishes H-filtration from conflict-graph independence complexes. Here the carrier is the entire fixed-order quotient flag complex.
- [S89b cube Morse / fixed-path double count](https://github.com/eliottcassidy2000/math/commit/93bc4e28126504e70c6f9ca4f5d069708016446b) concerns a different labeled state space; the rank-zero plateau merges in the quotient need not be inferred from labeled local minima.
- [Two models and staircase index shift](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94) keeps fixed HP tilings separate from unrestricted tournaments. The peer's all-characteristic H₂ fold-map failure likewise illustrates why connectivity or single Betti counts do not identify the actual homology evolution.

No all-order H0 theorem, H1 vanishing, chromatic-number theorem, or Hamilton extremum is claimed.
