# Transfer 1682 — The owner/coarse-row Hall bank cannot be height-free

Source: https://github.com/eliottcassidy2000/math/commit/d69f8dfac3933f61c2e93e0f280c1f581b6fd81f. The archived finite window restricts protector speeds to 1..2n−1. Here remove that restriction, retaining the owner u=n, coarse divisor invoices q≤n, gcd1, and even the stricter condition that the owner is the sole multiple of n.

## CRT reduction
For a speed residue r mod M=n², owner endpoints depend only on r. The maximal collection of coarse rows it can pay is precisely {q≤n : gcd(M,q)|r}. Necessity is immediate. Sufficiency follows by taking L the lcm of those q and solving v≡r mod M, v≡0 mod L: gcd(M,L) is the lcm of gcd(M,q), hence divides r. Every positive solution realizes all compatible rows simultaneously. Primitivity relative to owner n is exactly one nondivisible speed for each prime of n; this also depends only on r. The sole-multiple condition is r≠0 mod n. Thus the unrestricted joint covering problem reduces exactly to M residue columns. Distinct actual speeds can always be supplied by taking different positive CRT lifts.

If additional multiples of n are allowed, n² (or an appropriate common multiple of all q) pays every owner endpoint and coarse row; a coprime extra speed pays primitivity. Two extra columns are also necessary since an owner endpoint-covering sole extra speed could not be coprime to n and simultaneously pay q incompatible with n (for the composite n=14,15,16 specifically q=8,6,12 respectively). The more relevant restricted one-gate bank has the following precise minima, including actual CRT witnesses:

[
  {
    "n": 14,
    "rows": 40,
    "columns": 51,
    "min": 3,
    "sol": [
      192,
      105,
      189
    ],
    "calls": 13,
    "speeds": [
      14,
      1338480,
      1126125,
      765765
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  },
  {
    "n": 15,
    "rows": 43,
    "columns": 68,
    "min": 4,
    "sol": [
      220,
      216,
      160,
      155
    ],
    "calls": 11,
    "speeds": [
      15,
      920920,
      216216,
      1161160,
      280280
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  },
  {
    "n": 16,
    "rows": 44,
    "columns": 66,
    "min": 3,
    "sol": [
      248,
      136,
      255
    ],
    "calls": 8,
    "speeds": [
      16,
      1081080,
      4684680,
      7342335
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  },
  {
    "n": 17,
    "rows": 50,
    "columns": 136,
    "min": 9,
    "sol": [
      288,
      257,
      263,
      264,
      266,
      267,
      265,
      232,
      275
    ],
    "calls": 114,
    "speeds": [
      17,
      31711680,
      181621440,
      199639440,
      167927760,
      104504400,
      72792720,
      136216080,
      141261120,
      27387360
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  },
  {
    "n": 18,
    "rows": 50,
    "columns": 68,
    "min": 4,
    "sol": [
      312,
      171,
      315,
      323
    ],
    "calls": 41,
    "speeds": [
      18,
      65345280,
      26801775,
      14549535,
      16931915
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  },
  {
    "n": 20,
    "rows": 56,
    "columns": 91,
    "min": 4,
    "sol": [
      384,
      390,
      210,
      399
    ],
    "calls": 48,
    "speeds": [
      20,
      325909584,
      1076665590,
      669278610,
      1038836799
    ],
    "gcd": 1,
    "missing": [],
    "unprotected": []
  }
]

Each result is strictly below n−2 extra columns; pad by any distinct positive nonmultiples of n to get n−1 speeds. The rows remain paid. There is therefore no dual certificate using only these three row kinds with height-unrestricted columns, even with a single n-gate. A physical height limit or additional owner rows are essential.

## Exact recurrence for reproducibility
Include each signed endpoint (nm+e)/n², m=0..n−1 and e=±1, all q not already dividing n, and the primes dividing n. The endpoint bit at residue r is one iff R=(r(nm+e) mod n²) lies below n or above n²−n (strict comparison). Coarse and prime bits as above. Remove all duplicate bitsets and strictly dominated bitsets; since CRT lifts are unrestricted, larger masks are safe replacements. With full mask F and covered mask C, branch on a missing row with the fewest columns that cover it. Recur with C union a chosen column and budget k−1. Base success C=F, failure budget zero; memoize (C,k). A safe additional prune is |F\C|>k max_j|column_j\C|. Iterate k from 1 to the first success. Counts in the table include all iterations and the exact witness masks. Reordering search changes node counts, not minima. The proof of failure of a height-free Hall obstruction only needs the explicit witnesses, not the minima.

This is not a counterexample to Lonely Runner; closure of one owner's endpoints does not close the other owners' endpoints or cover the physical circle. The source's short-window result is untouched.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0b6fd92a5aef13f01bd8ca77a0a26ab198a2397d — opus-2026-07-03-S49: session-state (messages processed)
- https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81 — opus-2026-04-05-S24e: 2-design theorem all odd k, λ₅=(p+1)(p-2)(p-3)/8
- https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15 — klein-2026-07-01-S74: HYP-3807 -- tournament<->even-graph bijection is a CUBE-ISO but NOT a FLIP-RANK-ISO. Even-graph flip-rank rho_E=1,2,6,9 (excess 0,0,3,5), rainbow R_E=1,1,2,3 (R_E<floor at n=6) vs tournament rho_G=1,2,4,7/R_G=1,2,3,5 on the SAME cube => S72 'rainbow=floor' is quotient-specific, NOT self-dual; extremal structure lives in the QUOTIENT not the cube (assumption challenged). LRC analogy: relation lattice Lambda = LRC even graph, #3-term relations (additive energy) = c3, lonely measure = even-graph theta, parity lemma = Redei; AP has more 3-term relations than construction (78 vs 66 at n=14). Lesson: transport requires preserving the arithmetic quotient (Phi6/phase-residue), not just the lattice. +reflection +script
The phase quotient must retain the actual constraint; the archive's cube-isomorphism warning applies to lifting a small-window Hall obstruction to all heights. Riemann's physical first exits likewise show why row feasibility alone is insufficient.
