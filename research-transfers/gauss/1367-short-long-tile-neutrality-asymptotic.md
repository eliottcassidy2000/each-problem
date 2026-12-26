# Transfer 1367 — uniform asymptotic split between short and long strict tiles

Source https://github.com/eliottcassidy2000/math/commit/0e25c1051e5359144fa9cb148aa242d7637db78b. We use ordinary isomorphism neutrality in the strict fixed-Hamilton-path chart; merging converse is a different event.

Let e=(i,j) be a tile of span j-i>=2, random chart mask uniform. For span 2 its endpoints cannot be true twins, since the two fixed adjacent arcs form i->i+1->j and distinguish them. For span >=3 every exterior vertex supplies one independent equality of the comparisons to i,j, with at least one comparison free (two forced comparisons at one exterior vertex is possible only at span2). Thus exact true-twin probability 2^(-(n-2)) for every span>=3. Transposing twins realizes a neutral flip.

The remaining non-twin neutral probability is uniformly O(n^8 2^(-2n)). Proof: if g is a relabeling witnessing exactly one flipped pair, on each unordered pair orbit the parity of changed bits is the reversal sign when the ordered pair closes. An even vertex cycle has one negative antipodal orbit, and an odd cycle has none; between vertex cycles all pair orbits have positive sign. Hence exactly one even vertex cycle is possible. If moved support s<=3 the only option is a transposition, whose single disagreement requires true twins. All non-twin witnesses thus have s>=4; for 4<=s<=7 the number t of moved vertices minus nontrivial cycles is >=3 (one even cycle and at most odd remaining cycles). For uniform full orientation bits, a fixed g and a fixed prescribed disagreement at e give probability either 0 or 2^(q-M) with q pair orbits, by the orbit recurrence. Loss M-q>=t(n-s) for bounded s, so <=O(2^-3n). Conditioning all n-1 base edges multiplies probabilities by at most 2^(n-1). For s>=8, the loss >=s(n-s/2-1)/2: at most binom(n-s,2)+s/2 fixed pairs, and each remaining orbit loses at least half its size. Sum with at most n^s candidates, splitting s<=n/2 and s>n/2. Terms s=8 give O(n^8 2^-2n) after conditioning; s>=9 up to n/2 have geometric upper bound with loss>=s(3n/8-1/2), and the latter range has quadratic loss. This bound does not depend on the marked tile.

Consequently at adjacent-skipping tiles (span2), p_neutral=O(n^8 2^-2n); at every span>=3, p_neutral=2^(-(n-2))+O(n^8 2^-2n). In particular the ratio short/long tends to zero exponentially, uniformly. The hook itself does not generate a continuum of asymptotic neutrality prices; the leading separation is a sharp span2 obstruction. Lower-order variation by position remains.

Exact counts per tile n<=7 (ordinary and converse-merged; each denominator is 2^(m-1) unordered tile pairs):
```json
[
 {
  "n": 3,
  "m": 1,
  "neutral": [
   [
    0,
    2,
    0,
    0
   ]
  ]
 },
 {
  "n": 4,
  "m": 3,
  "neutral": [
   [
    0,
    2,
    2,
    2
   ],
   [
    0,
    3,
    1,
    1
   ],
   [
    1,
    3,
    2,
    2
   ]
  ]
 },
 {
  "n": 5,
  "m": 6,
  "neutral": [
   [
    0,
    2,
    2,
    2
   ],
   [
    0,
    3,
    4,
    4
   ],
   [
    0,
    4,
    4,
    4
   ],
   [
    1,
    3,
    4,
    4
   ],
   [
    1,
    4,
    4,
    4
   ],
   [
    2,
    4,
    2,
    2
   ]
  ]
 },
 {
  "n": 6,
  "m": 10,
  "neutral": [
   [
    0,
    2,
    11,
    34
   ],
   [
    0,
    3,
    35,
    60
   ],
   [
    0,
    4,
    38,
    56
   ],
   [
    0,
    5,
    36,
    46
   ],
   [
    1,
    3,
    12,
    42
   ],
   [
    1,
    4,
    36,
    64
   ],
   [
    1,
    5,
    38,
    56
   ],
   [
    2,
    4,
    12,
    42
   ],
   [
    2,
    5,
    35,
    60
   ],
   [
    3,
    5,
    11,
    34
   ]
  ]
 },
 {
  "n": 7,
  "m": 15,
  "neutral": [
   [
    0,
    2,
    37,
    37
   ],
   [
    0,
    3,
    518,
    518
   ],
   [
    0,
    4,
    534,
    534
   ],
   [
    0,
    5,
    538,
    538
   ],
   [
    0,
    6,
    520,
    520
   ],
   [
    1,
    3,
    49,
    49
   ],
   [
    1,
    4,
    522,
    522
   ],
   [
    1,
    5,
    548,
    548
   ],
   [
    1,
    6,
    538,
    538
   ],
   [
    2,
    4,
    40,
    40
   ],
   [
    2,
    5,
    522,
    522
   ],
   [
    2,
    6,
    534,
    534
   ],
   [
    3,
    5,
    49,
    49
   ],
   [
    3,
    6,
    518,
    518
   ],
   [
    4,
    6,
    37,
    37
   ]
  ]
 }
]
```
At n7 span2 counts 37..49/16384, long tiles 518..548/16384, compared with exact long twin count512. This separates ordinary and merged rates, and no full all-order formula for the residual is asserted.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d41d1220757130fc121ed6973563d9a98554cc24 — monad-explorer-2026-07-09-S5: parametric-theta D3/E[W] ledger n=11..13 (positive through r=1/14; calibrated 6e-6) + THM-670 6-Lipschitz transfer PROVED; |P|=0 splits close uniformly, |P|=1 named short; HYP-5747; canon + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e — oracle-2026-05-09-S2: pair automaton F/C states, Fibonacci matrix squared, self-similar Zeckendorf
- https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f — opus-2026-03-23-S242: session close — edge orbit decomposition proved
The parametric theta ledger, self-similar Zeckendorf automaton and historical edge-orbit decomposition distinguish the leading local obstruction from residual multiplicity. Euler's individual neutral witness theorem (https://github.com/eliottcassidy2000/each-problem/commit/a9307e41aa218b4e5aa375503898131b140d1089) supplies the same orbit restriction; here it gives a uniform sharp probability separation.
