# S320: sharp noisy wedge reconstruction and a sparse fixed query bank

Use the [two-optional-slot local wedge observation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/WEDGE_RECONSTRUCTION.md). A queried unordered wedge {u,v},{v,w} is positive iff it is a directed 3-vertex path. One may put that path in one slot and any Hamilton path on the complement in the second, allowing empty. This is not the one-slot positivity model, in which dark arcs may occur.

**Theorem 1.** The full named two-slot wedge bank on n>=3 sites has binary minimum distance 2n−4 up to global converse. Thus it uniquely corrects any e wrong reads and s erased reads exactly in the guaranteed regime 2e+s<2n−4. There is an explicit local majority decoder using only paths of at most three wedge queries per vote. In particular n−3 adversarial errors are correctable and n−2 need not be.

**Theorem 2.** For odd h=2e+1>=3 and n>=ceil(3h/2), there is a predetermined no-repeat bank of ((h+1)/2)·binom(n,2)+O_h(n) wedge queries correcting e errors, versus the necessary ceil(h·binom(n,2)/2) for any predetermined bank. It is quadratic for fixed error budget rather than the full cubic bank.

## 1. The literal binary cut code

Order the original vertices and write one orientation bit per unordered pair, relative to its increasing orientation. A wedge observation is the XOR of the two pair bits plus a known offset determined by the common vertex. Remove the offset. Thus the bank is exactly the edge-cut code of a query graph whose vertices are the M=binom(n,2) original pairs and whose allowed edges are the line graph L(K_n). Complementing every bit leaves the reads unchanged. A change of orientation on some subset of pair vertices changes exactly the reads crossing its cut. Therefore the distance is the least nontrivial edge-cut size. Erasing s coordinates and changing e has disjoint decoding balls iff 2e+s is smaller than that distance; if not, split a minimum-cut difference into two compatible error patterns after erasing enough positions. This converse uses actual arbitrary pair-bit assignments, hence actual labelled tournaments.

For the full graph, if D is a proper nonempty subset of original pairs, write d_v=number of its pairs meeting v. Then the number of crossing wedges is Σ_v d_v(n−1−d_v). At least two original vertices have 0<d_v<n−1: otherwise every nonmixed vertex is empty or full, with empty/full vertices incompatible along their common pair. If all nonmixed vertices are of the same extreme type, a lone mixed vertex cannot be mixed. Each mixed vertex contributes at least n−2. A singleton pair attains 2n−4. Equality needs exactly two mixed vertices with all others of the same extreme type, so the only minimum cuts are singleton or complement.

## 2. Explicit disjoint comparison paths

Fix one original pair as anchor; recover every other orientation bit relative to it by comparing along 2n−4 pairwise edge-disjoint query paths in the line graph (each vote XORs all the corrected wedge bits along its path).

* Adjacent pairs ab,ac: the direct path; ab→bc→ac; for each d outside {a,b,c}, the paths ab→ad→ac and ab→bd→cd→ac.
* Disjoint pairs ab,cd: the four paths through ac,ad,bc,bd; for each x outside {a,b,c,d}, the paths ab→ax→cx→cd and ab→bx→dx→cd.

All are literal wedges, and no query edge repeats within the comparison bank for a fixed pair. Each wrong read corrupts at most one vote, each erasure discards at most one vote. Hence strict majority is correct under the stated condition. Only the anchor orientation remains arbitrary. Total comparison operations O(n³) using the full bank, with explicit paths rather than solving a global noisy optimization. Reuse of a query in different target comparisons is harmless because each comparison has its own disjoint-path proof.

## 3. Sparse construction for fixed noise budget

Any predetermined graph correcting e errors has minimum degree at least h=2e+1: otherwise one-bit flips in the input have a codeword distance below h. This yields the stated lower bound.

Choose h original hubs A, and m=n−h remaining vertices C, with m>=ceil(h/2)>=2. The core query vertices are the hm pairs (a,c) between A and C. At each c query all binom(h,2) wedges between its hub-pairs. Between consecutive c's query the h same-hub matching wedges. The core graph is K_h □ P_m. Every nontrivial cut splits either two or more columns (at least 2(h−1)>=h edges), exactly one column (h−1 within and at least one matching edge to a uniform neighbor), or no column (at least h matching edges along the path). So its min cut is at least h.

Attach each hub-only pair {a,b} to any h distinct core pairs incident with either a or b; there are 2m>=h choices. Now assign each nonhub pair to its smaller nonhub endpoint c. At each c group the assigned pairs into batches of h, with fewer than h leftovers R_c. In each batch query the complete K_h of those pair vertices, and attach each one via a single wedge to a core pair (a,c), using distinct hubs. Every leftover attaches to all h hub-pairs (a,c). These are legitimate wedge queries on the physical tournament, no repeats.

If a cut splits the core it already has at least h crossing edges. Otherwise take the core side as fixed. A nonempty separated subset of r pair vertices from one full batch contributes r(h−r)+r=r(h−r+1)>=h; a separated singleton attachment contributes h. Thus the entire query graph has distance at least h. Since some attachment vertices have degree h, the distance is exactly h. Decode via h edge-disjoint comparison paths from any anchor (standard integral max-flow/min-cut on the finite query graph), taking a majority. For e=0 the earlier spanning-tree bank is exact and optimal.

The precise query count, with R=Σ R_c<=m(h−1), is
```
m·binom(h,2)+h(m−1)
 +h·binom(h,2)
 +(h+1)/2·binom(m,2)+(h−1)/2·R.
```
At fixed h this is ((h+1)/2)M+O_h(n), within an asymptotic factor 1+1/h of the degree lower bound. This is an upper construction, not a proof of optimal sparse size.

## 4. Checks and connection

197,340 pair comparisons through n=24 verified every path count and literal wedge disjointness; full exhaustive cuts through n=6 gave minima 2,4,6,8 and respectively 6,12,20,30 minimum directed cut sides. Sparse h=3 at n=5,6 used 21,33 queries and exhaustive cut checks give distance three. The proof is all-size.

Three archive lenses:
* [Difference-set criterion](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): each queried comparison is a named difference rather than a scalar deck.
* [Dilation group action](https://github.com/eliottcassidy2000/math/commit/17edc7fc8bd3e0c14d8621d2cf88096eee216da7): one anchor fixes a relative group coordinate, and the common flip remains a genuine symmetry.
* [External inverse-theorem assessment](https://github.com/eliottcassidy2000/math/commit/ab5cfba08650ebe245fecb91651a8b612bcd491f): robust inverse reconstruction and the construction of a desired object are separate claims.

The [adaptive two-stream Collatz observer](https://github.com/eliottcassidy2000/each-problem/commit/3455bd8d90f721e5c85503f11caf45ed47906056) similarly keeps its queried bits and their dependency structure, but its discrepancy budget is probabilistic; our adversarial model is exact. The [named two-ended residue register](https://github.com/eliottcassidy2000/each-problem/commit/0745dc246feea667b0cbdc1962b61ab524f43aa6) has no such freely chosen query graph. Next challenge: a comparable sparse, robust continuation interface that retains the *physical* legal edit at an exact Hamilton-count anchor. This reconstruction theorem neither proves Chan–Pak nor Collatz.

Pinned chronological source S320 7aa86d85a019c1b5744e217af7c38e608234b470.
