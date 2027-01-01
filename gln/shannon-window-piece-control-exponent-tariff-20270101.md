# GLN PieceSystems Control: explicit arithmetic exponent compression
Actual complete pinned source [Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Windows/PieceSystems/Control.lean), 8,064 bytes. Read fn_cell, fn_op, activeItems_computed_from_index, fn_item_description, control_size_le₂ and fn_window_control through EOF. This is source-level semantic arithmetic, NOT a Lean build or independent verification of the imported occupant-list theorem.

The control uses a decoded observable at a selected site, then packs named active items. Its local selector size is
 L=(|Λ|+1)(2(m+2^m)+16(2^m)^2).
Under the actual fn_window_control assumptions J=m+1, |Λ|<=2^m, γ>=1, q>=2^J γ+1, let Z=2^m. Then m<=Z, Z+1<=2Z, and q>=2Z+1. Hence L<=40Z^3<=5q^3<=q^4 for q>=5. The source uses q^10; the local arithmetic does not require it.

For its subsequent cardinal budget write A=|Wi|·|WindowPlace|<=Nq, B=|Wi|·|Slo|<=Nq², D=|Σ WindowClassPlace|<=Nq, Z'=2^J γ+1<=q and s+u<=q for the two description alphabets. The literal total is
 2 D Z' (s+u) + N (q^10)^100 + 32(2 A Z' s+B u).
The first term is <=2Nq³. The final bracket is <=2Nq³, not 3Nq³, since 2 A Z'<=2Nq², B<=Nq² and s+u<=q. Thus the entire cost is <=N(q^1000+66q³)<=Nq^1001 for q>=2. This directly sharpens the arithmetic inequality used in control_size_le₂, without changing source's local q^10 choice.

Moreover if one reuses the imported fn_occupant_lists at q^4 in place of q^10, all the scalar inequalities shown in the calling proof are monotone lower-bound inequalities in the budget; L<=q^4 is the only nonlinear selector-size check. The analogous cost becomes N(q^400+66q³)<=Nq^401. This is a proposed source-level compression, conditional on replay of the imported lemma's exact requirements and recompilation; unlike the explicit cardinal arithmetic, the changed Lean theorem is not asserted checked.

Relation to HN: this is a literal finite alphabet budget in a named selector/occupant composition, not compactness of the infinite physical carrier. The recent [product-square marked cut](https://github.com/eliottcassidy2000/each-problem/commit/0ea01b1b6fc1b01418e4a721cce746e7aa9dc56b) and [rank-four sparse vs complete closure](https://github.com/eliottcassidy2000/each-problem/commit/42107a30db0abc0d388b538b1e6be8e2cac5f98a) distinguish improving a finite cost from proving a global realization. No number-field conclusion claimed.
