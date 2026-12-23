# S283 — concentration, functional fracture and the exact macroscopic variance

Source [separator heat law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md) and [sharp four-step arc bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/grammar/PROOF.md). Index 5338. The archive also proves the S279 periodic first-failure threshold independently of our earlier rediscovery; we do not count that as a fresh theorem here.

Let n grow through transitive blowups of pair-free cores of bounded order B. Write b_n(t) for canonical core rank after t independent uniform random labelled arc choices; for continuous time let every arc flip at rate one, rank beta_n(s). The source proves the mean law at s=tau/n and explicitly leaves concentration open.

**Theorem 1 (typical discrete trajectory).** For every fixed C, epsilon>0,
 
    Pr(max_{0<=k<=Cn}|b_n(k)/n-(1-exp(-4k/n))|>epsilon)
       <= 2(floor(Cn)+1) exp(-epsilon² n/(128 C))

for all sufficiently large n (C>0). Thus the entire compact rescaled edit trajectory converges uniformly in probability, and even almost surely along a sequence indexed by n. No assumption on allocating the chain sizes is needed beyond bounded core order.

Proof. One arc changes rank by <=4. Changing one choice in a k-step independent word changes the final tournament by at most two reversals, hence its rank by <=8. McDiarmid gives 2 exp(-u²/(32k)) for deviation u about the mean. Poissonize the number of steps with K~Pois(k): the difference of means is <=4 E|K-k|<=4 sqrt(k) by coupling a single operation stream. At mean k, time s=k/binom(n,2); the source formula has e0=n-O(B), e1=O_B(n), e_d sum<=binom(n,2), q=c(s)/a(s)=O_C(1/n). Its nonzero-separation contribution is uniformly O_B,C(1), and a(s)^(n-2)=exp(-4k/n)+O_C(1/n). Thus the discrete mean has uniform O_B,C(sqrt(n)) error. Use u=epsilon*n/2 and union bound; summability proves the almost-sure statement via Borel-Cantelli.

**Theorem 2 (variance at the physical time scale).** At s=tau/n for fixed tau>=0,

    Var(beta_n(s))/n -> exp(-2tau)+2exp(-3tau)+(4tau-3)exp(-4tau).

This is a labelled edit law, not uniform over A000568 classes. Proof by coupling to a sparse random graph: let G mark arcs whose flip parity is odd. Its edges are independent Bernoulli p=(1-exp(-2s))/2. Let J be the initial homogeneous-pair forest (the disjoint chain paths), and Z count its edges whose BOTH endpoints are isolated in G. Then

    E|beta_n(s)-(n-Z)|=O_B,tau(1).

Indeed an old homogeneous pair surviving but not both isolated requires its mutual arc to be flipped, or both arcs to some exterior vertex flipped; probability <=p+(n-2)p²=O(1/n). Summing over n-O(B) old pairs costs O(1). Newly homogeneous pairs have expected number O(1) by the source nonzero-separation heat estimate. Every pair with two isolated endpoints remains homogeneous. This proves the coupling, including all cancellations rather than ignoring them.

For an initial forest edge its two endpoints are isolated with probability u=(1-p)^(2n-3). Two edges sharing an endpoint have joint probability v=(1-p)^(3n-6). Two disjoint edges have joint probability w=(1-p)^(4n-10). The forest has M0=n-O(B) edges, S0=sum_i max(l_i-2,0)=n-O(B) unordered overlapping pairs, and D0=binom(M0,2)-S0 disjoint pairs. Therefore exact proxy variance is

    Var Z=M0(u-u²)+2S0(v-u²)+2D0(w-u²).

Since p=tau/n+O(n^-2), w-u²=u²((1-p)^(-4)-1)~4tau exp(-4tau)/n for tau>0. Dividing by n yields the claimed expression.

To justify variance transfer, not just weak coupling: both rank and the proxy n-Z are 4-Lipschitz in the final arc parity vector (changing one graph edge can alter at most four old forest isolation indicators). Condition on the Poisson total K of flips, of mean O(n). The same bounded-difference bound for k choices gives a fourth centered moment O(k²), by integrating 4u³ times the tail. Conditional means are 4-Lipschitz in k under the common operation-stream coupling. For an independent copy K', Jensen bounds their fourth centered moment by 4⁴ E|K-K'|⁴=O(n²) (Poisson centered fourth moment lambda+3lambda²). Combining gives O(n²) fourth centered moments for both full variables. The centered difference divided by sqrt(n) tends to zero in probability by the O(1) L1 coupling and has uniformly bounded fourth moment. Its square is uniformly integrable, hence its L2 norm tends to zero. Cauchy-Schwarz then transfers the variance limit exactly. Tau=0 is deterministic.

This also proves an O_P(1) difference between actual fracture rank and the adjacency count of isolated endpoints. A CLT for that proxy would transfer to actual rank, but no CLT is claimed here.

Three independent archive roots: October20 canonical weighted-chain transport, THM-3417 exchangeable shell inversion, Krawtchouk reflection and its warning about the wrong linear-Hamming observable. Weil's weighted metagraph heat dynamics and Nemenyi S210 actual ranking reachability underline that the random labelled walk must retain multiplicity. Gauss S147 square-sum four-cycle Gram scaling offers a useful contrasting covariance mechanism: here disjoint pairs still contribute a macroscopic 4tau exp(-4tau) term from the four shared possible cross edges. Dropping this term (using independent occupancy instead of actual undirected flips) gives a false variance. None of these claims solves the Hamilton path spectrum.

Finite exact control: n=2..6, every split of a chain path at one boundary (including no split), every possible parity-flip graph with Bernoulli p=1/5. Weight a graph with k edges by 4^(M-k) over denominator 5^M. Direct weighted first/second moments of Z agree with the formulas across 202,012 graph cases. This tests the proxy formula, not the limiting variance or a CLT.
