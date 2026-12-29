# S29 — two literal boundary models: AP runner cusp and transitive tournament neighbor

Transfer 326/5399, named index 2608. Source [mac-mini S29](https://github.com/eliottcassidy2000/math/commit/92c7027009bb3067ee7d0251d1918c37366c9413). The archival "four cusps" reframe is an analogy, not a proved identification of geometric runner configurations with modular-curve cusps. The physical boundary can instead be computed exactly, both on the runner and tournament sides. These are independent scoped theorems.

## 1. Exact opening of the consecutive runner boundary

Let N>=3, R={1,...,N-1}, h=1/N-epsilon with 0<epsilon<1/(4N^4). At h=1/N the safe set is precisely t=a/N for gcd(a,N)=1. Indeed N points 0,t,...,(N-1)t on the circle have all mutual distances >=1/N, so their circular gaps all equal 1/N, and t must generate this grid.

Let u(a) be the multiplicative inverse of a modulo N, in {1,...,N-1}. At the slightly lowered threshold the safe set is exactly the disjoint intervals
[
[a/N-\epsilon/u(a),\ a/N+\epsilon/(N-u(a))], \qquad (a,N)=1.
]
Proof: if all pair distances are >=h, each gap of the N-point circle lies in [1/N-epsilon,1/N+(N-1)epsilon]. In the cyclic ordering starting at 0 the point t is within N(N-1)epsilon of some a/N, since each of at most N-1 gaps differs by at most (N-1)epsilon. The perturbation of any v t, v<=N-1, is then <1/(4N). Nonunit a is impossible: v=N/gcd(a,N) lies in [1,N-1] and is too near an integer. At a unit anchor, only speeds u and N-u bind, with respective slopes +u and -(N-u); all other speeds start at distance >=2/N and remain safe. Thus the exact two-sided opening follows. Conversely all points within the stated intervals satisfy those two inequalities and the inactive inequalities. This also proves no other components arise.

Define A_N=sum_{u unit}1/u, B_N=sum_{u,v units}1/max(u,v). Then physical mass m_R=2epsilon A_N. Moreover for the N-sheet count C_R(t) at shift a/N, t uniform on one fundamental cell, C_R at t=x>0 equals #{u unit: x<=epsilon/u}, and on the negative half it has the same histogram. Hence
[
\mathbb E C_R=2N\epsilon A_N,\quad\mathbb E C_R^2=2N\epsilon B_N,\quad
CV(C_R)^2=\frac{B_N}{2N A_N^2\epsilon}-1.
]
This proves genuine inverse-aperture divergence along a named boundary path, not merely an observed large finite CV. At N=14, A=11662/6435, B=7004/1287, so CV²=(3314025/56000924)/epsilon-1 exactly and m_R=(23324/6435)epsilon. The normalized physical safe-time law converges to a weighted atomic measure on the units with weights (1/u+1/(N-u))/(2A). It is not generally the uniform unit distribution.

Independent exact replay: N=3..20 and epsilon=1/(kN^4), k=5,9,17, checked 8028 endpoint intervals by rational integer-grid evaluation.

## 2. The normalized joint floor needs the scaled height

Append a single speed Nq and let m_Q=1-2h (the physical safe mass of speed q). Define Rprime=m_{R union {Nq}}/(m_R m_Q). The above exact intervals immediately give
[
Rprime=\frac{\sum_{u\ \mathrm{unit}}\int_0^{1/u}1[||Nq\epsilon x||\ge h]dx}
{(1-2h)A_N}.
]
Indeed at t=a/N+epsilon x, the appended phase Nq t is the integer qa plus Nq epsilon x. Reflecting the two sides of the anchor and relabeling u->N-u gives the expression.

For epsilon→0 and q epsilon→lambda>0, this tends to the same function with h=1/N and Nq epsilon replaced by N lambda, by bounded convergence outside finitely many cut endpoints. At lambda=0 the limit is 0 (indeed the joint mass is eventually zero). At lambda→∞ the limiting Rprime tends to 1, by the periodic-comb integral discrepancy O(1/(N lambda)) on each fixed interval. More precisely at N=14, for 0<=lambda<=1/196 it is zero, and for 1/196<lambda<3/196 only u=1 can contribute:
[
Rprime(\lambda)=\frac{1-1/(196\lambda)}{(6/7)A_{14}}.
]
This is a sharp boundary scale: a q of order epsilon^-1 is the first one able to open a joint safe piece. q may remain in any prescribed residue class of any fixed modulus along sequences attaining any lambda>0, so the same congruence labels do not determine the normalized floor. The proof is purely physical endpoint geometry. It does NOT construct a counterexample to LRC(N): R already contains N-1 speeds, and appending one exceeds that conjectured cardinality, while h has been varied. It likewise does not contradict the finite scan of valid covering configurations. It shows the extra height scale a valid cusp argument would need.

The arithmetic four-cusp count of X_0(14) (divisors of 14) is not enough to identify the above function. A modular correspondence would have to preserve this blow-up parameter, the actual unit weights, and the cardinality restrictions.

## 3. Transitive metagraph boundary: exact one-flip height law

From the transitive n-tournament with H=1, reverse the single edge (i,j) i<j. Write d=j-i. Then H=1 for d=1, and H=1+2^(d-1) for d>=2. Literal proof: every path using the reversed arc j→i assigns every intermediate vertex independently either before j or after i, in increasing order in each portion; all vertices outside [i,j] have forced order. If d>=2 the increasing path is also available; if d=1 it is unavailable and only the swapped path remains. This is an exact physical count, not a smooth extrapolation from generic mean Hamilton count.

Under the marked single-arc walk, d has probability (n-d)/D where D=binom(n,2). The mean excess X=H-1 is
[
\mathbb E X=(2^n-2n)/D,\qquad
\mathbb E X^2=(4^n-12n+8)/(9D).
]
More generally fixed real s>0 gives
[
\mathbb E X^s=\frac{b^n-b(b-1)n+b(b-2)}{D(b-1)^2},\quad b=2^s.
]
Sum (n-d)b^(d-1) for d>=2, a finite arithmetico-geometric series. Consequently CV(H)^2=D/9-1+o(1), sharply divergent, whereas the stationary uniform-tournament CV² tends to zero. The exact mean and squared mean show the contrast; this is not the generic cutoff's variance.

There is a second scale. Typical log_2 H /n converges to Beta(1,2), because d/n has limiting density 2(1-x) on [0,1]. But under X^s size-bias, the endpoint deficit j=n-d converges to the exact probability j b^-j / sum_{l>=1} l b^-l, i.e. j(b-1)^2/b^(j+1). Rare near-full-span flips control every positive exponential height moment. For d-1 a power of two, the single flip realizes the corresponding Fermat number as H, but this says nothing about its primality or general Chan-Pak coverage.

Independent subset-path DP verified all 165 single flips for n=2..10, including d=1 holding moves. This is the archive's requested boundary rehearsal, with an explicit blow-up coordinate and a rare-moment distribution. Its relation to the runner aperture is structural (a normalized boundary read is sensitive to scale), not an equivalence of proof problems.

## Three distinct archive sessions and peer connection

- [Mac-mini S16 unit boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3549-disproof-candidates-across-lrc-forms-multiplicative-boundary.md) supplies the unit-anchor hypothesis; slope widths now prove it at every N and refine the atomic weights.
- [Klein S4 CV corner](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3554-cv-nr-is-set-dependent-unbounded-motivates-congruence-route.md) gave finite samples; the explicit epsilon coefficient exhibits an analytic boundary path instead.
- [Lagrange one-apex core](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lagrange_tournament_transitive_core_one_apex_product_law_20261211.md) uses a gap-assignment encoding across a fixed feedback set; one reversed edge makes the assignment count exact and gives the boundary moment distribution.
- Peer [joint weighted interval pruning](https://github.com/eliottcassidy2000/each-problem/commit/caee2061c58f4c28dba34b5316a7a76356d3d865) retains actual common intervals rather than their mass. The derived unit weights give a literal example of the distinction between global mass and the height needed to intersect it. Peer [one-patch exact law](https://github.com/eliottcassidy2000/each-problem/commit/d0d32bba557840046886da4f7f5aefecca4b4df1) retains the same slope-direction marks in an adjacent aperture problem.

No unrestricted LRC, Collatz, Chan-Pak, Fermat primality, or identification with actual modular cusps is claimed.
