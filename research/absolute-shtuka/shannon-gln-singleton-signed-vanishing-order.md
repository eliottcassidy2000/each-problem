# StableSort signed consistency: exact defect polynomial

Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451, entire files AbcConjecture/Foundations/DiagonalArgument/Boxes/{RadixSort/Reduction.lean,RadixSort/SortedConsistency.lean,RadixSort/StableSortComplexity.lean,StableSort.lean,SurvivingTerms.lean}. PairConditions.lean defines Mate, PairCheckIndicator and Cons. Read actual source bodies; not an independent Lean build.

Reduction implements addition of local budgets under product and contraction of a supplied graph reduction (pay card μ); SortedConsistency's Near uses last active record and needs Adj (key classes contiguous among active rows), not merely arbitrary order. StableSortComplexity pads with inactive rows and surjective payload coordinate map; sorting graph obtains an index assignment with nτ auxiliary bits and checks ordered pairs (key, original index). SurvivingTerms combines occupancy classes under stated W,a,j,k,T hypotheses and uses the explicit bound (j+1)^6 2^j ≤64·8^j. None of these is an unconditional arithmetic conjecture proof in isolation.

## Exact signed-certificate partition function

Use the literal aux assignment of StableSort.lean pairCheck_eq_sum_signed_consistency. Each input record has an active bit, a direction bit, a key and payload. The auxiliary payload is the original payload multiplied by active; an inactive row has both auxiliary direction-code vectors zero. Each active row forces its own direction-code vector to e(j) in F_2^(k+1), with injective labels e(j) and first bit zero. Its other vector is free until Cons forces equality of all auxiliary payloads and both direction-code vectors within equal active keys. The sign of the row is (-1) to the sum mod2 of the two first bits (sg 0).

For a formal variable z replace the negative sign on a row by −z and the positive sign by 1. Sum over the SAME feasible witnesses (before sign cancellation); denote this polynomial P(z).

If one active key class has unequal payload or two records in the same direction, P≡0. Indeed consistency would equate unequal payloads or distinct forced injective labels. Otherwise every active key group is either a singleton, or a pair of opposite directions with identical payload. Let s be the number of singleton keys. Then exactly
P(z)=2^(ks)(1−z)^s.
Each valid pair forces both vectors with leading bits zero, making its sole contribution 1. Each singleton has a free opposite-direction vector: 2^k choices for each first bit, giving 2^k(1−z). Constraints are independent between distinct keys; the inactive group contributes 1 even if original payload mismatches, because it is masked to zero. With distinct variables z_i per row, the product is exactly 2^(ks)∏_{singleton i}(1−z_i). This is a direct finite algebraic factorization of the actual feasible assignment model, not a new reduction circuit or claimed Lean theorem.

Consequences over characteristic zero:
* With no hard collision, there are 2^((k+1)s) unsigned feasible certificates. If s>0, exactly half have either sign.
* The exact multiplicity of the vanishing at z=1 is s. The coefficient of (1−z)^s is 2^(ks), and the marked first nonzero mixed partial names exactly the unpaired records. A pair of same-direction records or a payload clash is instead identically zero at every z.
* Deleting one member of a valid pair creates a factor 2^k(1−z); deleting both leaves no factor. Inactive padding is invisible. Thus at least s record repairs/additions are needed to pair all s singleton keys if keys and directions of surviving records are fixed and changes are single-row insertion/deletion. Exactly s suffice by inserting one opposite mate for each.
* At z=1 this recovers only the original zero/one test. The derivative detects singleton defects but not hard collisions, which need a distinct register.

The extra sign coordinate is not cosmetic: it provides the exact factor 1−z. This is a finite inclusion-exclusion mechanism with a literal defect rather than a heuristic energy.
