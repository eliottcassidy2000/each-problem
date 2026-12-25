# S71b — a regular triangle-conflict graph forces a prime tournament

Source [Opus S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). Let T be a regular tournament on n=2m+1≥3. For arc xy write L_xy for the number of directed triples containing it. Each vertex lies in m(m+1)/2 directed triples: count arcs from its outshore into its inshore using regularity. For a directed triple C, inclusion-exclusion gives its conflict graph reflexive degree

D(C)=3m(m+1)/2−Σ_(e∈C)L_e+1.

The sum K(C)=Σ L_e also equals the number of columns where the three indicator adjacency rows are not all equal. Indeed regular row weights imply Hamming distance between rows x,y is 2L_xy (for x→y, the y-only outneighbors are exactly the cyclic completions). Sum the three distances; each nonconstant column contributes 2. Thus K(C) = n−number of vertices outside C uniformly dominating C or dominated by C.

## Structural consequence
If the conflict graph on cyclic triples is regular, K is constant, and T has no proper nontrivial module. Proof: a module M of size b>1 in a regular tournament is internally regular (every vertex sees the same outside contribution). Hence b is odd ≥3 and M has a directed triangle. Its K is ≤b, since all outside columns are constant. There is a cross arc x→y with x∈M,y outside, because the internal and global degrees imply exactly (n−b)/2 outside outneighbors. Every arc in a regular tournament lies in a cyclic triangle (L≥1 by the common-outneighbor formula); a cyclic triangle containing x→y necessarily uses its third vertex z outside M since all M vertices dominate y. In that triangle every column from M is nonconstant, as y and z have opposite orientations to M, and the two columns y,z are also nonconstant. Thus K≥b+2, contradiction. In fact any proper regular module forces a conflict-degree range of at least 2. This excludes all nontrivial regular lexicographic inflations, even with unequal internally regular module sizes.

At K=n, no triangle has an outside uniform vertex, so every in/outshore is transitive. The regular tournament is then carousel: fix root, order its transitive shores; regular cross row and column sums force the triangular Ferrers matrix. Conversely carousel has K=n; in the cyclic interval each arc of forward distance s has load s, and the three gap lengths sum n. Doubly regular tournaments give K=3(n+1)/4 instead, constant by equal arc loads. No proof that these are the only alternatives in general.

## Exact finite cyclic bank
For every odd n≤31 and every skew subset S of Z_n, compute L_s directly as #{z : z−s∈S and −z∈S}. Check K=L_a+L_b+L_c for every a,b,c∈S with a+b+c=0. Compare the entire hit set (not merely its size) with all unit multiples of {1,...,m}, and additionally ±QR for primes n≡3 mod4. They coincide on all 65,534 connection sets:
[
  {
    "n": 3,
    "boards": 2,
    "hits": 2
  },
  {
    "n": 5,
    "boards": 4,
    "hits": 4
  },
  {
    "n": 7,
    "boards": 8,
    "hits": 8
  },
  {
    "n": 9,
    "boards": 16,
    "hits": 6
  },
  {
    "n": 11,
    "boards": 32,
    "hits": 12
  },
  {
    "n": 13,
    "boards": 64,
    "hits": 12
  },
  {
    "n": 15,
    "boards": 128,
    "hits": 8
  },
  {
    "n": 17,
    "boards": 256,
    "hits": 16
  },
  {
    "n": 19,
    "boards": 512,
    "hits": 20
  },
  {
    "n": 21,
    "boards": 1024,
    "hits": 12
  },
  {
    "n": 23,
    "boards": 2048,
    "hits": 24
  },
  {
    "n": 25,
    "boards": 4096,
    "hits": 20
  },
  {
    "n": 27,
    "boards": 8192,
    "hits": 18
  },
  {
    "n": 29,
    "boards": 16384,
    "hits": 28
  },
  {
    "n": 31,
    "boards": 32768,
    "hits": 32
  }
]

Replay: enumerate binary masks choosing precisely one of i,n−i for each i=1,...,m. For each a,b in S, c=−a−b modulo n; when c∈S accumulate K. Keep masks with a singleton K set. Generate expected sets via unit multiplication and QR, then compare sorted step sets. The displayed finite census is not a classification beyond n=31; cyclic difference sets outside this range and noncyclic DRTs are separate.

Relation to [Gauss's ranking collision](https://github.com/eliottcassidy2000/each-problem/commit/cbd58b594b1a52565eaca3ad4546c39678080553) and Euler's named edge-disjoint triangle certificates: arc incidence retains the three *joint* loads, which scalar triangle-incidence histograms discard. Here one less-informative degree histogram is still enough to rule out modules by a strict local separation. This is no homology or Hamilton extremality assertion.
