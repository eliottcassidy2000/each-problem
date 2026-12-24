# Sharp lower liberation estimates from path/square components

Follow-up to the actual AP-free exterior [path/square refinement](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b), the [named single deletion identity](https://github.com/eliottcassidy2000/each-problem/commit/3ce0f20a651035e6eb370318f0f42c3c1adf007e), and the [exchange inequality](https://github.com/eliottcassidy2000/each-problem/commit/98d1a998cd5a01057982227ecd3e13d417083fab).

Let B be an AP-free exterior of m points and G_x the blocker graph for a candidate x outside B. Every component is a path or square, including isolated points. Write e_x for its total edges, o_x for the number of path components with an odd positive number of edges, and tau_x=(e_x+o_x)/2 for the minimum vertex cover number. The odd paths include individual edges. The equation for tau follows by choosing alternating vertices on each path and opposite vertices of a square.

## 1. Sharp lower bound for independently deleting outside points

Let p be the common deletion probability, beta=2p-p², alpha=p+(1-p)p². Then

**Z_x(p) >= beta^o_x alpha^(tau_x-o_x).**

To prove it, take one color class of a minimum alternating bipartite cover C in each component. Every positive odd-edge path can be covered by tau vertices with exactly one degree-one endpoint and all other cover vertices degree two; every even-edge path and square has a minimum cover entirely of degree-two vertices. The isolated vertices require no cover. Thus the full cover contains o_x vertices of degree one and tau_x-o_x of degree two.

For each cover vertex v, require deletion of v or deletion of all its neighbors. This event has probability beta or alpha, respectively. All such events are increasing under the independent deletion product measure, so Harris positive association bounds their intersection probability below by the product. Their intersection is exactly the event that every edge is covered. This improves p^tau_x even when paths are long.

The bound is sharp using disjoint individual edges and 3-vertex paths in the required counts. Such disjoint blocker components occur with AP-free exteriors: choose on separate widely separated positive odd cores u the offsets {u,2u} and {u,2u,4u}, respectively. Choose successive odd cores much larger than all prior offsets; two distinct points in a new small block cannot complete an AP with a previous positive point (the only smaller extrapolated possibility is zero or negative), and one new point cannot complete an AP with two old ones. The chosen odd parts separate the components.

Since beta²-alpha=-p(1-p)³<=0, the bound can be written alpha^(e_x/2) (beta/sqrt(alpha))^o_x. Hence for a family X of blocked candidates, Jensen gives

sum_(x in X) Z_x(p) >= |X| alpha^(mean(e)/2) (beta/sqrt(alpha))^mean(o).

The right side depends on two literal blocker reads, not on the full graph distribution. For unequal p_b, the same argument using a chosen alternating cover uses factors p_v+(1-p_v) product_(w neighbor v) p_w. In particular this handles a cheap named deletion bank with many overlapping covers.

## 2. Exact fixed-deletion-budget lower bound

For a candidate x let C be the bipartite minimum cover just described; both C and its complement are independent (full bipartition within nonisolated components, isolates in complement). To choose a deletion cover D of exactly k outside vertices, let K=C\D be the cover vertices kept. Then D∩C=C\K and every neighbor in N(K) must be deleted outside C. Remaining outside deletions are arbitrary. The exact number of k-deletion covers is

A_k(G_x) = sum_(K subset C) binom(m-tau-|N(K)|, k-tau+|K|-|N(K)|),

using binom=0 outside its range. This identity is a direct named-owner count and not an independent-neighbor approximation.

Suppose K keeps l degree-one and s degree-two cover vertices. Then |N(K)|<=t=min(m-tau,l+2s). With fixed l,s, the number of required outside survivors is m-k-l-s. The corresponding binomial coefficient is monotone in the available outside count as |N(K)| decreases. Consequently

**A_k(G_x) >= sum_(l=0..o) sum_(s=0..tau-o) binom(o,l) binom(tau-o,s) binom(m-tau-t,k-tau+l+s-t).**

This bound depends only on m,tau,o and is sharp whenever m>=3tau-o, by disjoint edges/P3 and isolated points. At k=tau it guarantees at least 2^o minimum covers (the l substitutions preserve size; overlaps can create extras). For k=tau+1 it reads additional choices of one degree-two center without treating shared neighbors as independent.

An equivalent exact coefficient computation uses the cover polynomial P_G(z)=sum_(D cover) z^|D|. For a path on s vertices P_0=1, P_1=1+z, P_s=z(P_(s-1)+P_(s-2)); square P=2z²+4z³+z⁴; component polynomials multiply. Then A_k=[z^k]P_G, and isolated vertices contribute (1+z).

## 3. A stronger actual-near-extremizer test at exact budgets

For a shielded J of length L inside bin I, write b=|A intersect I| and Delta=r3(N)-|A|. For each k and a uniform exact k-deletion bank from B, the expected number of freed sites is exactly sum_(x in J) A_k(G_x)/binom(m,k). Therefore some deterministic bank of cost k frees at least this average. The actual near-extremizer must satisfy

**b+Delta+k >= [r3(L)/(2L-1)] sum_(x in J) A_k(G_x)/binom(m,k).**

This uses the same legal AP-free translate average on the liberated shielded window. Substitution of the explicit lower bound above makes a rigorous sufficient test for an improving exchange from the physical blocker histogram. In particular, if Z sites have tau<=k and at least o_0 odd paths, then at k=their common tau the fixed-budget liberation expectation is at least Z 2^o_0 / binom(m,k); the exact coefficient bank also counts all sites of smaller tau. At k=1 this specializes to the named linear response 2N1+N2star from the peer (summed over all deletions), and for k>1 it prices nonlinear interactions.

This is a lower bound on liberation for whichever actual near-extremizer histogram is observed. It still does not force that histogram into a low-cover regime: the average edge count can grow with N, and the Jensen bound can then be too small. A claim of linear liberation for actual near-extremizers from occupancy alone would not follow. The useful next input is a lower tail bound on the distribution of tau,o or a collection of small shared covers. Neither signed mean follows.

## Exact controls

Enumerate all 882 AP-free subsets of {-6,...,-1,1,...,6} with x=0. For each, construct G_x literally, enumerate every deletion subset of B, and compare the actual exact k-cover counts against the fixed-budget lower bound for all k: 4,424 checks. Independently compare the Bernoulli lower bound at p=1/4,1/2,3/4 using integer numerators: 2,646 checks. All pass.

Three roots: [partial-cycle solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3) retains omitted sites as named components; [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) prices shared rather than disjoint neighbors; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates independent choices from a physical coupling. This is a blocker-cover theorem, not a closure of the near-extremal AP problem.
