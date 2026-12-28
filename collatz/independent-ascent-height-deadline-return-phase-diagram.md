# Two independent deadlines: complete early ascent-return rate diagram

This generalizes the [Gaussian-edge return](https://github.com/eliottcassidy2000/each-problem/commit/71cb35dae92edd393788212b6528b9e0d9a604d8), [equal-pressure return](https://github.com/eliottcassidy2000/each-problem/commit/1ebe818c3fd9cb7ca693ccf2cc33ead19a4a101b), and [uniform moderate transition](https://github.com/eliottcassidy2000/each-problem/commit/d3523279ffe2553e5d9d31bc8f6e5f40ce9e2714). Their ascent threshold was locked to one Gaussian edge. Here the height and first-passage deadline are independent parameters. This is an exact asymptotic count of physical integer returns entirely inside the original dyadic budget.

Write L=log2 M, T=floor(L-3log2 L), and t=floor(lambda L), 0<lambda<1. Sample n uniformly from [M,2M). Let E be the event of reaching n exp(r L) by t for the first time, and F the event that this ascent is followed by returning below n by T. Write b=ln(3/2), c0=ln2, a=ln2-ln3/2, mu=3ln3/4-ln2. Assume
0<r<b*c0/(b+c0), and lambda>r/b.
These strict conditions make both the height and an ascent-return path feasible within the deterministic budget. Beyond the first bound no return can fit, and below the second no ascent can fit, for large M, by the maximal positive and negative step sizes. We leave equality fences with floor/rounding effects separate.

Define log multiplier pressure K(q)=ln[(e^(qb)+e^(-q c0))/2], and for v in (-c0,b) define I(v)=sup_q [qv-K(q)], with endpoints by continuity. This is the Bernoulli rate D((v+c0)/ln3 || 1/2) in natural logs.

## Main result
For fraction s of the total bit budget spent on ascent, put
 U(s)=s I(r/s),
 D(s)=(1-s) I(-r/(1-s)) if 1-s<r/a,
 D(s)=0 otherwise.
Use r/b<=s<=1-r/c0. The ascent-only optimum is s_E=min(lambda,r/mu). Define the joint unconstrained optimum
 s0=r/mu if r<=r_*=mu*a/(mu+a);
 s0=r/A if r>r_*,
where in the latter case q_+>1,q_-<0 solve K(q_+)=K(q_-)=u>0, A=K'(q_+), B=-K'(q_-), r=AB/(A+B). Put s_F=min(lambda,s0). Then
 lim (1/L) ln P(E) = -U(s_E),
 lim (1/L) ln P(E and F) = -[U(s_F)+D(s_F)],
 lim (1/L) ln P(F|E) = -[U(s_F)+D(s_F)-U(s_E)].

This is the complete two-deadline rate diagram. In particular:
- If r<=r_*, the conditional rate penalty vanishes throughout the feasible ascent-deadline sector: the optimizing ascent has time to pay its return.
- For r>r_* and a deadline lambda<=s0, the constrained ascent optimum is at lambda, and the conditional exponent is just D(lambda): only the return arm pays an extra cost. It is zero exactly when 1-lambda>=r/a.
- For r>r_* and s0<lambda<r/mu, the ascent event prefers the latest allowed ascent, while the returning subpopulation prefers the earlier equal-pressure split. Penalty is U(s0)+D(s0)-U(lambda).
- For r>r_* and lambda>=r/mu, the ascent-only cost is r; conditional penalty is r(q_+-q_--1)-u, the earlier equal-pressure result.
A zero exponential penalty is not by itself a conditional probability tending to one. The strict slack case can be addressed through a separate concentration estimate; no conclusion about late returns is assumed.

## Proof of phase optimization
The function U is strictly convex as a perspective of strictly convex I, and its derivative is -K(q_s) where K'(q_s)=r/s. It decreases up to s=r/mu and increases after. The down term D is convex and nondecreasing, with derivative zero in its free part and K(q'_s)>0 in its active part, where K'(q'_s)=-r/(1-s) and q'_s<0. At their transition these derivatives agree continuously because K(0)=0. Hence U+D is strictly convex in the common interior. If r<=r_*, s=r/mu lies in the free down region and is the minimum. If r>r_*, the decreasing and increasing derivative magnitudes balance at K(q_+)=K(q_-)>0 with q_+>1, q_-<0. The positive velocities A,B increase continuously with u, so AB/(A+B) ranges strictly from r_* to b*c0/(b+c0). The unique solution gives the minimizing earlier split s0. It lies strictly inside the feasible interval, and s0<r/mu. Applying the cap s<=lambda simply takes the lesser of lambda and s0. The ascent-only minimum is obtained the same way without D.

## Probabilistic proof at fixed parameters
The parity log walk uses independent multipliers for every specified prefix, up to T, with physical frequency transfer established below. The Chernoff bound for a crossing by t is a union over times j<=t of the upper tail at level rL, and gives rate inf U. For an ascent at j and later return k<=T, the log walk must satisfy S_j>=rL-o(1) and S_k-S_j<=-rL+o(1). The increments in the prefix and suffix blocks are independent. Their lower-tail/upper-tail Chernoff exponents give at least U(j/L) and D(j/L), respectively; D(j/L) uses the entire remaining budget, since the minimum downward cost over a duration <=1-j/L is achieved by the maximum allowable time or a typical earlier time. More explicitly, for the active region the function v→v I(-r/v) decreases until duration r/a (then minimum zero), so using the full remaining budget cannot overprice this constraint. A union over O(L²) pairs has logarithmic overhead o(L). Feasible fractions stay in the compact closed interval above, up to o(1) perturbations at the endpoints; continuity of I ensures the correct logarithmic lower bound on the cost. Hence the probability upper bound has the displayed optimal exponent.

For the matching lower bound choose j=floor(s_F L), adjusting by O(log L) if necessary to respect t and T. The strict feasibility conditions place s_F away from the impossible arm-speed endpoints. Choose the odd count of the first j steps by rounding up so that S_j∈[rL,rL+ln3). For the suffix through T choose the count to end at S_T<=-1 with the rate-minimal negative velocity: if the free mean -a already reaches below 0 from this ascent, use the mean with rounding, shifting by O(log L) near equality if needed; otherwise round so S_T∈[-1-ln3,-1]. Both choices have the displayed binomial logarithmic exponent by Stirling, including zero cost on the free down shore. This prescribes two actual finite parity blocks; it guarantees a crossing by j and a later return by T without requiring the first crossing to occur at j. The ascent-only lower bound is the first block analog at s_E, which likewise stays strictly feasible. This proves the iid exponents.

For all integer roots n in [M,2M), the initial T-step affine log correction relative to the parity product is nonnegative and bounded by O(T2^T/M)=o(1), since every height is at least M2^-T. Each whole T-bit parity word occurs with probability 2^-T(1+O(2^T/M)) uniformly relatively. Thus proxy endpoint inequalities with margin -1 imply a physical return, and physical first crossings imply the proxy upper-bound inequalities with o(1) slack. Relative transfer preserves the exponential counts even for rare events. This proves all three laws for actual integer trajectories.

No information on parity beyond T is used. In the returning event the raw-step count is (1+log_3 2) times the shortcut count plus O(1), since the proxy endpoint log height is between -ln2-o(1) and 0 at the physical first return after ascent. This is [Euler's exact endpoint clock conversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798465241368299), not a new independent random clock.

## Archive bridges
- [Ascending succession symmetry](https://github.com/eliottcassidy2000/math/commit/fe467bd01fd570430ec48592c7f562284bc99c3f): ascent and return are not symmetric under the fair law; the common pressure condition balances their distinct slopes, rather than equating their raw counts.
- [Exact E3 maximum-peeling recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2021-from-kind-pasteur-2026-07-09-kps-2026-07-09-s126-e3-side-f.md): remove the first arm while retaining the remaining budget; the correct composition is the sum of two separate convex costs.
- [Precision residual = no-descent set](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3113-from-opus-2026-09-26-opus-s11-gilbreath6-collatz-p.md): infeasible side of this diagram is a statement about the initial precision window alone, not an infinite counterexample. No ordinary universal Collatz proof follows.
