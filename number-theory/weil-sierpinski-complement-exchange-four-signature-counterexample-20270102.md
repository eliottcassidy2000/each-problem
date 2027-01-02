# Complementary token exchange at arbitrary signature count; first overlapping-pair obstruction

2027-01-02. Extends the multi-axis cover-decomposition compiler in the Sierpiński discussion (not a prime witness).

Let finite universe U consist of distinct anchor factor-order signatures. Every separate token covers a subset of U, with multiplicities, and each bundle is a set of tokens whose union is U. A pack consists of disjoint bundles. In the arithmetic application token supports on one prime axis are nested; hence pruning a bundle to a minimal cover leaves at most one token from any axis. This is compatible with the existing CRT physical-packing construction.

## Complement exchange, no restriction on |U|

Whenever tokens X,Y have disjoint complementary supports (X union Y=U), there exists an optimal pack containing the pair {X,Y} as a bundle. If both are unused, add the bundle, contradicting optimality. If one is used, replace that whole bundle by {X,Y}, releasing remaining tokens. If they are in the same bundle, prune. If they belong to separate bundles C,D, replace both with {X,Y} and (C\{X}) union (D\{Y}). The latter covers because every signature in X is absent from Y and hence covered by another token of D, and conversely for signatures in Y. Thus arbitrary successive complementary matching is globally safe. After each exchange, discard redundant tokens within bundles, so nesting constraints still hold. This is true for four or any number of signatures; the three-signature complementary singleton/pair exchange is not special.

## First overlapping counterexample with four signatures

Let U={1,2,3,4}, and have exactly one of each token X=123,Y=234,Z=24,W=12. No two tokens are disjoint complementary. The pair X,Y covers U, but consuming it leaves Z,W with union {1,2,4}, so greedy takes only one bundle. The two disjoint covers {X,Z} and {Y,W} attain 2. Thus a residual overlapping-pair greedy rule already fails, without needing a three-token cover. This is an abstract resource counterexample (can restrict to one available digit per independent axis), not a claim about all factors of any specific Sierpiński candidate anchor.

For the isolated 4-signature all-size-two token subclass there is nevertheless a complete formula. First greedily remove all complementary pairs; in the residual every distinct 2-support intersects every other (disjoint 2-subsets of four signatures are complements). A pairwise-intersecting edge family is contained in a star or a triangle: for two meeting edges ab,ac, any further edge must contain a or be bc; if bc occurs, no edge using a fourth point can meet all three. A triangle cannot cover all four. A star can cover all four iff it contains all three spokes, and then the optimum number of residual covers is exactly the minimum spoke multiplicity. Add the number of consumed complementary pairs (and universal singletons, if present). This is an exact 4-signature subclass, not general order-profile saturation.

Three archive parallels: https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2 (complementary six-site pairs); https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a (all-conflict table); https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (overlap weights).
