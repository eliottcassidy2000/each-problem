# The sharp per-run constant is 2/3, not 3/4

Source: [math Session 217, reversal product and run defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md). The source gives a deliberately nonsharp 3r/4 bound and an alternating test family. The same recurrence yields the exact supremum of defect at each run budget.

Let u_j be the reversed fractional prefix before one-run j, of length ell_j. Put v_j=(1−(1−u_j)2^(−ell_j))/2, the state after that run and one zero. For an interior run u_(j+1)≤v_j, because extra zeros halve the state. At the last run define u_(r+1)=v_r, appending a virtual zero. Write d_j=u_j+(1−u_j)2^(−ell_j) for the run contribution to delta. Then

    d_j = 1+u_j−2v_j,
    v_j ≥ (1+u_j)/4,
    d_j ≤ 2/3+(2/3)(u_j−v_j) ≤ 2/3+(2/3)(u_j−u_(j+1)).

The second inequality in the first line of bounds comes from ell_j≥1; subtracting d_j from 2/3+(2/3)(u_j−v_j) gives (4v_j−1−u_j)/3 exactly. Telescoping, with u_1=0, gives delta≤(2/3)(r−u_(r+1)).

There is a sharper finite bound because a large last state is not needed for optimality: without changing the number of runs, the alternating word (10)^(r−1)1 is the unique maximizing *core*, ignoring leading/trailing zeros. To prove this, extra interior zeros lower the next u and every later u, and each later run contribution is increasing in u. For a run, increasing its length raises its post-run state by Δ>0 while lowering its own contribution by 2Δ. The next run's contribution can gain at most Δ, subsequent ones at most Δ/4, Δ/16, and so on, since the transition across any run and its following zero has slope at most 1/4. Thus all later gains are at most (4/3)Δ, strictly below the immediate loss. Every maximizing run has length one and every interior zero gap has length one. The archived alternating formula therefore gives exactly

    max(delta | r one-runs) = 2r/3 − 2/9 + 2/(9·4^r).

For r=0 the value is zero and every all-zero word qualifies. For two padding words this replaces the two separate 3/4 run penalties by the exact alternating envelopes. It tightens the reversal-product remainder but does not provide the missing three-core occupancy theorem. The mechanism is a discounted future gain competing with an exact immediate loss; it parallels the archived first-hit carry work without making any claim about actual Collatz trajectories.
