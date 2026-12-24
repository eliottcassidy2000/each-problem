# Weil transfer 240/5415 — S55: all odd-prime Parker density by zero-flat descent

Source: [2026-10-25 S55](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/SYNTHESIS.md). Extends the exact 2/3-adic counting result to arbitrary primes p>=5 at the level of density and counts allowing repeated residues. The integer magic square remains open.

## The finite zero-flat register
The nine entries are c+i u+j v, i,j in {-1,0,1}, in the appropriate magic order. For p>=5 the rank of any subset of their coefficient vectors (1,i,j) is unchanged on reduction modulo p: every 3-minor is 0, ±1, ±2, ±3 or ±4; independent pairs have a unit minor. For any nonzero (c,u,v) over F_p the zero positions lie on one line in the 3x3 index square. The line contains at most three sites. Three collinear integer grid sites necessarily form a three-term AP. A rank-two zero flat with exactly two sites has two independent forms; with three, the middle form is half the sum of the outer ones. Rank-one flats contain a single site. Rank three occurs only at the zero triple.

Let U,Z1,Z2,Z3 count F_p triples giving square residues in all nine positions and respectively 0,1,2,3 zero entries. The origin is counted separately. The register is not the count of distinct magic arrays: keep *every* square-residue chart, including equal entries.

Write S(k) for square residues modulo p^k, A(k) for ordered square-residue APs of length 3 (counted via the first two coordinates), M(k) for all magic square-residue arrays, not necessarily distinct, and S(0)=A(0)=M(0)=1. Put J=1[−1 is a square]+2*1[2 is a square], B=(p²−1−2(p−1)J)/8, C=(p−1)J/2. Then S(1)=(p+1)/2, A(1)=B+C+1, M(1)=U+Z1+Z2+Z3+1. For k>=2,
- S(k)=(p−1)p^(k−1)/2+S(k−2).
- A(k)=B p^(2(k−1))+C p^(k−1)S(k−2)+A(k−2).
- M(k)=U p^(3(k−1))+Z1 p^(2(k−1)) S(k−2)+p^(k−1)[Z2 S(k−2)^2+Z3 A(k−2)]+M(k−2).

Proof of AP counts: the root conic x²+z²=2y² is smooth with a rational point, hence p+1 projective points and p² affine points including the origin. Exactly 2(p−1)J root triples have exactly one zero. A nonzero all-unit square AP has eight roots, one-zero AP four roots. These give B,C.

Proof of the recursion: at a named residue chart the unit-square entries lift without restriction. Choose r independent zero forms and extend to an invertible coordinate system over Z/p^k. A square residue reducing to zero must be divisible by p². Dividing the r coordinates by p² produces r free coordinates modulo p^(k−2), and all other zero forms are exactly the same linear relations over that ring, since the unit minors give integral p-local linear dependencies. The remaining 3−r coordinates have p^(k−1) possible lifts each. For rank 2 the relevant count is S² for two sites or A for three; rank 3 gives M(k−2). Rank 1 uses S. In the 2D AP system distinct zero forms have unit determinant, so any nonzero AP reduction has at most one zero. This proves all three recurrences, with no approximation.

Set d=p/[2(p+1)] and a=[B+C d/p]/[p²(1−p^−4)]. Dividing by the ambient cardinality and taking limits gives S(k)/p^k→d, A(k)/p^(2k)→a and M(k)/p^(3k)→
D_p = [U+Z1*d/p+(Z2*d²+Z3*a)/p²]/[p³(1−p^−6)].
Each recurrence is a contraction with a convergent forcing term, so the limits exist on both parities and coincide. The distinct-array count differs from M(k) by at most 36 p^(2k), one bound per pair of entries since their difference has a unit coefficient. Thus D_p is also the exact limiting density for the nine-distinct arrays in S55. This is an all-level renewal law with a finite field register, not just a finite-ring census or existence flag. The characteristic-2 and characteristic-3 exceptions in S55 remain separate.

## Replay
All possible 3-minors of the nine vectors were checked (84 triples). Exhaustive finite-field residue charts through this bank of 17 primes, and independent direct p² enumeration at p=5,7,11,13, agree with the recurrence (271,1114,33276,66067). Each row lists the finite register, exact p² count, and limiting density (decimal for display only):
```json
[
  {
    "p": 5,
    "U": 2,
    "Z1": 0,
    "Z2": 0,
    "Z3": 4,
    "D": 0.016112142288217557,
    "p2": "271",
    "actual": 271
  },
  {
    "p": 7,
    "U": 3,
    "Z1": 0,
    "Z2": 0,
    "Z3": 12,
    "D": 0.00879562869747042,
    "p2": "1114",
    "actual": 1114
  },
  {
    "p": 11,
    "U": 25,
    "Z1": 0,
    "Z2": 0,
    "Z3": 0,
    "D": 0.018782880624985888,
    "p2": "33276",
    "actual": 33276
  },
  {
    "p": 13,
    "U": 30,
    "Z1": 0,
    "Z2": 0,
    "Z3": 12,
    "D": 0.013658470313198745,
    "p2": "66067",
    "actual": 66067
  },
  {
    "p": 17,
    "U": 40,
    "Z1": 0,
    "Z2": 0,
    "Z3": 64,
    "D": 0.008145512582583316,
    "p2": "197609",
    "actual": null
  },
  {
    "p": 19,
    "U": 81,
    "Z1": 0,
    "Z2": 0,
    "Z3": 0,
    "D": 0.01180930189848718,
    "p2": "555580",
    "actual": null
  },
  {
    "p": 23,
    "U": 99,
    "Z1": 44,
    "Z2": 0,
    "Z3": 44,
    "D": 0.008212820514950783,
    "p2": "1228822",
    "actual": null
  },
  {
    "p": 29,
    "U": 182,
    "Z1": 56,
    "Z2": 0,
    "Z3": 28,
    "D": 0.007500808664962527,
    "p2": "4486707",
    "actual": null
  },
  {
    "p": 31,
    "U": 195,
    "Z1": 0,
    "Z2": 0,
    "Z3": 60,
    "D": 0.006545831036199821,
    "p2": "5811106",
    "actual": null
  },
  {
    "p": 37,
    "U": 306,
    "Z1": 72,
    "Z2": 0,
    "Z3": 36,
    "D": 0.00605986782390338,
    "p2": "15599719",
    "actual": null
  },
  {
    "p": 41,
    "U": 420,
    "Z1": 40,
    "Z2": 0,
    "Z3": 160,
    "D": 0.006100991322779883,
    "p2": "29020621",
    "actual": null
  },
  {
    "p": 43,
    "U": 525,
    "Z1": 0,
    "Z2": 0,
    "Z3": 0,
    "D": 0.006603192172803045,
    "p2": "41741176",
    "actual": null
  },
  {
    "p": 47,
    "U": 483,
    "Z1": 92,
    "Z2": 0,
    "Z3": 92,
    "D": 0.0046614248518845585,
    "p2": "50354062",
    "actual": null
  },
  {
    "p": 59,
    "U": 1189,
    "Z1": 0,
    "Z2": 0,
    "Z3": 0,
    "D": 0.0057892968610626615,
    "p2": "244195632",
    "actual": null
  },
  {
    "p": 67,
    "U": 1353,
    "Z1": 0,
    "Z2": 0,
    "Z3": 0,
    "D": 0.004498558665843063,
    "p2": "406932340",
    "actual": null
  },
  {
    "p": 71,
    "U": 1435,
    "Z1": 700,
    "Z2": 0,
    "Z3": 140,
    "D": 0.004022967698172614,
    "p2": "517140926",
    "actual": null
  },
  {
    "p": 97,
    "U": 3696,
    "Z1": 960,
    "Z2": 576,
    "Z3": 384,
    "D": 0.004055031478722899,
    "p2": "3382365169",
    "actual": null
  }
]
```

Replay pseudocode: enumerate c,u,v in 0..p−1; keep iff all nine values mod p belong to {x² mod p}; count zeros of each retained tuple. For modulus p² repeat directly with square table modulo p² and all c,u,v. Compare with M(2) from the recurrence (S(0)=A(0)=M(0)=1). Density is rational by the displayed formula.

## Structural bridges
- [S55 carry lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/carry-lattice/PROOF.md): lift coordinates are exact linear named forms, rather than nine separately presumed square lifts.
- [S55 weighted CRT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/weighted-crt/THEOREM.md): keep chart mass, not feasibility; the zero-flat descent is a complementary within-prime operation.
- [S55 density bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session55_parker_fields_integer_lifts_20261025/density-bridge/PROOF.md): 64/63 and 1728/91 are particular low-prime renewal ratios; the p^−6 denominator is now explicit for each odd p>=5.
- [Peer Paley triple-deletion chart](https://github.com/eliottcassidy2000/each-problem/commit/c2093dd6bf76ebc22594bc6a39eb3f9c62b24016): equality of scalar trace does not determine named incidence. Here a different coarse register actually suffices for the exact local mass because the zero flats have only these four types. The named zero-flat rank is essential prior to that coarsening.

This counts local value arrays, not chosen roots or integral squares. Neither CRT density nor the archimedean root-carry problem is solved by a positive density.
