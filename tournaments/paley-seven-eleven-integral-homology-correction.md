# Paley 7 and 11: exact integral distinct-vertex homology
Transfer 430, [Opus S40](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945). The archived high chain ranks were computed with floating Gram eigenvalues. We replace those with exact unit elimination, and additionally compute the full root-moving boundary, not just forbidden ranks. The [all-DRT Omega4 proof](https://github.com/eliottcassidy2000/each-problem/commit/1e9d4ff3bf1b98b517bc49ded993eafa40aeaf32) confirms the first four chain ranks abstractly.

**Finite exact theorem, distinct-vertex convention.** For P7, the only positive-degree integral homology is H4=Z^6. For P11, the exact result is instead H5=Z^5, H6=Z^15, all other positive-degree groups zero. Both have H0=Z. No torsion. In particular the archived P11 single top-degree prediction H8=Z^10 fails in this convention, although its chain dimensions and Euler characteristic 11 are correct. This proof does not analyze ordinary nonconsecutive-repeat path homology or an all-prime law.

## Method
[Exact JavaScript replay](https://github.com/eliottcassidy2000/each-problem/blob/6a67a0fdcff7f4dcb2130a5a767341519db17076/tournaments/paley-integral-path-homology-replay.js) performs only safe integer operations and checks that no nonzero residual matrix remains after pivoting on +1 or -1. Original paths are enumerated in the fixed-root chart by their square-step lists, forbidding every repeated vertex. A forbidden face can only delete an interior vertex and retains the root. Thus forbidden matrices J_k split by translation into identical integral per-root matrices. Keep each actual integer column transformation while clearing a pivot row, then delete its column and row. This is a unimodular elimination: after clearing the pivot row, its column's other entries could be cleared by unimodular row operations which do not affect the other columns. Every remaining zero column gives a basis vector of ker J_k. In original allowed-path coordinates, the projection to its surviving free column indices is the identity: every other term is on an earlier pivot index. Hence this projection is an integral inverse to the kernel basis inclusion on Omega_k, not a numerical least-norm reconstruction.

For the true allowed differential, translate each kernel basis vector to every root; for each path, take its signed literal boundary including deletion of the first vertex, and project onto the surviving allowed free coordinate at the actual new root. Since a chain is in Omega, all forbidden contributions cancel. Since d²=0, d(Omega_k)⊂Omega_(k−1). The projection is therefore the exact differential in the integral kernel bases. Crucially, the actual changing root in the first face is retained. Eliminate this full integer differential with the same unit rule. The code uses Markowitz (sparse product score) for pivot order, but no numerical tolerance.

If every pivot is a unit and the residual is zero, the image is saturated in the target chain lattice, so also saturated in its cycle sublattice. All integral homology is consequently free, with rank C_k−r_k−r_(k+1).

## Results
For P7, per-root chain dimensions [1,3,6,9,9,6,3]. Full differential ranks (k=1..6): [6,15,27,36,21,21]. Unit elimination leaves zero residual in every degree.

For P11, per-root chain dimensions [1,5,20,70,205,460,700,690,450,180,30]. Full differential ranks (k=1..10):
    [10,45,175,595,1660,3395,4290,3300,1650,330].
Every differential has zero residual after unit pivots; maximum coefficient magnitude during elimination never exceeds 4. Per-root forbidden ranks at k=2..10:
    [5,40,225,970,3270,8045,13945,15565,8615].
All forbidden elimination coefficients have absolute value at most 1. For k=5 the full kernel dimension is 5060, so 5060−1660−3395=5. For k=6 it is 7700, so 7700−3395−4290=15. The k=8 rank is 4950−3300−1650=0. Euler alternating sum 1−5+15=11 as expected, which explains why that scalar did not detect the old higher-degree error.

## Independent character audit
Separately evaluated the kernel-basis boundary matrices over F23 at translation characters 1,2,4 (2 has exact order 11, and 4 is a square power). At k=1..7 the respective rank triples are
    (0,1,1),(5,4,4),(15,16,16),(55,54,54),(150,151,151),(305,309,309),(390,390,390).
For each of these, the full rank agrees with the integral unit-pivot result, using the equal nontrivial character ranks in this concrete calculation. The critical difference begins at degree 6: the old one-sector extrapolation cannot by itself determine the trivial sector. Even for the nontrivial sectors, degree7 rank 390 rather than 391 changes the homology. The main certificate is the all-root integral elimination, not a character extrapolation or Euler cancellation.

The recorded computation establishes these integral groups for distinct paths. It would take a separate argument to transfer to homotopy type, or to the unrestricted regular-path convention.
