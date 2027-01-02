# Filled odd-graph homology: all-order multiplicity-free Specht decomposition

Credit [Euler's equivariant trace formula and S7 replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798864340152339) and [integral deck homotopy type](https://github.com/eliottcassidy2000/each-problem/commit/017d4a5eac10bbb701b55e7ef79444f3f38bed97). Let Y be the filled middle-level incidence cover of KG(2r+1,r), r>=2, and tau its complement-swap deck map. Put N=2r+1. The two rational homology representations H2(Y;Q)^+ and H2(Y;Q)^- are explicitly multiplicity free as S_N-modules.

Define
    U = direct sum_(l=1)^(r-1) S^(2r-1-l,l,1,1)
    V_j = S^(2r-2-j,j,1,1,1)   (1<=j<=r-1),
where S^lambda denotes the Specht module of partition lambda over Q. Then
    H2^+ = U direct sum (sum of V_j for even j)
    H2^- = U direct sum (sum of V_j for odd j).
Thus the common part is exactly the four-row bank; the five-row bank is separated by second-row parity. This is an actual isomorphism of semisimple rational S_N-modules, not just an alternating trace formula or an integral simultaneous splitting.

## Chain representations

The rational permutation module on k-subsets of a 2k-set decomposes multiplicity-free as sum_j S^(2k-j,j), j=0..k. Complement is scalar (-1)^j on the jth summand: filter by functions 1[S subset I], |S|<=j, and use inclusion-exclusion under complement to obtain this leading sign on the successive quotient. This is the usual subset permutation module / Young rule.

C0 has bottom and top r-set vertices after identifying top with the complement. The deck eigenspaces C0^+ and C0^- are each the r-subset module for S_N, hence both sum_j S^(N-j,j), j=0..r.

C1 is indexed by ordered partitions (S,k,U), sizes r,1,r. Orient bottom to top. Deck swaps S,U and negates orientation. Thus C1^+ is induced from the odd-j complement summands of the r-subset module on the other 2r labels, and C1^- from the even-j summands, with the singleton label trivial. Induction to S_N adds one box by Young branching.

C2 is indexed by (S,T,U) of sizes r-1,3,r-1, with orientation the sign on the cyclic ordering of T. Deck swaps S,U and translates the hexagon orientation by a half-turn, so preserves it. Hence C2^+ is induced from the even-j complement summands S^(2r-2-j,j), j=0..r-1, tensored with the sign representation on T; C2^- uses odd j. Multiplying the Schur function by e3 adds a vertical strip of three boxes by the Pieri rule.

Since Y is simply connected and 2-dimensional, in the Grothendieck group H2^±=C2^±-C1^±+C0^±-delta_+(trivial).

## Exact cancellation

A two-row shape (N-l,l), 1<=l<=r, arises in C1 from adding the one box to the first row at j=l or the second row at j=l-1. These have opposite parity, so exactly one is present in each C1 sign, cancelling the corresponding C0 contribution. The one-row shape N is cancelled by C1^- at j=0 and by H0 in the plus read.

Every three-row shape (2r-j,j,1) in C1 comes from adding one new row at j>=1; it also occurs in C2 from j-1 by adding one box to each of the two old rows and one new row (at j-1=0 interpret the second row as new). The parity reversal matches C1 with C2 on both deck signs, so these too cancel.

What remains in C2 is the four-row shape (2r-1-l,l,1,1) for l=1..r-1, obtained by adding a box to the first row and two new rows at j=l, or to the second row and two new rows at j=l-1. Each sign keeps exactly one of these two choices. The five-row shapes V_j come only from adding three new rows, hence are retained exactly at the originally selected j parity. At j=0 this operation has only four rows and is already in the l=1 common family. No other shapes arise from a vertical strip of three. This proves the formula, with all multiplicities one.

For r=2 the common Specht module (2,1,1,1) has dimension4; the minus read adds the alternating line. For r=3 the common (4,1,1,1) and (3,2,1,1) have dimensions20 and35. The plus read adds (2,2,1,1,1) of dimension14, while the minus read adds (3,1,1,1,1) of dimension15. Thus the exterior-35 filled carrier has homology dimensions69/70, but its one-dimensional difference is a difference of *different irreducibles*, not a trivial summand. Hook-length checks at r=2..6 give (plus,minus)=(4,5),(69,70),(650,651),(4850,4851),(31745,31746), as required by the Euler counts.

The ordinary homotopy wedge and Z[C2]-module classification does not preserve this full S_N action. No automorphic or physical HN claim follows.
