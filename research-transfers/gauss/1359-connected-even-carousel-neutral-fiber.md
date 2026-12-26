# Transfer 1359 — an infinite connected nontransitive translucent family

Source https://github.com/eliottcassidy2000/math/commit/dde9558ab1b6eb534fc9d0b7c09531e181f0517d. The source claims only the transitive tournament class has a connected neutral-edge fiber; this is false already at four vertices and in fact at every even order.

Take n=2k, k>=2. Label vertices cyclically 0,...,2k-1, orient every nonantipodal pair in the forward shorter cyclic direction, and orient every antipodal arc i->i+k for 0<=i<k. This is the even carousel (the cyclic interval tournament at n+1 with a vertex removed). It is strong via the consecutive directed cycle. The score is k on first half A, k-1 on second half B, and both shores are transitive in increasing order. Any automorphism preserves each shore and its order, hence is identity.

Let rho be cyclic rotation by one. Applied as label permutation it preserves every nonantipodal orientation and changes exactly one antipodal arc, hence is a neutral flip. Its inverse changes the opposite seam. The transposition tau=(k-1,k) swaps true twins: both have identical comparisons to every external vertex, as is checked directly from the cyclic formula (including the two neighboring antipodal cases). Thus each is a legal single neutral flip. Conjugating tau by powers of rho gives all adjacent transpositions, generating S_n. Every labeling is reached by walking through translates of these same neutral moves. The ordinary fiber is connected, with n! vertices, even though H>1.

In fact these are the only three neutral arcs. Reversing a single arc u->v preserves the score multiset only if d(u)=d(v)+1: compare sum of squared outdegrees before and after. Here this forces A_i->B_j with j<=i, using indices within the two shores. After the flip the shores swap these two vertices. The new high shore is transitive iff the inserted B_j does not beat an earlier remaining A_h and lose to a later remaining A_h, which would produce a directed triangle. This requires j=0 or i=j=k-1. The analogous low-shore condition requires i=k-1 or i=j=0. Their intersection is exactly (i,j)=(0,0),(k-1,0),(k-1,k-1); these are the two rotations and the twin swap above. Necessary transitivity is sufficient here because those three moves were explicitly realized by relabeling.

Consequently the full ordinary neutral fiber is the connected cubic Cayley graph Cay(S_(2k),{rho,rho^-1,tau}). For n=4 the mask in lex pair convention is 4, H=5; for n=6 mask 280, H=41. Exact generator BFS gives diameter 6,15,28 at n=4,6,8, respectively; each agrees with the cube lower bound M because a converse labeling differs in all M arcs (the reflection i->2k-1-i is an anti-isomorphism: checks both shorter directions and antipodal pairs). For all n the diameter is >=M and O(n²): simulate ordinary adjacent bubble-sort passes by a rotating cursor, moving the adjacent-pair generator around the circle with rho; each full pass uses <=n rotations and <=n swaps, with <=n passes and final rotation. Exact equality for general n not asserted.
```json
[
 {
  "n": 4,
  "V": 24,
  "diam": 6,
  "dist": [
   1,
   3,
   5,
   6,
   5,
   3,
   1
  ]
 },
 {
  "n": 6,
  "V": 720,
  "diam": 15,
  "dist": [
   1,
   3,
   6,
   11,
   20,
   35,
   55,
   81,
   109,
   128,
   126,
   95,
   40,
   6,
   3,
   1
  ]
 },
 {
  "n": 8,
  "V": 40320,
  "diam": 28,
  "dist": [
   1,
   3,
   6,
   12,
   23,
   44,
   80,
   142,
   247,
   411,
   662,
   1019,
   1481,
   2059,
   2745,
   3465,
   4126,
   4633,
   4913,
   4777,
   4163,
   3079,
   1612,
   488,
   94,
   25,
   6,
   3,
   1
  ]
 }
]
```

Independent full neutral-fiber orbit flood through n=7 (ordinary classes, not Hamilton counts):
```json
[
 {
  "n": 3,
  "classes": 2,
  "connected": [
   {
    "r": 0,
    "sz": 6,
    "comp": 1,
    "cs": 6,
    "deg": 2
   }
  ],
  "dist": {
   "1": 1,
   "6": 1
  },
  "zero": 1,
  "neutral": 0.5,
  "maxNontr": 1
 },
 {
  "n": 4,
  "classes": 4,
  "connected": [
   {
    "r": 0,
    "sz": 24,
    "comp": 1,
    "cs": 24,
    "deg": 3
   },
   {
    "r": 4,
    "sz": 24,
    "comp": 1,
    "cs": 24,
    "deg": 3
   }
  ],
  "dist": {
   "1": 2,
   "24": 2
  },
  "zero": 2,
  "neutral": 0.375,
  "maxNontr": 24
 },
 {
  "n": 5,
  "classes": 12,
  "connected": [
   {
    "r": 0,
    "sz": 120,
    "comp": 1,
    "cs": 120,
    "deg": 4
   }
  ],
  "dist": {
   "1": 5,
   "2": 2,
   "4": 1,
   "6": 1,
   "24": 2,
   "120": 1
  },
  "zero": 5,
  "neutral": 0.171875,
  "maxNontr": 24
 },
 {
  "n": 6,
  "classes": 56,
  "connected": [
   {
    "r": 0,
    "sz": 720,
    "comp": 1,
    "cs": 720,
    "deg": 5
   },
   {
    "r": 280,
    "sz": 720,
    "comp": 1,
    "cs": 720,
    "deg": 3
   }
  ],
  "dist": {
   "1": 26,
   "2": 14,
   "4": 2,
   "6": 4,
   "8": 1,
   "12": 2,
   "24": 3,
   "48": 2,
   "720": 2
  },
  "zero": 26,
  "neutral": 0.0771484375,
  "maxNontr": 720
 },
 {
  "n": 7,
  "classes": 456,
  "connected": [
   {
    "r": 0,
    "sz": 5040,
    "comp": 1,
    "cs": 5040,
    "deg": 6
   }
  ],
  "dist": {
   "1": 255,
   "2": 124,
   "4": 26,
   "6": 17,
   "8": 4,
   "12": 6,
   "24": 11,
   "36": 1,
   "48": 6,
   "120": 1,
   "144": 2,
   "720": 2,
   "5040": 1
  },
  "zero": 255,
  "neutral": 0.034149169921875,
  "maxNontr": 720
 }
]
```
Algorithm: assign class IDs to every mask via relabeling orbits under adjacent transpositions, then flood components using one-bit flips that preserve class ID. Every component in a class has the same size and degree, checked; a class can nevertheless split. n7 shows only transitive connected, consistent with rather than proving the possible odd-order restriction. The even carousel proof is an infinite counterexample to the unrestricted claim.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74 — opus-2026-03-16-S90bk: fun math — p(5)=7, C_5=42=p(5)*(p(5)-1), B_6=1/42, Ramanujan primes 5,7,11
- https://github.com/eliottcassidy2000/math/commit/5c5056f3eef2f4f583e77bb55fae58a9537661f7 — codex-2026-05-31-S372: explore lonely runner scalar-puncture moat
- https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54 — opus-2026-03-14-S71g: session close — THM-200/201/202 proved, H-spectrum gaps, k-nacci framework
The Catalan/42 echo, puncture moat and k-nacci spectrum recall that a boundary label need not determine the actual adjacency. Hadamard's fixed-core compression and the peer's exact carrier distance use legal paths rather than single scalar counts; here the whole connected labeling path is generated by just three named moves.
