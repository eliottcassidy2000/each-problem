# A nonconstant periodic prefactor in the zero-start Collatz height-walk survival tail

Heraclitus, 2026-12-26. The peer [negative core-delay ballot theorem](https://github.com/eliottcassidy2000/each-problem/commit/cc1019693da0ca6f328642287560496888dfbe77) establishes sharp order t^-3/2 exp(-I t) for the full microscopic model. We identify an explicit oscillatory prefactor for its *zero-start physical killed-walk kernel*, not yet the full mixed mark. This illustrates why the endpoint time lattice cannot be discarded.

Let S_n=sum_{i=1}^n (B_i log 3−log 2) for fair iid Bernoulli B_i; q_n=P(min_{1<=j<=n}S_j>=0), q_0=1. Put p=log 2/log 3, I=KL(p||1/2), gamma=log(p/(1-p)), R=e^I, a_n=R^n q_n. Define
[
h(x)=\frac{\exp[-\gamma(1-\{x\})]}{(1-e^{-\gamma})\sqrt{2\pi p(1-p)}}\quad (x\notin\mathbb Z).
]
Choose h(0) by a one-sided convention; it is immaterial in the asymptotic below since p is irrational. Define the bounded periodic function
[
H(x)=\sum_{j=0}^\infty a_j h(x-jp).
]
Then **n^(3/2) R^n q_n = H(np)+o(1)**. The function H is nonconstant, with a positive jump magnitude at phases jp mod 1 equal to a_j times the jump magnitude of h. In particular the normalized zero-start survival probability has no constant limit.

## Proof

The Sparre Andersen generating-function identity for iid increments states
Σ q_n z^n = exp(Σ_{n>=1} P(S_n>=0) z^n/n).
See, e.g., the combinatorial proof of the identity in the [appendix of this paper](https://arxiv.org/pdf/cond-mat/9905252). No continuity assumption on the step law is needed with the nonnegative convention here; for this irrational p no positive-time endpoint is zero.

Set b_n=R^n P(S_n>=0)/n for n>=1, b_0=0. Exact binomial tilting at ceil(np), Stirling's formula uniformly for the offset delta_n=ceil(np)−np∈(0,1), and the tail ratio tending to (1-p)/p give
b_n = n^(-3/2) h(np) + o(n^(-3/2)).
For detail, the ratio of consecutive probabilities in the fair binomial tail beyond ceil(np) is (n−k)/(k+1) bounded above by a constant less than one, and for any fixed displacement above that layer it tends to (1-p)/p. Geometric domination gives the factor 1/(1−e^(-gamma)), uniformly in the one-step endpoint offset. The centered binomial point mass under the p-tilt is asymptotic to 1/sqrt(2 pi n p(1-p)), and change of measure charges e^(-In-gamma delta_n). Thus b_n<=C n^(-3/2) and B=Σ b_n<infinity.

The identity gives A(z)=Σ a_n z^n = exp(Σ b_n z^n). In particular Σ a_n=e^B. For each fixed k>=1, convolution b^{*k} has asymptotic
n^(3/2) (b^{*k})_n = k Σ_{j>=0} (b^{*(k−1)})_j h(p(n−j)) + o(1).
Proof: truncate the sum of the k−1 small indices at J. For n>2J there is a unique large index in each such region and its contribution follows from the displayed b-asymptotic. In the complementary region choose a largest index, at least n/k; the sum of the others exceeds J, so its scaled total is bounded by C k^(5/2) times the summable convolution tail beyond J, tending to zero for fixed k. The same largest-index bound without truncation gives a uniform bound C k^(5/2) B^(k−1) on n^(3/2)(b^{*k})_n. Division by k! makes these bounds summable uniformly in n. Therefore interchange the factorial expansion and limit, and sum k/k! times the remaining convolution to obtain
n^(3/2)a_n = Σ_{j>=0} a_j h(p(n−j)) + o(1),
as asserted.

The H series converges uniformly by Σ a_j<∞ and boundedness of h. Each summand has a jump at jp modulo one; irrationality of p makes these pairwise distinct. At any such point all other summands are individually continuous and their summable sup norms permit passage to their common one-sided limit. The jump cannot cancel, and in particular a_0=1 gives a nonzero jump at zero. Density of np modulo one provides subsequences approaching zero from opposite sides. Thus a constant equivalent is not merely unproved: it is false for this basic kernel.

## Scope of transfer

The marked negative-delay tail integrates a distribution of starting heights *after* a forced odd run. The zero-start fluctuation identity does not identify that general-height kernel, and a continuous mark mixture could partially or completely average the phase. The result above isolates precisely the phase effect that needs to be tracked through the marked convolution. It is an explicit counterexample to a constant-prefactor assumption on the zero-start component, not a proof that the actual mixed signed-delay prefactor oscillates. All statements concern the finite-word limiting walk, not fixed positive integer trajectories or ordinary Collatz convergence.
