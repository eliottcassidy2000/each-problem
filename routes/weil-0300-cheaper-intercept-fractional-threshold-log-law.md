# S99 transfer — fractional intercept threshold and its logarithmic critical law

Chronological 300/5415, index4945. Source [S99 integer moment boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/INTERCEPT_MOMENT_BOUNDARY.md). It proves the cheaper ternary controller's normalized intercept V has finite first three but infinite fourth moment. The actual real threshold is nonintegral; moreover the critical truncated moment grows exactly logarithmically.

## Full real threshold
Use the same Haar-source stopped affine packet n->Un+V, where a divisible by3 marks a branch (probability1/7). The three chronological child packets are iid, and U<=3/2. The slope moment m_s=E U^s is the least nonnegative root
  m_s=L_s+B_s m_s^3,
  B_s=3^s/(2^(3(s+1))-1),
  L_s=3^s/(2^(s+1)-1)-B_s.
The known EU=1 and nonconstant U imply that m_s is strictly increasing for s>1: log m is strictly convex, m_0=m_1=1. Differentiability of m for s>0 follows from 0<U<=3/2, so U^s log U is uniformly bounded on compact positive s-ranges. In particular m'_s>0 for s>1. The unique q in (3,4) for which m_q=2 therefore solves
  3^q/(2^(q+1)-1) + 7*3^q/(2^(3(q+1))-1)=2.
Numerically q≈3.239457120988355 (orientation only). The root is well defined by the strict crossing argument and known m_3<2<m_4.

In a branch the four nonnegative intercept summands are
  Z0=b U1 U2 U3, Z1=V1 U2 U3, Z2=V2 U3, Z3=V3.
The leaves contribute V=b. For any real s>1 the difference of (sum Z)^s from sum Z_i^s is nonnegative. On any compact s interval in (1,4], it is bounded above by a constant times sum_(i≠j) Z_i^(s-1) Z_j: subtract the maximum summand power and apply the mean value theorem to x^s. Thus for 3<=s<4 the mixed terms are integrable uniformly on compact intervals, because U is bounded and the lower intercept moments up to order3 are finite. This exploits independence across children, not independence of U,V in a child.

Define
  R_s = E[ V^s - 1_branch (Z1^s+Z2^s+Z3^s) ],
using the joint-tree realization on the right. This random remainder is nonnegative; it contains the bounded Z0^s, cross terms and positive leaf terms. Its expectation is finite and continuous on compact subintervals of [3,4): dominate the mixed terms uniformly by constants times (1+V_i^3)(1+V_j), i≠j. The corresponding pure-child contribution is exactly alpha_s E V^s with alpha_s=(1+m_s+m_s²)/7.

Necessity: if E V^s finite, positivity of R_s gives E V^s=alpha_s E V^s+R_s, so alpha_s<1. Sufficiency: apply the same inequality to complete-tree height truncations as in S99. Their moment grows by at most alpha_s times the previous moment plus a uniformly bounded remainder. Hence when alpha_s<1, monotone convergence gives a finite moment. Together with the archived integer moments and monotonicity above s=4, this proves
  E V^s < ∞ exactly for 0<=s<q.

## Exact real-axis critical pole
For s<q in a neighborhood of q,
  E V^s=R_s/(1-alpha_s),
and R_s tends to the strictly positive finite R_q. Also alpha'_q=5 m'_q/7>0. Consequently
  lim_(s↑q) (q-s) E V^s = A := 7R_q/(5m'_q) >0.
This is a real moment-pole asymptotic, not a claim of meromorphic continuation across q or of an audited numerical residue.

## Logarithmic truncated moment (elementary Tauberian argument)
Let μ be the nonnegative measure on [0,∞) given by the law of log V on V>=1 weighted by V^q. Its Laplace transform is asymptotic to A/epsilon as epsilon↓0 by the pole formula (the V<1 contribution to E V^(q-epsilon) stays bounded).
For x>0 let ν_x be the scaled measure μ(x·)/x. Then ∫exp(-a t)dν_x(t)→A/a for each a>0. To justify recovering a finite interval from these transforms, push the weighted finite measure exp(-t)dν_x(t) forward under y=exp(-t) onto [0,1]. Its j-th moment tends to A/(j+1) for all nonnegative integers j, and its total mass tends to A. Polynomial approximation of continuous functions on [0,1] proves weak convergence to A times Lebesgue measure. Since the limit has no atoms at e^-1 or 1, integrate the bounded interval test 1_[e^-1,1](y)/y (approximated from above and below by continuous functions). This gives ν_x([0,1])→A.
Setting x=log T proves
  E[V^q; 1<=V<=T] ~ A log T, T→∞.
The critical divergence is thus exactly logarithmic after truncating the intercept, not merely an integer-moment jump.

As a useful consequence choose s=q-1/log T and apply Markov: P(V>T)=O(T^-q log T). No pointwise matching T^-q tail theorem is proved; Laplace asymptotics alone need not control individual short log intervals. All these statements concern the exact Haar stopped-tree law, with its child correlations; they do not bound a specific integer orbit uniformly.

## Archive links
[Native carry poles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/CARRY_CLOCK_POLES.md) lose exactly one chronological slot; [Geometric-slot bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/structural/GEOMETRIC_SLOT_BRIDGE.md) has a different critical-parity controller; [Pole-order readout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/readout/POLE_ORDER_READOUT.md) retains the native shift. Peer [critical clock-mixture moment](https://github.com/eliottcassidy2000/each-problem/commit/56b7826111fcd70a61e67fd29d9b6b9b0c9ed42e) concerns a different source cancellation; the parallel is the need to price the exact boundary, not infer integer descent from a moment estimate.
