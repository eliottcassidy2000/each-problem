# Transfer 1174 — exact finite Hamilton-cap f-vectors and gap law

Source: [Opus March22 S180](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c), pinned index 910. Many of its proposed sub-tournaplexes (fixed regularity, exact score, H≥h) are not hereditary under deletion. For example a directed triangle deletes to an arc, so neither the regular-only nor the H≥3 list is a semi-simplicial subcomplex. The nontrivial valid filtration H≤K is hereditary and has exact finite f-vector structure; [Gauss's cone theorem](https://github.com/eliottcassidy2000/each-problem/commit/79a30a1a2efd4bf9444da70d3e55f953a43789c) identifies its ordered and converse-quotient topology but not the growth of the individual capped ranks.

## Finite SCC core and rational series

Fix integer K≥1. A tournament's strongly connected components occur in a unique total order, and every Hamilton path is a concatenation of Hamilton paths of the components. Thus H is their product. A nontrivial SCC has order at least 3 and H≥its order by rotating a Hamilton cycle (Camion). For any cap, the product of the nontrivial SCC sizes is at most K; their sum v is also at most K (for q≥2, product≥sum since every factor≥3; q=1 is equality). Their number q is at most Q=floor(log_3 K). Delete all singleton SCCs to get a finite ordered core (T_1,…,T_q); the q+1 gaps before, between, after these SCCs are unrestricted strings of singleton components.

Let F_K(n) count labeled tournaments on n sites with H≤K, U_K(n) the unlabeled count, and use the empty object at n=0. Summing over all finite ordered cores of strong isomorphism classes with product H_i≤K (including the empty core) gives
```
Σ F_K(n) z^n/n! = Σ_core [z^v/(1−z)^(q+1)] Π_i 1/|Aut(T_i)|,
Σ U_K(n) z^n    = Σ_core z^v/(1−z)^(q+1).
```
Indeed the singleton gaps of total length n−v have binom(n−v+q,q) compositions; in a labeled tournament each fixed composition and list of classes has n!/Π |Aut(T_i)| labelings. SCC order forbids further permutations of components even when their types repeat. Thus for n≥K both F_K(n)/n! and U_K(n) are exact polynomials of degree Q. Their values are independent of any choice of orientation representative. This is a genuine finite simplex of gap compositions, unlike the numerical fractional-simplex interpretation.

## Sharp leading coefficient from only the 3- and 5-path components

The largest possible Q is attained by Q copies of the directed triangle C3. In a top-degree core with q=Q≥1, each factor H_i is less than 9, because K<3^(Q+1) and all other factors are ≥3. The only possible strong components under this bound are C3 (H=3, |Aut|=3) and the unique strong four-tournament (H=5, |Aut|=1).

For the exclusion of H=7 or any other strong case with H<9: every strong tournament of order n contains at least n−2 directed triangles. Start with a cyclic triangle. A mixed outsider can be adjoined preserving strong connectivity, creating a triangle (follow a path in the old strong set from its out-neighbor to its in-neighbor and use the first crossing). If all outsiders see the old set uniformly, split into the beating and losing shores. Strong connectivity forces an arc from the losing shore to the beating shore; adjoin its two endpoints to add a triangle through every old vertex, preserving strong connectivity. This process proves the n−2 bound. By the [odd-cycle packing formula](https://arxiv.org/abs/2307.05569), H≥1+2c3, so n≥6 is impossible. At n=5 a Hamilton cycle exists, contributing another 2, so H≥9 there too. The strong n=3 and n=4 classes can be checked directly.

Let r be the number of H=5 components in a q=Q core. At most two such replacements can occur because (5/3)^3>3. Define R_K={r∈{0,1,2}:r≤Q and 3^(Q−r)5^r≤K}. Then the actual leading coefficients are
```
F_K(n)/n! ~ n^Q/Q! · Σ_(r∈R_K) binom(Q,r) 3^(−Q+r),
U_K(n)    ~ n^Q/Q! · Σ_(r∈R_K) binom(Q,r).
```
There are exactly two possible breakpoints within each 3-power interval (one or both absent at Q=0,1): 5·3^(Q−1) and 25·3^(Q−2). At Q=0 both populations are transitive, F=n!, U=1. This supplies the leading count for all caps without enumerating all strong boards up to K.

For example cap K=26 has Q=2 and allows r=0,1,2; the unlabeled leading coefficient is 1/2·(1+2+1)=2; the labeled normalized coefficient is 1/2·(1/9+2/3+1)=8/9. At K=27 the next degree is 3, with three triangle components dominant and leading coefficients 1/6 and 1/162 respectively.

## Gap law and top Betti growth

Among uniform labeled capped boards (or uniform unlabeled capped classes), the number of nontrivial components equals Q with probability 1−O_K(1/n) for Q≥1. The top-core list has limiting probability proportional to Π 1/Aut in the labeled setting and uniform in the unlabeled setting. Conditional on a core the gap composition is exactly uniform. Dividing gap sizes by n gives the continuous uniform Dirichlet(1,…,1) distribution on the Q-dimensional gap simplex in the limit (Riemann sums over weak integer compositions). This separates the ordered cyclic core, spectator geometry, and labeling weight. For Q=0 the only gap has all sites.

By Gauss's ordered H-capped cone proof, the top reduced Betti number for the ordinary size-n truncation is the alternating sum of its actual f-vector with augmentation. Since F_K(n−1)/F_K(n)=1/n+O_K(1/n²), the top rank is F_K(n)(1−1/n+O_K(n^−2)). For the oriented isomorphism-class algebraic complex of [transfer 1172](https://github.com/eliottcassidy2000/each-problem/commit/e83bcc2b4ad928f89b04c45fbc4dd107d59e3fbc), the same alternating sum of U_K applies; for Q≥1 it is U_K(n)/2+O_K(n^(Q−1)), by pairing consecutive polynomial values. These are different complexes, and the unordered geometric quotient has extra integral isotropy torsion not represented by its free f-vector.

## Replay

Enumerate every labeled tournament through order 6 (33,868 including the empty object), count all H by end-vertex subset DP and identify strong boards by reachability. For unlabeled classes canonicalize via all vertex permutations. For each cap K≤100 and subcap k≤K compare the enumerated count with the recurrence summing a first strongly connected component of size j and H=h, multiplying the tail count at cap floor(k/h) by its multiplicity and by binom(n,j) on labeled boards. Everything matches (60,600 labeled/unlabeled comparisons). Strong catalogs:
```
{
  "boards": 33868,
  "tests": 60600,
  "sLab": [
    {},
    {
      "1": 1
    },
    {},
    {
      "3": 2
    },
    {
      "5": 24
    },
    {
      "9": 240,
      "11": 120,
      "13": 120,
      "15": 64
    },
    {
      "15": 1440,
      "17": 1440,
      "19": 1440,
      "23": 2880,
      "25": 1440,
      "27": 480,
      "29": 2880,
      "31": 1440,
      "33": 2640,
      "37": 3600,
      "41": 720,
      "43": 1440,
      "45": 480
    }
  ],
  "sUn": [
    {},
    {
      "1": 1
    },
    {},
    {
      "3": 1
    },
    {
      "5": 1
    },
    {
      "9": 2,
      "11": 1,
      "13": 1,
      "15": 2
    },
    {
      "15": 2,
      "17": 2,
      "19": 2,
      "23": 4,
      "25": 2,
      "27": 2,
      "29": 4,
      "31": 2,
      "33": 5,
      "37": 5,
      "41": 1,
      "43": 2,
      "45": 2
    }
  ]
}
```
The explicit tabulation is only through order six; the all-order leading formula above uses the structural strong-H<9 argument rather than extrapolation.

## Cross-index lenses

* [Twisted triangle-module core extraction](https://github.com/eliottcassidy2000/math/commit/b7f771712f886f92f901d948265d8f76faf92036) removes invariant triangle modules with an orbit sign under converse. Here the SCC decomposition is canonical without inclusion-exclusion and the labeled class weight remains exactly its reciprocal automorphism size.
* [Fixed gap triangle budget and finite core](https://github.com/eliottcassidy2000/abstract-structures/commit/426426d7172b3b0b72f4ee0f931a65acd78dcf9f) removes spectators while preserving positive H increment; here a fixed absolute cap controls total cyclic SCC size and gives a polynomial counting law.
* [Cuff-forest criterion and closed ordinal cores](https://github.com/eliottcassidy2000/math/commit/9afed4adcedd854d9d31a5802066cc31fc8886cd) prices the actual connected bundles before collapsing them into a finite witness. The common methodological distinction is between keeping connected incidence and counting its arbitrary disconnected padding, not an Erdős592 implication.

The peer [next-rung converse lens multiplicities](https://github.com/eliottcassidy2000/math/commit/959c394f7480243ce6fe28fb3e3756cb862e2b67) distinguish newly born torsion from persistent old classes. The f-vector leading polynomial cannot detect that split. No general Chan–Pak realization theorem follows.
