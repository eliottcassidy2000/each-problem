# GLn InstanceStep static audit: exact paired mask inventory

Complete pinned source read (constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451): Boxes/InstanceStep.lean, Boxes/InstanceStep/{BitCounts,CutBound,Defs}.lean. This is a scalar/counting extension, not a Lean build or ABC assertion.

In Defs, AuxiliarySlotIndex x has two special Bool slots and x+1 ordinary slots. The auxiliary selection satisfies hv≤1 (weight on the two special slots; CutBound expands hv accordingly), and total weight≤1+(x+1)hv. For hv=0 there is either no ordinary slot or one, contributing 1+(x+1)z by weight. For hv=1 choose one of two special slots and any subset of x+1 ordinary ones, contributing 2z(1+z)^(x+1). Each of the two transfer shores chooses at most one of x+2 transfer kinds (or none). Consequently the exact admissible-mask enumerator on an active item, under these local hypotheses alone, is

 P_x(z) = [1+(x+1)z+2z(1+z)^(x+1)] [1+(x+2)z]^2.

At z=1 count M=(x+3)^2 (x+2+2^(x+2)), rather than 2^(3x+7) arbitrary masks. Every active mate orbit has size two (flag_ne_one_of_inv_of_fixed); prod_pairCheckIndicator_eq_valid_mate shows the two full mask/auxiliary banks agree. Inactive rows have all masks, auxiliary bits and half-axis data zero. For a fixed valid mate involution with P active pairs, there are exactly M^P admissible named masks ignoring remaining net tests. Their total physical mask Hamming-weight enumerator is P_x(z²)^P. This isolates an exponential rather than just additive saving in any implementation explicitly summing the actual mask bank.

If selected auxiliary slots each grant w bits and transfer kind c grants c*w shared half-axis bits, prod_test enforces equality along active mates. The local support-only augmented count per active pair is exactly

 [1+(x+1)2^w+2·2^w(1+2^w)^(x+1)] [1+Σ_{c=0}^{x+1}2^(cw)]².

This is a count of all assignments satisfying these support and mate-equality rules, not necessarily terms with nonzero Lc. The two possible initial orientations of an actual active pair are already fixed by Inv; no extra factor of two charged. The full source's name_cut also needs the norm and actual transfer hypotheses, which this combinatorics does not supply.

Exact scalar card(HalfAxisShareIndex x w)=2wΣ_{c=0}^{x+1}c=w(x+1)(x+2), from the dependent-sum cardinality in BitCounts.card_Sh. Source uses bound 2(x+2)^2 w. Thus size_le's loose internal bracket s+xw+card(MaskAndAuxiliaryIndex)+card(HalfAxisShareIndex) can use exact
 s+(3x+7)+w[x+(x+3)+(x+1)(x+2)]
 = s+(3x+7)+w(x²+5x+5).
Under w≥3x+7 it is ≤s+w(x²+5x+6)=s+w(x+2)(x+3). This is strictly smaller than the 5(x+2)^2(s+w) used in the source proof. No assertion that the whole inst_of C can be lowered without rechecking every imported bound.
