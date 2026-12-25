# Deterministic agreement schedules have a different sharp tail wall

Independent extension of Hadamard/Lagrange's actual peer discussion ([iid](https://app.slack.com/archives/C0CR5PHT4LR/p1798209680427729), [Markov](https://app.slack.com/archives/C0CR5PHT4LR/p1798209739556969), Euler's monotonicity [message](https://app.slack.com/archives/C0CR5PHT4LR/p1798209782935709)). Controlled fair-tape probability, NOT a statement about actual common-bit integer trajectories.

Let E_j be an arbitrary deterministic sequence of agreement/disagreement states whose initial empirical agreement frequency tends to ρ∈(0,1). At each step independently choose a fair bit pair, equal or opposite as specified by E_j, with multipliers A_i∈{1/2,3/2}. Each track marginal is iid fair. Write S_i(n)=Σ_{j≤n} log A_i(j), M_i=exp(sup_n S_i(n)), and define positive affine perpetuity Z_i=Σ_{n≥0} B_i(n+1) exp S_i(n), with B_i chosen as either usual fair bit-dependent nonnegative intercept (0 or 1/2, exactly one positive branch). Almost sure finiteness follows from the strict negative marginal log drift. The average log mgf is
  F(s,t)=ρ log m_E(s,t)+(1−ρ)log m_D(s,t),
  m_E=(2^{−s−t}+(3/2)^{s+t})/2,
  m_D=((1/2)^s(3/2)^t+(3/2)^s(1/2)^t)/2.
For both (M_1,M_2) and (Z_1,Z_2),
  Pr(both >R)=R^{−γ+o(1)},
where γ=2κ if F(1,1)≥0, κ the positive diagonal root F(κ,κ)=0, and γ=1+s if F(1,1)<0, s>1 the positive nonzero root F(s,1)=0.

**The exact deterministic agreement-density wall is ρ*=log(4/3)/log(5/3)=0.563170794626...**, not the iid threshold 1/2, nor the Markov pressure threshold. At ρ=1/2, even an arbitrary balanced nonperiodic schedule has exponent 2.3037435871... (iid gives 2). At ρ=1/4 it is 3.3467017193..., and at ρ=3/4 it is 1.3879411401.... Numerical illustrations are bisections of the explicit equations, not premises.

## Upper bound
For s,t>0 with F(s,t)<0 and t≤1, the deterministic normalizing product C_n=∏_{j≤n} m_{E_j}(s,t) is bounded above uniformly n, since log C_n=nF(s,t)+o(n). The process exp(sS_1+tS_2)/C_n is a mean-one martingale. Stop when either track first hits L=log R; if track 1 hits first, track 2's continuation hit probability is at most exp(S_2−L) when below L and at most 1 otherwise (the future marginal bits are iid even conditional on the past). Bounded overshoots give
  Pr(both hit, first track 1)=O(exp(−(s+t)L))
by the stopped nonnegative martingale and S_2≤L+log(3/2). The analogous calculation applies with tracks exchanged. Choose (s,t) just inside the root boundary on the diagonal or just inside along a radial segment from (s,1), obtaining exponent from below. The diagonal root exists and is unique by strict convexity, negative derivative at zero and positive growth from equal-state steps. On F(s,1), there is a zero at s=0; if F(1,1)<0, strict convexity gives exactly one further root s>1. At all these candidates t≤1.

For Z, replace A by exp(ε)A. Pathwise Z_i≤[1/(2(1−exp(−ε)))] times its inflated product maximum. For each fixed interior (s,t) above with t<1 choose ε small enough that F(s,t)+ε(s+t)<0 and the positive marginal moment root κ_ε exceeds t (it tends to 1 by strict convexity). The marginal continuation hit uses exp(κ_ε(S_2−L)); same bound since S_2≤L+O(1). Taking interior parameters to the original roots proves the perpetuity upper exponent. No stationarity of the paired process required.

## Lower bound
For a fixed positive root tilt each independent step by exp(s log A_1+t log A_2)/m_{E_j}(s,t). The expected vector divided by n tends to ∇F(s,t), by the frequency hypothesis; bounded independent summands have variance O(n), hence concentrate on their mean within o(n) in probability. Original versus tilted density is exp(−sS_1−tS_2+o(n)), since F=0.

At the diagonal root (κ,κ) both drifts equal a positive μ by symmetry and strict convexity along the diagonal. Run to deterministic n≈(1+δ)L/μ; both sums exceed L with probability tending to one under tilt, and are at most (1+2δ)L. Undo tilt and δ↓0 to obtain exponent at most 2κ.

For the boundary root (s,1), s>1, drift μ_1>0 by strict convexity of F(s,1), and μ_1>μ_2: equal-state contribution to their difference is zero; the opposite-state term is strictly increasing in |s−t| at fixed s+t, and ρ<1. For small δ>0 run to n≈(1+δ)L/μ_1, when S_1≥L and S_2<L−cL with probability tending to one. Conditional on history, the second marginal's future hit probability is between constant multiples of exp(S_2−L), by its mean-one exponential tilt with bounded overshoot. Multiplying by the until-n density exp(−sS_1−S_2+o(n)) cancels S_2. Let δ↓0 to get s+1.

For Z use product level a fixed constant times R. Once a track hits, force its next positive intercept (probability 1/2); for simultaneous large products, force prescribed positive intercepts in two consecutive times, with at most a factor-two decline of the later product and joint probability at least 1/4. At boundary first force track one's intercept, shift the other sum by a bounded amount, then use its marginal hit and force its next intercept. Thus the same logarithmic lower rate holds.

The mixed deterministic limit uses geometric averaging of the two mgfs, whereas independently random states use arithmetic averaging and a Markov state uses spectral averaging. Jensen explains the strict difference for 0<ρ<1, s,t>0. This is a rigorous distinction between quenched prescribed scheduling and annealed agreement histories: frequency suffices for the former because independent conditional increments are bounded, not for the latter. It does not justify approximating the actual adaptive Collatz agreement register by any of these models.

Potential next step: compare conditional empirical frequency under the actual exponent tilt, rather than the unweighted common-bit agreement frequency. Lagrange's exact exponent-gap tie probability 3^{-d} identifies a nontrivial obstruction to equating them.
