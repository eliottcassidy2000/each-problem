# GLn star-move source pass: exact active-port and heavy-block tariffs

2027-01-01. Pinned constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451. Six complete source modules read (not a Lean kernel replay): [StarMove.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/StarMove.lean) and submodules Block, Crossing, Links, Stages, UpperBoundCost. All below concern the source's literal finite cost algebra, using its hypotheses; no ABC or global geometric conclusion.

## Three sharpenings before normalization

1. In Crossing.lean, crossing_isGadget bounds the four-corner total by 52c+4, using 12c+(1+c) per corner. However crossActive and crossingBlockOp explicitly require v in {0,2}. If R=nb(xS row c st), only those two corners have active cells, exactly 4c+R each (both below z under 8c<=z). They alone have up to c nontrivial active-block operations, while all four may have an optional constant check. Therefore the very same counted cost is at most **10c+2R+4<=26c+4**. No alternative gadget is needed. In Stages.cross, c=bc(a,b)=floor(min(a,b)/4), so 8c<=a+b; summing over disjoint paired loads gives at most (13/4)B+4|Gd||X|, compared with the source's 13B+4|Gd||X|. Use ceiling or natural-number inequality 4*cost<=13B+16|Gd||X|.

2. Links.bd_sum currently uses 3 times the old total. The five widths ld(b,μ) sum exactly 8c+R+(a-4c)+(b-4c)=a+b+R<=2(a+b). The src b p permutations preserve sums, and ordinary StarMoveIndex contributes exactly its old widths (only p=0 is nonzero). Hence **bd_sum <=2 sum n** rather than 3 sum n. This bound is sharp on a light bank with a=b=4c and all blocks choosing the row of size 8c, at the width-sum level (not necessarily for the optimizing orientation).

3. UpperBoundCost.cost_loadSumSq_heavy_le proves
cost μ(opt μ') <=(1+δ) cost μ'(opt μ') +(1+δ^-1)*25∑f²
for μ'=light(μ,f). Its earlier light lemma divides cost by 1279. Therefore the coefficient in the final divided inequality can remain **25/1279** (the written theorem relaxes it to 1). In fact Minkowski on the nonnegative load vector gives
cost μ(opt μ)/1279 <= (sqrt(A)+5 sqrt(S/1279))²,
A=∑(a²+b²)/640+|Gd|, S=∑ f²,
or the same Young inequality with coefficient 25/1279. The choice opt μ is no worse than opt μ'; if opt μ'=false, the heavy correction acts only on the other row and no heavy cost increase is needed. These are upper bounds for the exact source cost, not assertions the final normalization theorem automatically takes the new constants.

Stages.heavy counts only j<bc(a,b); with n<=z we have f<=c<=floor(z/4), not merely z. The source's flag proof gives global ∑ f<=2σ, so ∑ f²<=2σ floor(z/4). The sharp budget-only envelope uses capacities c_i of the marked pairs: sort c_i decreasing, set H=min(2σ,∑c_i), fill each capacity in order until H exhausted. Convexity or majorization proves the resulting sum of squares is maximal: every prefix of sorted feasible f is bounded by min(H, sum of largest corresponding c_i). The extremizer can realize the two equal flag budgets by assigning the H marked heavy cells to two flag types with at most σ each. In the weaker uniform-cap model with C=floor(z/4)>0 the exact upper is C² floor(H/C)+(H mod C)², H=min(2σ,number_of_pairs*C); for C=0 the bound is zero. This retains the actual block count, not a freely chosen physical phase.

Combining the two independent heavy gains gives coefficient (25/1279)*2σ floor(z/4) in the source's pre-normalization (1+δ^-1) term in place of 2zσ. This is at most 25/5116 of the old coefficient, a factor >204 improvement at that specific step. The literal total cost, light term, and normalization error must still be propagated.

## Evidence / scope
Block.lean: three bits encode two light and two flagged states, valid excludes simultaneous flags; idle only zero. Crossing.lean: slot rank injection and fill inverse keep named passes; exact split-load formula R_true+J=8c, R_false=3c+5J+5f. Links.lean: source permutations and width-sum identity; Stages.lean expands, crosses and settles with Good flag bound; UpperBoundCost.lean controls the two-row optimum; wrapper takes ε with (1+ε)^2=1+δ and normalizes at 640/1279. The stronger counts use the existing finite inequalities and definitions, not added axioms. The complete modules were read; no Lean rebuild or drop-in theorem substitution claimed.
