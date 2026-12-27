# Entropy-tilted renewal resource test for nonnegative-cycle Collatz macro graphs

Extends the [physical 2-adic precision / finite renewal carrier test](https://github.com/eliottcassidy2000/each-problem/commit/99bb671020a5aa71926f1c2b7e450cea9e390adb). A fixed word of shortcut length L has cylinder mass 2^-L. We quantify the strict decay for recurrent macro graphs whose cycles have nonnegative bare drift, even if individual edges can descend.

Let G be a finite directed graph with physical parity words on its edges. Require each outgoing word bank at a state to be prefix-free (otherwise first choose a deterministic prefix decoder or retain an upper-bound union; probability interpretation needs the prefix-free condition). Edge e has length L_e>=L_min>=1, odd count O_e, and drift score g_e=O_e-theta L_e, theta=log_3 2. Bare multiplier is 3^O_e/2^L_e. Define A_{ij}=sum_(edges i->j)2^-L_e. Assume **each directed cycle** has total g>=0. Then
rho(A) <= exp[-D(theta||1/2)L_min] = 2^(-(1-H_2(theta)) L_min) <1,
where D is Bernoulli relative entropy (natural logarithms), H_2(theta)=.9499555..., the same constant as the [L980 parity occupation exponent](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L980_divergent_occupation_exponent/_proof.md).

Proof: no negative cycle in g gives vertex potentials h by shortest distances from an added universal source, with h_j<=h_i+g_e. Set lambda=ln(theta/(1-theta))>0, and B_{ij}=sum 2^-L e^(lambda g_e). Entrywise B>=D_h^-1 A D_h for D_h diagonal e^(lambda h_i). On an edge,
2^-L exp(lambda(O-theta L))
= exp[-D(theta||1/2)L] theta^O(1-theta)^(L-O).
The right-hand last factor is the Bernoulli(theta) mass of that actual word. Outgoing prefix-free cylinders are disjoint also under this biased measure, so each row sum of B is at most exp[-D L_min]. Perron monotonicity and the row norm bound prove the claim. No finite-state orbit frequency conjecture enters.

More generally for the symbolic Hausdorff pressure A(s)=(sum 2^(-s L)), put s=H_2(theta). The same equality without the exp[-D L] factor gives rho(A(s))<=1, hence the binary-address Hausdorff dimension of the path set is <=H_2(theta). The strict Haar decay above is its s=1 manifestation. A positive-drift margin g>=eta L on cycles replaces theta by theta+eta and improves both bounds (if theta+eta<1; the endpoint density1 is direct). This is a graph-level sufficient criterion, not a claim that every actual divergent orbit adheres to a finite such graph.

For a graph allowing descending cycles, retain the tilted B as a direct Chernoff transfer: mass of paths with cumulative g>=-K is <=exp(lambda K) times the B path mass. The row contraction bound still holds because it uses prefix-freeness, not a cycle assumption. In particular arbitrarily long high-score finite paths already pay an explicit exponential precision tariff, while a zero-measure set may contain genuine positive integers. No orbit exclusion follows just from pressure.

Archive bridges:
- [Physical valuation three-state lift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-physical-valuation-three-state-lift-automaton.md) separates automaton labels and physical cylinders.
- [Primewise return precision](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-joint-return-precisions-primewise-congruence-tree.md) retains exact recurrent precision.
- [Rule90 27/127 common endpoint gates](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz_27_127_common_endpoint_gate_cube_rule90_20261214.md) motivates pricing the actual marked address instead of a finite transition picture. The graph potential is an ordinary negative-cycle certificate that absorbs local downhill edges; the biased Kraft sum is the missing probabilistic resource. This is a precise boundary on the Langton-ant/finite-state analogy, not a proof of Collatz or Turing completeness.
