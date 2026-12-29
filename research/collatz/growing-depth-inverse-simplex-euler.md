# Uniform inverse-tree bounds at growing odd depth

Extend [the fixed-depth named-target count](https://github.com/eliottcassidy2000/each-problem/commit/fa2ebdd911c58dbc7ca8a9ec8a315fae616b3270). Hold the actual positive odd 3-unit target y fixed in every word; there is no averaging over terminal residues. With L=log₂(X/y)≥0 and r≥1, let A_r count positive odd 3-unit predecessors at exactly r accelerated steps, all intermediate points 3-units. Then

    2^r binom(r+floor((L+r log₂3)/6)−r, r)
       ≤ A_r ≤
    2^r binom(r+floor((L+r log₂6−r)/6), r),

where the lower bound is 0 when its top argument is <r. In particular uniformly for r=o(√L),
    
    A_r = L^r/(3^r r!) · exp(O(r²/L)).

For r proportional to L the two binomial bounds give explicit (generally different) entropy exponents. For example r=floor(L/10) gives A_r≥(X/y)^(0.29) for all sufficiently large L. This is uniform even in the name y.

Proof: at a current unit z the legal exponent set is two classes mod 6, with representatives in {1,…,6}. At each step label them small and large. A binary label and a nonnegative integer k choose the exponent e=e_base(z,label)+6k. This is a bijection between words and independent choices of the two kinds of marks, even though the representative e_base at the next step depends on the exact new integer. The ancestral height x satisfies y·2^E/6^r ≤ x ≤ y·2^E/3^r, where E=Σe. The lower estimate is literal because 2^e z−1≥(2^e z)/2; the upper is immediate. Thus every word with Σk≤floor((L+r log₂3)/6)−r fits under X (use e_base≤6), and every word under X has Σk≤floor((L+r log₂6−r)/6) (use e_base≥1). Count weak compositions with slack by stars and bars, and multiply by 2^r. Words are injective at fixed target and depth by forward determinism, including the exact valuation at every step. For r=o(√L), each binomial product has numerator factors L/6+O(r); summing their log errors gives O(r²/L). For r=floor(L/10), the lower top argument is ((1+0.1 log₂3)/6)L+O(1)≈0.1930827L. Stirling gives lower binary exponent 0.1+0.1930827 H₂(0.1/0.1930827)>0.29, which proves the stated 0.29.

One residue variant is immediate. Fix s≥1 and an admissible inverse prefix of s steps from y (that is, name its exponents, not just its parity), ending at the actual odd unit w. Apply the same bound to the remaining r−s steps from w with L replaced by log₂(X/w). Thus the bounds hold within every such named terminal cylinder; they do not assert the same for an arbitrary prescribed residue on the earliest ancestor. If y escapes, all outputs at this fixed depth have one common phase and genuinely join at y. This remains a result about the conditional fiber of escaping seeds, not a proof that any seed escapes or that the phase is injective modulo joins.

Three related archive ideas: [the width-16 exact ternary shore](https://github.com/eliottcassidy2000/each-problem/commit/e021049da98c60bcd814418d654d5ef6a5535b28) distinguishes a literal state from its count; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) separate a height scale from its marked coordinates; [the exact local Kraft identity](https://github.com/eliottcassidy2000/each-problem/commit/85cd8434d147405d998192ed31f014922ab472af) motivates replacing an independence heuristic by a literal word chart (see the earlier fixed-depth theorem for the corresponding parity-class proof).
