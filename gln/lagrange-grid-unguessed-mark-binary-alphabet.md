# GLn grid alphabet: one unguessed mark and separated binary tests lower m^4 to m^2

Pinned constantterm/gln revision 9924a353b78b2920c20fdf585ae0e302d6206451. Source: [PlaneNetworks.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneNetworks.lean) (actual Drawn.row and gridClaim), [CompressionStatements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/CompressionStatements.lean), [Trees/PatchesWiringsGrids.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PatchesWiringsGrids.lean) (actual IsConstraintNetwork.grid), [Trees/PlanarNetworks.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlanarNetworks.lean), and [Trees/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Main.lean). This is a source-level mathematical refinement, not a compiled patch or independent RH verification.

## 1. General GridClaim with max(1,a) rather than a+1

The literal GridClaim uses alphabet m^(a+1) for any test supported on <=a variables. The actual Drawn.row requires mD <= m', where D is the number of row-guess states sigma. Its exact row expression sums F(ys) over sigma satisfying all column-local tests ok(sigma,i,ys_i). The source encodes the *whole* support S of size <=a into sigma, giving D=m^|S| and extra factor m for the current coordinate.

Instead, if S is nonempty, choose a distinguished physical index p0 in S. Encode only values on S' = S\{p0}, using D=m^(|S|-1). At an ordinary column i, test that the local value y equals the corresponding guessed values for all p∈S' with pos(p)=i. At the column i=pos(p0), evaluate the original predicate on the full S-word reconstructed from the stored guess on S' and the *current local value y* at p0. Coordinates outside S can be set to zero by DependsOn. At the other columns this second test is true. For any fixed input word, exactly one guess passes the coordinate equalities, and it survives the remaining test iff the original predicate holds. Thus the row sum is exactly the indicator-weighted F, with no additional multiplicity. Drawn.row is used unchanged with mD=m^|S|≤m^a. Empty S needs only the unique empty guess and the constant test, so mD=m.

The original induction over all tests and the final sum_lasts need no new bound: replace m^(a+1) by m^max(1,a) in the GridClaim statement. The original 4*(ell+q+1)*(s+1) size bound is unchanged. No new row operations or hidden exact choice are required.

## 2. Actual network grid tests separate into binary supports

In IsConstraintNetwork.grid, for each bit-choice delta : Fin p → Fin(b+1), the source test for an ordered pair (a,c) combines:

- a<c → rel(a,c,y_a,y_c);
- bit delta_a of f(a,x_a,y_a), where x_a is the a-th external leg for a<ell and zero otherwise.

This conjunct depends on as many as three variables. The proof finally rewrites the universal pair tests as *all* binary relation tests and *one* bit test per vertex: the latter was redundantly included at every pair with first coordinate a.

Instead use directly the family indexed by the disjoint union of { (a,c) : a<c } and Fin p. The first tests depend on two internal variables; the second on at most one external and one internal variable. Every test has support <=2, with no extra condition. Number of tests p(p-1)/2+p <= p² for p>=1, and zero for p=0. This preserves the same logical conjunction and the exact bit expansion. Apply the sharpened GridClaim in section 1 at a=2. The actual result is therefore Expanded m (m²) ell k s bT T rather than Expanded m (m⁴) ..., with the source's original size bound k=4*(ell+p+1)*(p²+1), term count (b+1)^p, and coefficient bound bp unchanged. This works even without sparse W: deleting redundant true relations by W could further reduce the number of tests.

## 3. Consequence for the conditional TreesClaim

The flat outerplanar tree branch already ends in alphabet m*m by IsConstraintNetwork.tree; the grid branch now fits that same alphabet. Combining the [one-copy patch wiring theorem](https://github.com/eliottcassidy2000/each-problem/commit/91bfc311a1ebd0b8cd575035bc73c831178429bf) with this gives m=2^(4n) and both branches widened to 2^(8n). The old modular expansion produces at most 2^(4n) terms, so the same Main proof has C=8 (rather than source C=40 or the previous C=16). Keep its old conservative K and length-potential t bounds. For the actual Cut/Tilings family, the retained nb self-inclusion implies degree <=3 and therefore common alphabet 2^(6n). This last C=6 is the restricted-interface result, not the unrestricted TreesClaim.

The theorem remains conditional on the same CrossingBuilt premise. This changes neither which functions can be computed nor the digit identities; it is a cost improvement in the mathematical proof architecture.

## Replay and fresh archive links

Checked 1,000 random finite support predicates (alphabet up to 4, word length up to 5) on 90,241 concrete words. The one-unguessed-coordinate row sum always equaled the direct predicate indicator, including empty support.

- [Primitive gluing using a free last coordinate](https://github.com/eliottcassidy2000/abstract-structures/commit/89f39750f2aa6a042c139b3f21cc6325e7531550): retaining one coordinate at the point of its test replaces a larger simultaneous guess; the underlying arithmetic form theorem is separate.
- [Three-coordinate disjoint dependency masks](https://github.com/eliottcassidy2000/abstract-structures/commit/a62e94db6eb8487c285adefa60c95bd73a4ec1ee): actual scopes, not nominal test arities, determine where peeling is valid. Here the literal conjunction splits into binary tests.
- [One-element spectral gauge](https://github.com/eliottcassidy2000/abstract-structures/commit/8777859703b350d897d879c65358262af5bf3271): one named distinguished constraint can determine what need not be re-guessed, leaving separate certificate checks. This is only an observer analogy, not a spectral argument for the row theorem.
- [Shannon's actual digit source audit](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9): integer cancellation before widening the counting bank is the counterpart here; keep the exact physical row witness and its actual scope before charging the alphabet.
