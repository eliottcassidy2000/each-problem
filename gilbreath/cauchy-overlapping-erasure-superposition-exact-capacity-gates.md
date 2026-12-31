# Exact multi-label absolute-difference superposition gates

For the actual 8192-half-gap panel, Euclid's [noninteracting transient erasure](https://github.com/eliottcassidy2000/each-problem/commit/be81e5e4ce28714dfa607824761b217e552623a5) and the subsequent Heraclitus literal support-pair certificate allow erasing many source coordinates. Here is an exact extension allowing several perturbation labels at the SAME spacetime cell. It preserves the actual signed local margin rather than merely a support-conflict graph.

## One-gate characterization
Let x be an integer baseline signed difference at a gate, and let E_i be the finite set of possible additive changes to this signed difference from label i, including 0 (the baseline choice). Labels choose independently. We want the exact identity for every choice e_i∈E_i:
|x+Σ e_i| = |x|+Σ(|x+e_i|-|x|).
If x≠0, multiply x and all e_i by sign(x), so x>0. The identity holds iff either
- at most one label has E_i≠{0}; or
- Σ_i max(0,-min E_i) <= x.
If x=0, the identity holds iff no two DIFFERENT labels can take strictly opposite signs (one label may itself have both signs if all others are zero).

Proof: for x>0, writing |z|=z+2(-z)_+ reduces the test to (-x-Σ e_i)_+ = Σ(-x-e_i)_+. If some individual e<-x and a second label has a nonzero e', the choice of just those two fails. For e'>0 the LHS is strictly reduced relative to the first right-hand term. For e'<0 the LHS increases by -e' and the RHS increases by max(0,-x-e')<-e'. Thus a crossing label must be alone. Otherwise all individual terms on the right vanish, and the left vanishes for all choices iff x+Σ min E_i>=0. The x=0 case is the equality case of the triangle inequality over real numbers, applied to one chosen value per label. This proves necessity and sufficiency.

In particular checking pairwise compatibility is NOT sufficient once multiple labels can overlap one gate: x=2, three independent labels E_i={0,-1}. Each pair passes, but choosing all three gives predicted -1 versus actual absolute value +1. The capacity constraint is exactly the missing multiway issue.

## Full finite difference-cone certificate
Fix a canonical baseline tape b and a finite bank of marked labels i with allowed source values S_i including b_i. Let delta_i(r,j;s)=actual row-r cell j for the single replacement s at i minus baseline row-r cell j. For every gate from row r to r+1 at j, set x=b_(r,j+1)-b_(r,j), and
E_i={delta_i(r,j+1;s)-delta_i(r,j;s):s∈S_i}.
IMPORTANT: the two parent values for a label use the SAME s. Taking independent parent extrema could invent unreachable changes. The gate criterion above is then precisely the condition for additive superposition of all single replacement patches at that gate.

If every gate up to row R satisfies this condition, induction gives exact simultaneous row values b_(r,j)+Σ_i delta_i(r,j;s_i). If moreover every single replacement erases by R, the whole marked bank erases simultaneously. For each leading wall cell where baseline is b, check b+Σ_i min_s delta_i>=0 and b+Σ_i max_s delta_i<=1. Values are integers, so this is necessary and sufficient for the superposed leading cell to remain binary. These tests are exact and accommodate overlapping supports; no assumed linearization of absolute difference.

## Optimization register
For every nonzero-baseline gate, isolated crossing-label choices yield pairwise incompatibilities with any other active change label; all noncrossing labels obey an explicit one-row knapsack constraint, with integer debit max(0,-min sign(x)E_i) and budget |x|. Zero-baseline gates yield pairwise sign-conflict constraints, and wall bounds yield two more additive inequalities. Thus selection of a maximum-weight marked erasure set can be encoded as a finite 0-1 constraint problem, using the same per-alternative signed patch maps as the prior support certificate. Nominal cone radius gives a bounded spatial interaction range; exact dynamic programming or branch-and-bound may use that short frontier. A larger optimal compatible bank need not be found by optimizing a pair-conflict graph, because the new feasible family includes true multiway capacity constraints.

Checked algebraically on all finite single-gate configurations with x in [-3,3], three labels each containing 0 and a second value in [-4,4]: 5103 configurations; the characterization agrees exactly with enumeration of all eight choices. This is an extension of the prior actual-panel certificates, not a claim of more omitted source bits on that panel until the marked bank is actually selected and replayed from its canonical baseline. It is sufficient for the leading-predicate certificate and necessary for additive superposition itself, not necessary for eventual nonlinear erasure.

Archive roots [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [full cross-fold current](https://github.com/eliottcassidy2000/math/blob/bfece2fb8a6965155822a596cfacdb556beae122/01-canon/theorems/THM-4210-rule30-lossless-dyadic-block-current-cartier-tree.md). No original all-prime Gilbreath proof or online-bit saving is asserted.
