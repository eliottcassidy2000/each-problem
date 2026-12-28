# Strategy alternation: exact coordination barrier in a specified frequency-dependent model

Source: user-provided conversation corpus, independently read chunk108, lines 47262–47543. The source explicitly distinguishes abstract strategies from psychological states. The mathematics below is a proposed toy game, with no inference about people, gender, or empirical social behavior.

The source proposes that a new strategy of opposite polarity can invade an incumbent with prevalence μ when β E(2μ−1)>C. But invasion is not succession. If μ=1−x is now endogenous (x fraction using the new strategy), put α=βE and use the actual invading advantage
Δ_0(x)=α(1−2x)−C.
Assume α>C>0. Under the standard two-strategy replicator ODE x'=x(1−x)Δ_0(x), the unique interior equilibrium x_0=(α−C)/(2α)<1/2 attracts every interior initial condition. Thus the proposed complementary opportunity alone never produces even a new majority. If α≤C, no positive initial small invasion grows. This distinction is necessary before one can speak of a ladder of successive viable strategies.

## k-way information and coordination

As an explicit model of increasingly coordination-heavy strategies, add a reward J≥0 obtained only when k independently sampled partners all use the new policy. Then
Δ_k(x)=α(1−2x)−C+Jx^k.
For α>C we ask for full strict positive selection from every interior fraction and positive advantage at x=1 (so full fixation is attracting with nonzero linear rate). Let u=α−C.

For k=1 the threshold is J>α+C. For every integer k≥2, the exact threshold is
J>J_k*=u/(k−1) · [2α(k−1)/(k u)]^k.
Indeed Δ_k>0 on [0,1] iff J exceeds the maximum of (2αx−u)/x^k over x≥x_0. At k≥2 it is uniquely attained at x*=k u/[2α(k−1)]∈(x_0,1), by differentiating. Equality makes a double zero, so a trajectory starting below x* does not cross it in finite time or converge to 1; close to x*, Δ behaves as a positive constant times (x−x*)². Below threshold a trajectory from sufficiently small x cannot pass the first zero; above threshold every interior trajectory monotonically converges to 1. At k=1 equality still gives positive interior advantage, so fixation from x>0 remains possible but only with algebraic final approach: Δ_1(x)=u(1−x). That boundary distinction follows directly from the ODE. For k≥2 the threshold has asymptotic
J_k* ~ [u/(e k)] (2α/u)^k.
Thus under this particular k-partner AND gate the cost of globally successful turnover rises exponentially in coordination arity. This is a mathematical explanation of a pyramid in the specified game, not an observed law.

## Finite-population exact barrier

With N participants, use a local revision rule that admits upward passage from m to m+1 adopters only if the focal incumbent's gain against its N−1 other peers is strictly positive, where
Δ_k(m)=α(1−2m/(N−1))−C+J binom(m,k)/binom(N−1,k).
Take 1≤k≤N−1 and allow one-at-a-time changes; this is the literal model, not a claim about general stochastic evolutionary dynamics. The uniform strict advancement criterion uses m=0,…,N−1. For m<k, reward is identically zero regardless of J. Consequently a finite reward making every upward step admissible exists iff
k−1 < (N−1)x_0.
If that holds, the exact threshold is
max_(k≤m≤N−1) [ (2αm/(N−1)−u) binom(N−1,k)/binom(m,k) ],
and one must strictly exceed it. The proof is the independent inequality at each named rung; at least one numerator is positive (m=N−1). If the obstruction holds, no reward size buys that absent interaction. This separates raising the reward from changing the coordination gate.

For k fixed and N→∞ the finite threshold converges to the continuous maximum (uniform binomial-ratio approximation away from x=0; negative numerator below x_0 cannot maximize). In the macroscopic regime k/(N−1)→ρ∈(0,x_0), set M=N−1 and let H(p)=−p log p−(1−p)log(1−p). Then the sharp exponential rate is
lim_(N→∞) (log J_(N,k)*)/(N−1) = H(ρ)−x_0 H(ρ/x_0).
For an upper bound use m≥Mx_0 and monotonicity of binom(m,k) with m, and a uniform bounded numerator. For the lower bound fix x∈(x_0,1), use m=floor(Mx), apply the factorial entropy limit, then send x↓x_0. The two bounds match. For ρ>x_0 the exact feasibility gate eventually fails altogether. The boundary ρ=x_0 depends on the lattice rounding and is not included in the rate claim.

### Proof lenses
- [Type-A closed root packets](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30): compatibility of literal packets is separate from the scalar final evaluation. Here the k-partner term is zero until an actual k-member packet exists.
- [Named cut protection](https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87): each cut must be covered, not just the endpoints. Here all intermediate fractions must permit strict advance.
- [Resolvent middle-payload packet](https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007): intermediate coefficient layers can carry the actual obstruction. The maximum is at an interior x* for k≥2, even if both endpoint inequalities pass.
- Peer [k-return partition transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798466777952599) separately tracks the number of named flows. Here coordination arity k controls the exact sampling factor, not an independence claim across competing strategies.

No conjecture about Collatz, Chan–Pak, psychological states, or actual human populations follows from this model. A future generalization would replace the complete-population sampling by a specified directed interaction hypergraph and ask when the coalition gate first permits a monotone path from the empty set to all vertices.
