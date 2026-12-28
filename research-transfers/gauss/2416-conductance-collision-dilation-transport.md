# Transfer 2416 — conductance collision and exact dilation transport

Source: https://github.com/eliottcassidy2000/math/commit/f1a36d62619c7bd27d211a16ab93f32833e707fc (mac-mini S19). The archived electrical probe found no collisions in its finite atlas for the vector c_r=sum_{e!=0,e mod7=r}1/e. That vector is not a global complete invariant.

Take E={0,1,2,3,4,5,6,21,84}, F={0,1,2,3,4,5,6,28,42}. Both full-residue sets, same residue multiplicities and minimum representative of every residue. Their conductance vectors coincide because the only unequal terms have residue 0, and 1/21+1/84=1/28+1/42=5/84. Yet cover masses differ: p0(E)=11/42, p0(F)=349/1470, gap 6/245. Even the *interior-only* six-cell sum differs, since both endpoint masses vanish here. Exact cell output:
```json
[
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      21,
      84
    ],
    "L": 2940,
    "cells": 616,
    "w": [
      [
        0,
        1
      ],
      [
        2,
        49
      ],
      [
        25,
        588
      ],
      [
        17,
        420
      ],
      [
        13,
        294
      ],
      [
        39,
        980
      ],
      [
        53,
        980
      ],
      [
        0,
        1
      ]
    ],
    "p": [
      11,
      42
    ]
  },
  {
    "E": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      28,
      42
    ],
    "L": 2940,
    "cells": 420,
    "w": [
      [
        0,
        1
      ],
      [
        29,
        735
      ],
      [
        26,
        735
      ],
      [
        59,
        1470
      ],
      [
        2,
        49
      ],
      [
        3,
        98
      ],
      [
        5,
        98
      ],
      [
        0,
        1
      ]
    ],
    "p": [
      349,
      1470
    ]
  }
]
```
Replay: common denominator 2940 of sector walls and cell boundaries; sort j L/(7e) for each e, add cell boundary (2a+1)L/14, evaluate floor(7{e*(x+y)/(2L)}) at each midpoint and tally widths when all labels occur. Thus reciprocal sums fail even with the same named residue histogram and identical harmonic total, not merely as a monotone surrogate. No assertion of novelty beyond archive transfer.

A separate correction concerns literal dilation: W_a(cE) does not generally equal W_{ca}(E) for the fixed physical time cells. Let I_a=[(2a-1)/14,(2a+1)/14] for 1<=a<=6, and p0(E) its full period cover mass. With c=14r+b, 0<=b<14, the exact pullback formula is
W_a(cE)=[2r p0(E)+b W_a(bE)]/c
where the term with b=0 is zero. Substitute u=cx, use periodicity and the fact the start point of 14r I_a is integral; interval length differs by 2r whole periods. In particular c=15, congruent 1 mod7, changes every non-average cell rather than permuting cells. For E0..7 the exact arrays are {"w":[[0,1],[13,294],[13,294],[89,1470],[17,294],[13,294],[8,105],[0,1]],"tot":[481,1470],"w15":[[1027,22050],[1027,22050],[1051,22050],[349,7350],[1027,22050],[179,3675]]}; W_1(15E)=1027/22050 differs from 13/294. If c is a multiple of 14 all six interior cells have p0/7, while endpoint half-cells each have p0/14. Overall p0(cE)=p0(E) exactly, but the physical-cell profile attenuates by 1/c on fixed residue classes. Primitive normalization before defining cells removes that particular dilation effect; it does not imply literal permutation of the unnormalized cells.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088 — kind-pasteur-2026-03-06-S25d: MISTAKE-011 — Paley tournaments only at p=3 mod 4
- https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03 — kind-pasteur-2026-07-20-S128c101: THM-1345 -- owner plane family placed (s = resolvent on g=0; parabola = Jelonek cap; polynomial section sigma; monodromy S_3 -> C_2); RADICAL INVERSE global (Cardano, 1e-14) => Abel-Ruffini dichotomy (A_5 rung = first non-radical Keller map); TRACE MODULE: 9 monomials polynomial (Tr(xy) = -3; y^3z/y^4 anchored by Family-2 g=0 restrictions) => F.F CENTROID POLYNOMIAL by tower transitivity, polynomial-centroid law propagates; HYP-8150 + T1552 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/2c751fab2133aa790b534b7dce16621c7707e9cf — oracle-2026-05-30-S8: Pascal row sum + general N_min(k)=3^k PROVED
Peer connection: Weil's reciprocal Laurent-resultant factorization and Littlewood's reciprocal cubic show why a scalar reciprocal identity need not retain named contacts. The Egyptian-fraction collision here isolates the lost geometry. No global extremality claim.