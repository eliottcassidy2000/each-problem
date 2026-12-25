# Paley 11: full distinct-vertex Ω and rational Betti ranks

Archive [Opus S40](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945) had reached Ω7=690 per rotation sector and required Ω8−Ω9+Ω10=300. We close that computation with exact unit pivots, avoiding floating-point Gram eigenvalues. The top three dimensions are **450,180,30**.

For every path normalize the first vertex to 0; allowed increments are {1,3,4,5,9} mod 11. For any disallowed face in the boundary the first vertex remains the original root. Thus J_k (the forbidden rows) is one integer matrix of root-normalized words, repeated eleven times. Unit column elimination with row incidence sets gives:

    Ω per root: 1,5,20,70,205,460,700,690,450,180,30.
    χ per root: 1; total χ=11.

Low and high exact certificates:
[
  {
    "k": 1,
    "rank": 0,
    "rem": 0,
    "rows": 0
  },
  {
    "k": 2,
    "rank": 5,
    "rem": 0,
    "rows": 5
  },
  {
    "k": 3,
    "rank": 40,
    "rem": 0,
    "rows": 40
  },
  {
    "k": 4,
    "rank": 225,
    "rem": 0,
    "rows": 250
  },
  {
    "k": 5,
    "rank": 970,
    "rem": 0,
    "rows": 1220
  },
  {
    "k": 6,
    "rank": 3270,
    "rem": 0,
    "rows": 4890,
    "dim": 700
  },
  {
    "k": 7,
    "rank": 8045,
    "rem": 0,
    "rows": 15230,
    "dim": 690
  },
  {
    "k": 8,
    "rank": 13945,
    "rem": 0,
    "rows": 35145,
    "dim": 450
  },
  {
    "k": 9,
    "paths": 15745,
    "rank": 15565,
    "rem": 0,
    "rows": 52550,
    "dim": 180
  },
  {
    "k": 10,
    "paths": 8645,
    "rank": 8615,
    "rem": 0,
    "rows": 38675,
    "dim": 30
  }
]

All residual matrices are empty after the indicated number of ±1 pivots. In particular every J_k has saturated image and Ω commutes with field reduction.

## Actual boundary ranks

Carry the allowed-row boundary columns through the same integer J elimination. For a face starting at h normalize it by subtracting h mod 11 and multiply its signed contribution by z^h, with z^11=1. Every pivot operation on J is performed on the corresponding allowed-row columns; the unpivoted columns form an integral kernel basis and hence give the true Ω boundary map in that sector. Work over F23 with z=1 or z=2 (primitive order 11). All ten nontrivial sectors have equal ranks: multiplication by quadratic residues permutes the five residue frequencies, and x→−x with reversal of the path is a signed chain isomorphism which interchanges residue and nonresidue frequencies.

[
  {
    "k": 0,
    "omega": 1,
    "r0": 0,
    "r1": 0
  },
  {
    "k": 1,
    "omega": 5,
    "r0": 0,
    "r1": 1
  },
  {
    "k": 2,
    "omega": 20,
    "r0": 5,
    "r1": 4
  },
  {
    "k": 3,
    "omega": 70,
    "r0": 15,
    "r1": 16
  },
  {
    "k": 4,
    "omega": 205,
    "r0": 55,
    "r1": 54
  },
  {
    "k": 5,
    "omega": 460,
    "r0": 150,
    "r1": 151
  },
  {
    "k": 6,
    "omega": 700,
    "r0": 305,
    "r1": 309
  },
  {
    "k": 7,
    "omega": 690,
    "r0": 390,
    "r1": 390
  },
  {
    "k": 8,
    "omega": 450,
    "r0": 300,
    "r1": 300
  },
  {
    "k": 9,
    "omega": 180,
    "r0": 150,
    "r1": 150
  },
  {
    "k": 10,
    "omega": 30,
    "r0": 30,
    "r1": 30
  }
]

The resulting per-sector homology dimensions:
[
  {
    "k": 0,
    "b0": 1,
    "b1": 0
  },
  {
    "k": 1,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 2,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 3,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 4,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 5,
    "b0": 5,
    "b1": 0
  },
  {
    "k": 6,
    "b0": 5,
    "b1": 1
  },
  {
    "k": 7,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 8,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 9,
    "b0": 0,
    "b1": 0
  },
  {
    "k": 10,
    "b0": 0,
    "b1": 0
  }
]

For rational ranks the modular dimensions bound characteristic-zero dimensions above, since J is saturated. In nontrivial sectors Euler characteristic 1 then forces exactly one degree-six class (all others vanish). In the trivial sector, exact integer unit elimination gives the following ranks on the Ω boundary itself:
[
  {
    "k": 5,
    "rank": 150,
    "rem": 0,
    "res": []
  },
  {
    "k": 6,
    "rank": 305,
    "rem": 0,
    "res": []
  },
  {
    "k": 7,
    "rank": 390,
    "rem": 0,
    "res": []
  }
]

Hence the rational β5 and β6 in the trivial sector are both 5. Total rational Betti vector is **(1,0,0,0,0,5,15,0,0,0,0)**. This coincides with F23. Separate low-degree raw-matrix checks at F67 gave identical ranks through degree four. This is not a claimed integral torsion classification or the repeated-vertex version of path homology. In contrast to Paley 7, Paley 11 has positive homology in two adjacent degrees, not just a single sphere-grade.

## Reproducible elimination sketch

Enumerate root-normalized distinct paths lexicographically. For each omitted position j, compute the normalized face and its starting shift h; insert coefficient (−1)^j for a forbidden row (h=0), otherwise (−1)^j z^h in the retained row. Maintain for each forbidden row the set of columns with nonzero entry. Queue all columns. When a queued column contains a unit ±1, use that row to eliminate it from the other columns indexed by the incidence set, updating both forbidden and retained maps and requeueing changed columns; mark the pivot inactive. Stop only after checking every remaining forbidden column is zero. The active retained maps give the true boundary columns. Rank by first-row elementary elimination over F23; for integer trivial-sector checks, reuse unit elimination and check zero residual. No eigenvalue tolerance arises, and the largest source bank has 15745 columns rather than an all-root dense Gram matrix.

The new adjacent-grade phenomenon contrasts with [Paley 7 ramified rotation](https://github.com/eliottcassidy2000/each-problem/commit/0e1f4b93ba8619c447fea0a9109b9e88acb31c93). What is the actual F11 module and integral multigrade pairing? That remains a separate calculation.
