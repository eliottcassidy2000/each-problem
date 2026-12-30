# GLn Division/Narrow: a tariff-10 branch preserving the original cut budget

Pinned source: constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This composes [Euclid's exact internal-edge refund](https://github.com/eliottcassidy2000/each-problem/commit/8a9977c689877607e94b597b124fdce0b84b1706), [Lagrange's exact divided report tariff](https://github.com/eliottcassidy2000/each-problem/commit/937e7370773e27e373cc52005547bbf80fc4b178), and [Parmenides' coordinatewise counter tags](https://github.com/eliottcassidy2000/each-problem/commit/2982af197b10c57288fe67a0d7c090989a58f235). All source mathematics, not a compiled patch; no claim about the global proof.

## 1. General lean tariff, exact mass and cut accounting

Use the literal source `Cubic.Move`, but replace lean threshold 12 by a fixed integer a>6 in both Choice and Move (and the corresponding kernel/top-choice construction). For a surviving color B, the exact internal-edge refund gives

    M'_B <= (a-1) M_B - (a-2) n_B.

Here M_A=n_A+g sum_{C!=A}w_AC; all weights are exact symmetric named incidences. The source's idempotent Move and maximal rank rule still exist, with exactly the same greedy proof. Steps.unique depends on positivity and strictly increasing ranks for competing centers, not on 12. No change to its uniqueness, inside-fiber or connectedness arguments.

For a color state put U=cut c, U'=cut(pi o c), and let X sum old directed exterior weights emanating from moving colors, Y sum weights of those colors to their selected stationary centers. Source Stage.Move.cut_le's three inequalities become

    U-U' >= 2Y,
    g X <= a g Y,
    a g U <= 2 a g X + W,

where W=sum over directed nonzero inter-color edges of min(M_A,M_B). The third follows by the same source best-choice argument: if both endpoints stay, the smaller mass cannot afford the larger ranked endpoint's weight (otherwise it would move); if either moves, its contribution is charged to X. Source Euler.sparse and layer cake sum_min_le give W<=6(|G|+gU+gamma Q0) whenever all current masses <=Q0. Consequently

    a² g U' <= (a²-a+6)g U + 6(|G|+gamma Q0).

The eventual contraction ratio is 1-(a-6)/a². With a=12 it is 23/24 and equilibrium coefficient 1. It is safe to trade that exact equilibrium coefficient for a different storage cap, provided the advertised final cut bound is restored.

## 2. Exact choice a=10: preserve the original PiecesClaim inequality

Choose

    a=10, s=17(k+3),
    Q0=2^(55(k+3)-1), Q=2 Q0=2^(55(k+3)),
    d=p.a+55(k+3)+1.

All integer quantities; k>=0. The initial singleton mass is at most 2^(k+2), and the refund gives at most 2^(k+2)9^t after t rounds. Since 9^17<2^54, for t<=s this is bounded by Q0. No need for Q0 itself to be an advertised vertex cap; Q is larger.

Let X_t=g*cut(c_t). The a=10 cut recurrence is 100 X_(t+1)<=96 X_t+6(|G|+gamma Q0). Its equilibrium bound is (3/2)(|G|+gamma Q0). By iteration and X_0<=2^(k+2)|G|,

    X_s <= (24/25)^s 2^(k+2)|G| + (3/2)(|G|+gamma Q0).

The exact integer inequality 2*24^17 < 25^17 implies the transient coefficient is at most 1/2. Therefore

    X_s <= 2|G|+(3/2)gamma Q0 <= 2|G|+gamma Q.

This is precisely the **original** final cut budget in Cubic.IsTrue/PiecesClaim; no change at all to their advertised inequality. PiecesClaim's legs count adds g*ls.length as before, because the actual labelled-port relation is unchanged. The piece cardinalities fit Q, rank values fit 2^(p.a+1)Q=2^d, and the source uniqueness, connectivity and coverage proofs use the same named fields, with updated widths.

The two integer inequalities were directly checked (9^17=16677181699666569<18014398509481984=2^54; 2*24^17<25^17). No asymptotic estimate is needed for the Division proof itself.

## 3. Source interface and downstream composition

Source locations: `Division/Defs.lean` Choice, Par.{s,Q,d}; `Division/Stage.lean` Move, exists_move, colourClassMass_comp_le, cut_le; `Division/Ranks.lean` Steps.unique, Move.steps, exists_true; `Division/Pieces.lean` label encoding and Labels.only; `Division/Main.lean` piecesClaim, divisionClaim. These were directly read on the earlier pass. In Division/Main the numeric expression 69(k+2) defining the existential piece cap changes to 55(k+3); because the final cut inequality is identical, the original divisionClaim target remains valid. None of the label uniqueness proofs depends on the numerical tariff. The polynomial predicates in RibbonCutting use Choice/Step consistently; changing only the proof estimate while leaving these definitions at 12 would be invalid.

In RibbonCutting/System.lean, the old Large.k_le 69(k+2)+2<=h becomes 55(k+3)+2<=h. It still gives 4Q<=2^h. The literal h_b=d(s+1) remains <=h² by the same bound (p.a=2h and 3(s+1)<=h follows from 55(k+3)+2<=h). The Easy/Short/accessor proofs in RibbonCutting/PolynomialCircuit use the explicit formulas for s,d,Q, not a hardcoded lean factor. All other field types, tag maps, weights and coverage stay the same. No custom port radix change required.

Use Lagrange's improved schedule k=4tC+3 (h=16^t), g=8h^C and B=max(4,55C+1). Then

    Q=2^330 h^(55C).

The precise RibbonCutting/Glue.sum_report inequality and Words.card_le, together with positive report degrees, give

    sum_R (deg(a)+1)/N
       <= 4h^(B+C)/g + 2gamma Q/(Ng) +2h³
       <= h^B/2 + 2^328 h^(55C+1-C)+2h³,

even using the original gamma=Nh. Remaining exponents <=B-1 (also C=0); hence Small follows eventually. Fits still needs 3Q<=h^B and h³<=h^B, both eventually true. All Large assumptions are eventual since k=O_C(log h); h_b=O_C(h log h), and source literal keys retain their O_C(h log h) bit widths.

Thus **Narrow B=max(4,55C+1)**, saving an additional 14C against Lagrange's 69C+1 without changing the advertised cut coefficient. Parmenides' coordinatewise counter tags use the same O_C(h log h) key-width, fixed bag padding and cyclic updates, and therefore give final eventual width B+4 = **55C+5** for C>=1 (8 for C=0). The original proof works with a fixed tariff 12; this variant requires consistent changed definitions and an altered proof of Stage/Ranks, not a one-line substitution. It is not compiled.

## 4. Why tariff ten is useful

For fixed a>6, a continuous round coefficient targeting factor 2 per k is log(2)/(-log(1-(a-6)/a²)). The asymptotic exponent before final integer rounding is 1+log2(a-1) times that round coefficient on the growth part, i.e. 1+log2(a-1)*log(2)/(-log(ratio)). For a=9,10,11,12 it is approximately 56.099,54.825,55.563,57.342. We do not claim global optimality of tariff 10 for every possible nonconstant schedule. Here the integer choice s=17(k+3) and Q=2^(55(k+3)) suffices with *exact* formulas and the original downstream inequality.

Three historical lenses: [nested lattice accounting](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) (growth budget and storage are distinct), [boundary versus interior error](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [marked internal overlap](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The stronger sharp surface rank is compatible, saving additional exact seam cost but not needed here. Next: varying lean tariffs by round or improving the graph sparsity moment; no global GLn/RH conclusion.
