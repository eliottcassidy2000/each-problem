# Transfer 1350 — pinned apex fibers first overlap at order six

Source https://github.com/eliottcassidy2000/math/commit/defe607f71a90abe5428d96994bed620d278b7b1. For ordinary tournament classes, fix the arc between labels 0 and 1. For each nonloop simple edit edge {A,B}, record the set of isomorphism classes of T-{0,1} over all its pinned witnesses (T,T^01). Every edge has at least one such witness by relabeling. Unlike the source's extrapolation, the set need not be singleton.

Exact census (bit convention: lex unordered pairs (i,j), i<j; bit 1 means reverse the increasing orientation):
```json
[
 {
  "n": 3,
  "V": 2,
  "E": 1,
  "counts": [
   1
  ],
  "hist": {
   "1": 1
  },
  "wit": {
   "a": 0,
   "b": 2,
   "marks": [
    [
     0,
     2
    ]
   ]
  },
  "loops": 1
 },
 {
  "n": 4,
  "V": 4,
  "E": 5,
  "counts": [
   5
  ],
  "hist": {
   "1": 5
  },
  "wit": {
   "a": 0,
   "b": 2,
   "marks": [
    [
     0,
     2
    ]
   ]
  },
  "loops": 2
 },
 {
  "n": 5,
  "V": 12,
  "E": 30,
  "counts": [
   21,
   9
  ],
  "hist": {
   "1": 30
  },
  "wit": {
   "a": 0,
   "b": 2,
   "marks": [
    [
     0,
     2
    ]
   ]
  },
  "loops": 7
 },
 {
  "n": 6,
  "V": 56,
  "E": 290,
  "counts": [
   101,
   43,
   108,
   43
  ],
  "hist": {
   "1": 285,
   "2": 5
  },
  "wit": {
   "a": 83,
   "b": 154,
   "marks": [
    [
     0,
     154
    ],
    [
     4,
     2134
    ]
   ]
  },
  "loops": 30
 },
 {
  "n": 7,
  "V": 456,
  "E": 4086,
  "counts": [
   452,
   179,
   473,
   183,
   467,
   473,
   490,
   179,
   469,
   181,
   484,
   99
  ],
  "hist": {
   "1": 4043,
   "2": 43
  },
  "wit": {
   "a": 147,
   "b": 282,
   "marks": [
    [
     0,
     282
    ],
    [
     4,
     8342
    ]
   ]
  },
  "loops": 201
 }
]
```
At order 6 there are 290 edges, 285 with one core and 5 with two; total 295 distinct (edge,core) pairs. At order 7 the corresponding values are 4086,4043,43,4129. At order 5 the archived partition 21+9=30 is confirmed. The minimum representatives of cores and full tournaments use the same bit convention.

First explicit witness n=6: masks T=154 and T'=2134, both with bit 01 zero. Their flipped pairs have the same two canonical classes 83 and 154 (canonical minimum over relabelings). Removing endpoints gives cores with canonical masks 0 and 4 on four vertices. In particular even the unordered edge together with the two marked endpoint positions does not determine the core class unless the actual witness is kept.

Exact replay algorithm: enumerate masks 0..2^M-1 (through n=7). Canonicalize by orbit flood under adjacent vertex transpositions: transform the mask by permuting pair slots and xor one in each slot whose endpoint order reverses. Visit masks in ascending order; the first mask in a new orbit is its representative. For every even mask x (bit 01=0), look up the class IDs of x and x xor 1; skip equal IDs for the nonloop census. Extract the bits on pairs i,j>=2, canonically map that (n-2)-board, and add the core ID to a hash set keyed by the sorted class pair. The row counts above count distinct keys per core; histogram counts keys by number of cores. This enumerates exactly one endpoint orientation per physical toggle pair; taking both orientations duplicates the records.

Correction to source multiplicity statement: the number of labeled witnesses at a *fixed position* for a given pair of classes is independent of the position, by S_n equivariance. Distinct edge witnesses within the same position can give different cores, which is the actual failure of scalar recursion.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6 — opus-2026-03-16-S90be: 6174=2*3^2*7^3, Vitali atoms as doubling orbits, Bott slots via bit-shift
- https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a — kind-pasteur-2026-03-15-S116h: depth-width-carry obstruction
- https://github.com/eliottcassidy2000/math/commit/b5a0e67eb42bed2843d516511c7938a6bd97c7cd — oracle-2026-05-31-S14: Paley3 module — Paley(3) iso threeCycle PROVED chain
The carry obstruction and bit shift illustrate why a low-degree seam record does not identify all underlying names. The Paley(3) module marks the first core type switch. Hadamard's connected ternary obstruction similarly survives all scalar incidence totals; the present result is a finite quotient counterexample, not a triangle-packing theorem.
