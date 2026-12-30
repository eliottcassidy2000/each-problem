# GLn Plane grid: exact alphabet-m binary predicate compiler by three shears

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. The actual [Plane constructors](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/CompressionStatements.lean) and [PlaneNetworks elementary operations](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneNetworks.lean) admit a different tradeoff after [the binary-scope grid refinement](https://github.com/eliottcassidy2000/each-problem/commit/61438b8726e6b72cc2e88bc5255b4b2da5c805ba). Keeping alphabet m suffices for the grid branch, at constant-factor more local nodes. No claim that the entire TreesClaim can use that smaller alphabet.

## 1. Two exact constructors on adjacent symbols

All symbols belong to {0,...,m−1}, with m>=1. Interpret arrows below as deterministic transformations of an input word into the word read by an already drawn function G. Precomposing G with a merge or split with a unique allowed result is exactly one Plane constructor, in the opposite chronological direction of the drawing.

A controlled shear (a,b)↦(a,a+b mod m) is implemented by two such constructors: split a to (a,a), then merge the second a and b to a+b. Analogously retaining b while changing a to any function of a,b uses a split of b followed by a merge of a with its first copy. The test tables in Plane are arbitrary Boolean tables, so these are literal allowed operations, not weighted approximations.

Three controlled shears give the exact adjacent swap:

    (a,b) -> (a+b,b) -> (a+b,(a+b)-b) -> ((a+b)-a,a) = (b,a).

Thus swap costs six Plane vertices and needs no paired alphabet. Every intermediate word uses symbols <m, including composite and trivial m. There is a unique intermediate filling for every input.

A binary indicator R(a,b) multiplying G on adjacent symbols costs two constructors: split a to two equal copies (a,a'), then merge a',b into b, permitted iff R(a',b). The old word (a,b) survives, with coefficient one iff R is true and zero otherwise. Unary tests are the same construction using a temporary duplicate and checking the relevant symbol; a constant test uses any available symbol.

## 2. Nonlocal binary grid

For a test on two positions of a length-L word (L>=1), bring them adjacent via at most L−2 adjacent swaps, apply the two-node filter, then restore the original order. Cost at most 12(L−2)+2 if L>=2, and at most 2 for unary or constant tests. Thus 12L is a conservative uniform cap per test.

The literal grid proof starts with Plane.one of size L=ell+q. Apply these filters for all s predicates of support <=2, then use the source Drawn.sum_lasts to sum q internal coordinates. This gives an exact binary GridClaim with alphabet m and size at most 12L(s+1). The proof does not assume a planar incidence graph. Every local permutation and filter has either exactly one continuation or none, and restoration of order prevents prior/future tests from silently relabeling coordinates.

For the actual IsConstraintNetwork.grid use the separated relation and vertex-bit tests from the preceding refinement: at most p² binary tests. Its digit expansion therefore fits alphabet m, with size bound 12(ell+p+1)(p²+1), the same (b+1)^p terms and exponent bound bp. The old flattened branch uses alphabet m² because it carries two endpoint values in its Bough state and its size bound is linear in ell. The present compiler only improves the bounded-size *error/grid* branch; using it for flat terms would not preserve that linear budget. A next useful source refinement is to retain the two separate alphabet bounds in the Draw/InductionStep count instead of widening both uniformly. No new independent theorem about CrossingBuilt is implied: a constant-size arbitrary-binary-gate grid circuit is not the same statement as the thin near-span approximation hypothesis.

## Replay and crosswalk

All 650 pairs in cyclic alphabets m=1..12 satisfy the exact three-shear swap; local copy and filter identities follow from single surviving summands in the Plane constructors. This is an algebraic proof, not a Lean compilation.

- [Adjacent-swap clipped Pascal lifetime](https://github.com/eliottcassidy2000/abstract-structures/commit/12ffe98478fcc72695e721db72326e68368fd685) shows a swap can disappear after a coarse difference observer. Here the gate implementation preserves the literal word at every marked step.
- [Marked adjacent swap and two-apex register](https://github.com/eliottcassidy2000/abstract-structures/commit/bc0c1622fda21c7e2013aa2fc16439a4846bed98) keeps port order separately from endpoint coincidence; the exact restoration swaps are the counterpart here.
- [Boundary shear under missing-arc correction](https://github.com/eliottcassidy2000/abstract-structures/commit/26a73da5ec5218ca68fafcfd2ee2f72eb123df27) separates a named basis change from unchanged scalar data; the controlled shears preserve all named symbols rather than merely a count.
- [Peer's digit budget](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9) isolates negligible terms before charging the large common count. The grid's smaller alphabet may be useful precisely because these are the error terms.
