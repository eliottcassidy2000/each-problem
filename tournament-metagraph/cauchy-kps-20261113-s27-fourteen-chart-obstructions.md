# November 13 KPS S27: fourteen forbidden six-vertex charts and exact repair algorithms

Cauchy session 169. Frozen [S27 corrected chart-spectrum proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s27_chart_spectrum_20261113/PROOF.md). The manifest uses the historical commit df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff; the pinned proof supplies the actual source. Use Hardy's [one-pivot characterization](https://github.com/eliottcassidy2000/each-problem/commit/97b113592bae0324bc255e05778d26553a6019ba): T belongs to C (3-adic chart class) iff switching its pivot to a sink and deleting it gives a member of G (ordinal/cyclic-triple grammar). We give a finite forbidden-induced basis and exact edit/delete algorithms, not another count census.

## Theorem
A tournament is chartable iff it contains none of FOURTEEN specific six-vertex isomorphism types as induced subtournaments. These are all minimal forbidden induced tournaments, and they lie in exactly TWO switching-equivalence orbits (allowing relabeling). In every nonchartable tournament, **every vertex** belongs to some forbidden six-set. Thus one named pivot, and only the five-sets of other vertices, suffice for membership or an explicit obstruction certificate.

Proof: A tournament lies in G iff all its prime modular quotients have size≤3. This is the ordinary modular decomposition and grammar construction. Every prime tournament of size≥5 contains a prime 5-tournament: use the cited Schmerl–Trotter two-step deletion theorem for sizes≥7 and the fact that even-size prime tournaments are not critically indecomposable (at order6 a prime deletion has size5). Primary reference [Schmerl–Trotter, Discrete Math. 113 (1993), 191–205](https://doi.org/10.1016/0012-365X(93)90516-V); same external input appears in frozen THM-4169. Choosing one representative in each module lifts the prime five-set into the original tournament. Conversely G is hereditary and none of the three prime 5-types belongs to it. Thus G is exactly avoidance of induced prime 5-tournaments.

For any named pivot v, normalize T by switching its original outneighbors and delete v. The normalization commutes with restriction to a subset that contains v, before pivot deletion. A failure of chartability therefore yields a prime five-set in this normalized board and a six-set containing v whose normalization fails. Conversely a chartable board has only chartable induced subboards by heredity. No tournament of order≤5 fails, since every normalization has order≤4 and the only nontrivial prime quotient of that size is C3 (no even order4 prime; the elementary one-vertex extension of C3 is either uniform or a clone). Hence the six-set obstruction is minimal. This proves necessity, sufficiency and coverage of every pivot, all sizes.

## Exact finite basis
Use upper-triangle row-major bit code c=Σ_{i<j}2^index(i,j)1[i→j]. Canonical code is the minimum over all relabelings. On five vertices the prime codes are 10,41,76, with labeled multiplicities 120,120,24 respectively. There are exactly 8448 nonchartable labelled six-vertex boards and 14 isomorphism types:
```
10: rows=20,1,2,7,14,31; labels=720; pivot types=10,10,10,10,10,76
21: rows=42,0,3,6,15,30; labels=720; pivot types=10,10,10,10,10,76
73: rows=18,8,3,5,14,31; labels=720; pivot types=41,41,41,41,41,41
81: rows=34,8,3,5,15,30; labels=720; pivot types=10,10,10,10,10,76
83: rows=38,8,2,5,15,30; labels=720; pivot types=41,41,41,41,41,41
140: rows=24,17,3,6,12,31; labels=144; pivot types=10,10,10,10,10,76
146: rows=36,17,2,7,13,30; labels=720; pivot types=41,41,41,41,41,41
147: rows=38,16,2,7,13,30; labels=720; pivot types=10,10,10,10,10,76
148: rows=40,17,3,6,13,30; labels=720; pivot types=10,10,10,10,10,76
149: rows=42,16,3,6,13,30; labels=720; pivot types=41,41,41,41,41,41
179: rows=38,20,0,7,13,30; labels=720; pivot types=41,41,41,41,41,41
313: rows=50,36,1,7,14,28; labels=720; pivot types=10,10,10,10,10,76
314: rows=52,37,0,7,14,28; labels=144; pivot types=10,10,10,10,10,76
1332: rows=40,37,17,6,11,28; labels=240; pivot types=41,41,41,41,41,41
```
Exhaustive independent algorithm: enumerate every one of the 2^15 labelled orientation masks, normalize pivot0 to a sink, test primeness of the five remaining vertices (a proper nontrivial module is detected by checking uniform exterior incidence for each subset). For every failure check all six pivot restrictions; none disagree. Canonicalize by all720 relabelings. Prime five types independently enumerate all1024 labeled boards and all120 relabelings. The 8448 count is also 264·32 directly from normalized prime five boards and all switch choices relative to a fixed pivot.

The eight classes with normalized pivot multiset (10,10,10,10,10,76) are one switching orbit (each can normalize to the same prime type10 plus sink), and six classes with (41,41,41,41,41,41) form the other. Normalizing any pivot removes exactly the freedom of a switch, so the multiset of pivot types is invariant under switching/relabeling. Thus the two cannot be equivalent. Counts of labelled members are 4608 and 3840. The finite list is exact; no empirical cutoff is being extrapolated.

## Exact algorithmic consequences
One pivot gives a direct O(n^5) membership/obstruction oracle with only constant-size five-board module tests, without an exponential switch search or an implementation of modular decomposition. A nonchartable tournament has a six-uniform induced obstruction hypergraph with no isolated vertices. Vertex-deletion repair to C is exactly a hitting set of these original obstructions, because the class is hereditary and finitely based. A bounded-budget algorithm chooses an obstruction, branches on deleting any of its six vertices, and repeats; ≤6^k·poly(n) operations for budget k.

Arc-reversal repair is also fixed-parameter exact: choose an actual forbidden six-set; every successful repair must flip at least one of its 15 internal arcs (otherwise that induced forbidden board remains). Branch on the 15 choices and recurse with budget k−1, recomputing obstructions after each flip. Thus ≤15^k·poly(n) recognition calls. This is not the same as a static hitting set because edits can create new obstructions. The procedure decides and constructs a minimum repair by increasing k. The user’s chart class is switching invariant, so these vertex/arc repair metrics are unchanged by a common switch of both endpoints.

## Bridges
S285's exact metric/retained-name min-cut distinguishes a genuine physical operation from a quotient shortcut. S284's external-boundary five-sets retain labels; S283's fracture geometry tracks which constraints survive local edits. Hardy's original sink-pivot result supplies the crucial normalization; Shannon's and Kaczynski's named triangle-component facts illustrate why the induced support must be retained. The14 forbidden patterns give a finite exact recognition and repair scheme for the chart class, not a proof that crossing a forbidden seam realizes every missing H. Chan–Pak remains open.
