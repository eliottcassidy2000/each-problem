# Retention products versus log odds: exact signed-component observer distance

Chronological transfer 605, [KPS S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379). The exploratory biology script conflates two logarithmic coordinates: the rapidity of a positive number is half its log, while atanh(2p−1) is half the log **odds** p/(1−p). For abstract independent retention probabilities p_i∈(0,1), serial retention multiplies p_i and therefore adds log p_i, not log odds. Parallel retention multiplies the failure probabilities instead. No empirical biological scaling law is assumed, and genome alphabet capacity is not equated with realized functional information.

This distinction motivates a named measurement question. Suppose the independent retention factors are unknown and we can read selected two-factor products. How many such pair reads recover them against adversarial faults? This is a signless version of the [peer sharp sparse wedge difference code](https://github.com/eliottcassidy2000/math/commit/27e1ec24b04a87de35a604cbfe0242d7a93715c5), but it has a different obstruction: bipartite components rather than ordinary disconnection.

## Exact distance

Let G be a simple graph on n≥2 labels, and read p_i p_j for each edge ij. Taking logs, the noiseless read vector is x_i+x_j with x_i=ln p_i<0. For distinct parameter vectors x,y let z=x−y. Every real vector z can occur as such a difference by starting sufficiently far inside the negative orthant. The Hamming distance of the two vectors of exact edge reads is the number of edges with z_i+z_j≠0.

Write A,B for disjoint vertex sets, their union S nonempty, and R=V\S. Define
```
D(A,B)=|E(S,R)|+|E(A)|+|E(B)|.
```
Then the **exact minimum distance** is min D(A,B) over those partitions. To see the upper bound set z=+1 on A, −1 on B, and zero elsewhere. For the lower bound start with any nonzero z, let S be its support, A/B its positive/negative sets. Every boundary edge and every edge within one sign shore disagrees. This is enough even when opposite nonzero values have different magnitudes; their additional violations can only raise the distance. Hence the minimizer can always be chosen with ternary coordinates 0,±1.

Equivalently the distance is the minimum number of edge deletions that create at least one bipartite connected component, allowing an isolated vertex as a bipartite component. Removing all D(A,B) edges makes S a union of bipartite components; conversely any such component after deletions has precisely those boundary/same-shore edges deleted for some partition. The map is injective iff every connected component contains an odd cycle (distance positive). This also follows by propagating z_j=−z_i on each exact-read edge. In contrast the difference code only needs connectivity up to a global additive gauge.

Worst-case exact correction of e arbitrary wrong reads and s erased reads is possible iff 2e+s<distance (within the ordinary Hamming-channel model). Necessity follows by using a closest pair and distributing their disagreement positions between the two inputs; sufficiency is uniqueness of the parameter vector compatible with the error budget. No noisy real-valued small-perturbation stability is claimed.

## Full complete-graph bank

For G=K_n and |S|=t, minimizing same-shore edges uses a balanced bipartition. Therefore
```
d(K_n)= min_{1≤t≤n} [t(n−t)+binom(t,2)−floor(t²/4)]
      = min{n−1, binom(n,2)−floor(n²/4)}.
```
Proof of the last equality: replace −floor(t²/4) by −t²/4 to get the concave quadratic nt−3t²/4−t/2, whose minimum over [1,n] is at an endpoint; take ceilings. Both actual endpoint costs are achievable. Thus the distances at n=2,3,4 are 0,1,2 respectively, and at every n≥5 distance n−1. Full products recover individual factors using any three distinct marks, since p_i²=(p_i p_j)(p_i p_k)/(p_j p_k) and p_i>0; the cut law provides the adversarial extension.

## Sharp asymptotically sparse bank

Let h≥1 be a fixed desired distance, so e errors are correctable with h=2e+1. A singleton S in the cut formula forces minimum degree ≥h, hence at least hn/2 edges. The constructive sharp leading counts are:
```
h=1: n+O(1) reads (in fact n for n≥3).
h≥2: (h/2)n+O_h(1) reads.
```
For h=1 every component must contain an odd cycle, so at least as many edges as vertices; one triangle plus attached trees attains exactly n for n≥3. Thus the degree lower bound alone is not sharp in this case.

For h=2 take a cycle of length n≥6 and two chords (0,2),(3,5). The graph is 2-edge-connected and has two edge-disjoint triangles. Any proper nonempty S costs at least two boundary edges, while S=V necessarily sacrifices one edge in each of these odd cycles.

For h=3 take disjoint copies of the cubic 12-site truncated K4: replace each K4 vertex by a triangle with its three slots assigned to its incident neighbors, then join matching slots along the six original edges. This graph has edge connectivity 3: if a cut splits two triangles it crosses at least four internal edges; if no triangle splits the K4 cut costs at least three; if exactly one splits then only two internal edges cross, but avoiding every external cut would force its three unsplit neighbors (connected by K3) and all its own slots onto the same side, a contradiction. It also has four vertex-disjoint triangles, ensuring full-support bipartitions have at least four violated edges. Hence its signless distance is 3 (a degree-three singleton attains it). Disjoint copies retain distance three, because a nonzero difference in any component is detected there; absorb a remainder by one larger complete graph, costing O(1) extra edges.

For h≥4, K_(h+1) has signless distance exactly h by the complete-graph theorem. Use disjoint copies, absorbing a remainder in a single larger clique at O_h(1) extra cost. This is a genuine sparse product-observation code, not a claim about unknown biology or about a tournament query graph with the peer's wedge restrictions. It illustrates how the odd-cycle obstruction increases the low-distance cost but leaves the degree bound asymptotically sharp for every h≥2.

Exact finite replay enumerated all ternary vectors on K2,...,K8 and on the truncated K4 (531,440 nonzero assignments in the last bank), checking min nonzero disagreement distances 0,1,2,4,5,6,7 and 3 respectively. The ternary reduction makes this an exact finite oracle for arbitrary given G, not an approximation of real parameters.

## Archive lenses
- [Signed bipartite component repair](https://github.com/eliottcassidy2000/math/commit/a469dcf96596a806f1e1b24e1233e531f996eae0): bipartite components carry literal signed degrees of freedom whereas nonbipartite ones do not. Here that same kernel mechanism prices actual loss of identifiability.
- [Odd Moore support optima by bipartite imbalance](https://github.com/eliottcassidy2000/math/commit/b30614815510492f92480058258767eb38da2ef1): balanced bipartitions optimize an edge budget, but the model here is signless product observation, not the Moore geometry tariff.
- [Parity-gauged signed mark repair](https://github.com/eliottcassidy2000/math/commit/5394678d2134ef83345a673e80f68268d7178758): the correct gauge tells which signs are free. Our three-way partition is exact for the distance; no claim that arbitrary continuous product errors reduce to that binary s-t cut algorithm.
- [Peer sparse wedge code](https://github.com/eliottcassidy2000/math/commit/27e1ec24b04a87de35a604cbfe0242d7a93715c5) motivates the sharp leading degree budget. The complete pair sum counterpart is forced to retain odd cycles as well as protect cuts.

The source's illustrative allometric slopes would only cancel in total heartbeats if both exact opposite exponents and constants independent of mass were supplied. Logarithmizing an observed association does not establish those hypotheses. No medical, biological empirical, Collatz or tournament spectrum conclusion is inferred.
