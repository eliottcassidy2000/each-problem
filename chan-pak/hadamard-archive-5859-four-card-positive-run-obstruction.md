# Archive pass 2 (5859): positive run coefficients forbid the proposed two-slot cancellation

**Status:** new all-order scoped obstruction, Chan–Pak open. Historical input [four-card fractal seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_card_fractal_seam_20261208/README.md), immediate predecessor [positional rigidity](hadamard-archive-5858-four-card-positional-rigidity.md). Its equal parallel response differences C−B and E−D suggested a fixed quotient separator to cancel their mixed term at distinct slots.

## Coefficient lemma

For a nonempty child T, F(q)=P_q(T) counts ordered q-slot covers allowing empties; write F(q)=Σ_r G(r) binom(q,r) where r slots are nonempty. All G(r)>0 for 1≤r≤|T|, by splitting a Hamilton path.

The two parallel edits have the same difference ΔF=q²[F(q+1)−F(q−1)]−2qF(q). Pascal and q binom(q−1,r−1)=r binom(q,r) give for b_r(q)=binom(q,r):
Δb_r=q² binom(q,r−1)+(r−2)q binom(q,r).
For r=1 this vanishes; for r≥2 both summands are nonnegative in the binomial basis and the first is strictly positive at r−1,r,r+1 (use q binom(q,k)=k binom(q,k)+(k+1)binom(q,k+1) twice). Therefore for any |T|≥2 the nonempty-run differences ΔG(r)>0 exactly for 1≤r≤|T|+1, zero above. In particular ΔG(1)=P₂(T)−2H(T)>0.

## No fixed quotient can cancel the two physical slot edits

Take ANY quotient tournament Q with two distinct marked vertices i,j, insert independent choices of the parallel four-card edits on nontrivial children T_i,T_j, and keep all other nonempty children A_k fixed. In the increasing-response orientation at both slots,
H_11−H_10−H_01+H_00 ≥ H(Q)[P₂(T_i)−2H(T_i)][P₂(T_j)−2H(T_j)]∏_(k≠i,j) H(A_k)>0.

Proof: each spanning path compresses to a quotient walk of maximal consecutive block runs. A walk with r_k runs of label k has exactly ∏G_k(r_k) lifts; this follows from assigning ordered nonempty child paths to the named run positions. Taking the two Boolean differences replaces the i,j factors by ΔG_i, ΔG_j. Every resulting summand is nonnegative. The H(Q) quotient Hamilton paths have exactly one run at each label, giving the displayed lower bound. Reversing one edit changes the sign but not nonvanishing. More generally replace H(Q) by P_q(Q) for the q-slot cover mixed difference; the same quotient covers contribute with one run per label.

Thus the proposed fixed separator cannot work for these same edits, regardless of quotient arity or placement. A new physical construction must either use a response difference with mixed signs in the nonempty-cover basis, make one edit identically zero, or retain the common single marked slot where the original linearity holds. This is a constructive necessary filter, not an obstruction to all Chan–Pak selectors.

Cross-index: [marked equality and score seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anonymous-score-seam-and-equality-contraction-budget.md) distinguishes named from anonymous data; [64-tiling weighted gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/64-tiling-sudoku-shadow-weighted-gluing.md) separates independent XOR addresses from actual weighted responses; [triangle-circulation translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) retains a contrast rather than unsigned totals; the [63 numerical index](https://github.com/eliottcassidy2000/numerology/tree/main/63) is a shared-number lead, not a proof of attainable counts. No new numerical census is needed for this all-order basis proof.

Next falsifiable test: find and classify the first physical edits whose ΔG has both signs, then test quotient walks for equal-step cancellation under the required size and height conditions.
