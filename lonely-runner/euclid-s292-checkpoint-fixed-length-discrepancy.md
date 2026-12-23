# Opus S292 checkpoint addendum: fixed-length discrepancy extrema and native phase feasibility

Archive record 3791 (pass 80 of candidate records), [July15 checkpoint 0423052](https://github.com/eliottcassidy2000/math/commit/0423052d16f55b43e9bb57ebecd4bb65b9a5e216). This receipt actually starts July14 and claims HYP-6720 on the same THM-755 Fourier-envelope session as earlier [archive record3765/pass54 S292](https://github.com/eliottcassidy2000/each-problem/blob/main/lonely-runner/euclid-s292-bernoulli-bridge-and-divisor-averages.md). It is a duplicate-session descriptor, not an independent historical discovery. We reconcile it while adding a different theorem not in the earlier transfer: extremal physical grid discrepancy with all individual interval lengths fixed, and its exact realization test. Count this as one reviewed manifest record and one new research extension, not another distinct original archive session.

Let G be a union of disjoint half-open circle intervals of prescribed lengths ell_i>0, total μ≤1. For a dilation clock v, put L_i=v ell_i, b_i=floor(L_i), f_i={L_i}, B=Σ b_i, F=Σ f_i, K=v−B, and p=#{i:f_i>0}. The physical grid occupancy at phase t is
  N(t)=B+Σ_i 1_{A_i}(t),
where A_i is the residual circle arc of length f_i determined by the fractional scaled start. This is the actual point count of the v-grid, hence 0<=N<=v. Write R(v)=v² disc_v(G)=Var_t N(t). This is the finite-probability bridge from prior S292, with *shape fixed* rather than just number of components.

## Exact extrema and physical realization

For all placements,
  {F}(1−{F}) <= R(v) <= min(U,F(K−F)),
  U=Σ_(i,j)min(f_i,f_j)−F².
The lower bound is the two-adjacent-integer variance inequality. The first upper bound maximizes every pairwise covariance: intersection length <=min(f_i,f_j). The second uses the true count cap J=N−B∈[0,K], so E[J²]<=K E[J]. In particular the raw pairwise envelope can be impossible even though every fractional arc is individually valid.

**The lower bound is attained for every prescribed length list** if intervals may touch (union of at most r components): arrange all intervals consecutively as one arc. Its count is floor(vμ) or ceil(vμ) and fractional mean {F}={vμ}. If exactly r separated positive components are required, this remains the infimum by perturbation whenever μ<1; no assertion of attainment with arbitrarily small but positive gaps is needed.

**The pairwise upper U is attained iff Σ_i ceil(L_i)<=v**, equivalently p<=K. Proof of necessity: equality forces all positive residual arcs nested up to measure zero, since all pairwise intersection inequalities must be equalities. Their smallest positive arc lies in every other one, so there is positive phase mass with J=p. The actual count cap K then requires p<=K. For sufficiency place each positive interval starting at the same fractional scaled phase, with integer-cell reservation of ceil(L_i); place integer-length scaled intervals in the remaining reserved cells. Positive residual arcs are nested. Total reservations fit by assumption. All intervals are genuinely disjoint; if one wants positive gaps and μ<1, integer-length intervals can be inserted by splitting a positive residual gap without affecting their empty residuals. When p=0 every placement has R=0.

Writing f_(1)<=...<=f_(r), U=Σ_i(2(r−i)+1) f_(i)−F². Moreover the exact loss from U at any placement is
  U−R(v)=2 Σ_(i<j)|A_(i) \\ A_(j)|,
using that sorting. Thus the quadratic envelope defect is the directed inclusion failure in the residual-arc Ferrers order, not a spectral heuristic. If the nesting maximum is impossible due to cell capacity, at least one nonzero inclusion defect is unavoidable. The bound F(K−F) can be strictly tighter.

## Arbitrary prescribed phase chart: exact finite feasibility

For any specified cyclic order of the original intervals and any desired residue starts s_i mod1, define
  g_i^*={s_(i+1)−s_i−L_i} in [0,1)
with the last successor the first. Actual scaled gaps must be g_i=g_i^*+integer_i, integer_i>=0: these are precisely the possible nonnegative differences from interval end to next residue start. The available scaled gap budget is v−ΣL_i. The difference v−ΣL_i−Σg_i^* is automatically an integer by telescoping the s_i. Hence the phase chart is realizable in that cyclic order iff
  Σ g_i^* <= v−Σ L_i.
For strict positive gaps use g_i^*=1 instead when the residue is zero; all other formulas persist. This is a complete physical feasibility test for a proposed marked phase chart, not just a count of formal arcs. Order choice, if not prescribed, remains a separate finite combinatorial optimization. The nesting capacity criterion above is independent of order and is exact for the upper envelope.

## Verification / context

Enumerated all scaled quarter-grid length lists for r=2,3, v=1..4 with positive sizes and sum at most v, and all cyclic integer-grid gap allocations; 1,060 length systems, 11,888 arrangements. Direct integer variances verified the exact minimum and the maximum-U capacity iff (not claiming U when infeasible).

Prior S292's Bernoulli jump-pair law and THM-755 envelope, S296 denominator tomography, and S112's slope-group averaged discrepancy are distinct levels: fixed lengths now supply a sharp nonasymptotic occupancy capacity constraint. Peer S250/S201's named height weights illustrate analogous capacity-vs-measure distinctions; S109's two-vacancy corridor tests an exact physical obstruction where a nonnegative formal script fails. This is a finite discrepancy theorem, not uniform O(r) pointwise LRC or Collatz convergence.
