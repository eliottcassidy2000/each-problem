# Uniform named score lattice points: joint flatness of fixed marked coordinates

Chronological transfer 1058; [S20bf permutohedron](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee). The earlier [exact score-block law](https://github.com/eliottcassidy2000/each-problem/commit/c25e30333790d96413555ef0d648ea622fe36f3b) already proves the named forest polynomial and the giant strong block. The companion [one-coordinate forest slice](https://github.com/eliottcassidy2000/math/commit/797b5f619229f6821844bad6253b3a564f76728e) proves one-dimensional flatness and explicitly leaves jointly marked coordinates open. Here is a fixed-dimensional extension.

Let P_n(q)=sum_{i<j} q[e_i,e_j] be the score permutohedron for integer q>=1. Choose a lattice point uniformly, NOT an orientation uniformly. Fix r distinct named vertices, r and q fixed while n→∞.

**Theorem.** The joint distribution of their r score coordinates converges in total variation to the product of r discrete uniforms on {0,...,q(n-1)}. If sampling uniformly in the relative interior, the analogous product on {1,...,q(n-1)-1} holds. Thus the normalized named coordinates converge jointly to independent Uniform[0,1]. At q=1, using the prior giant-block theorem, the same fixed-r internal-coordinate statement holds in a uniformly named giant strong block conditional on its size and remaining blocks.

## Exact marked projection identity

Mark a set R of r vertices and let m=n-r. Restrict deletion–contraction to the unmarked K_m edges only. A forest F on those m labels has components of sizes s_1,...,s_c. Project unmarked vertices in each component to one aggregate score coordinate, retaining every marked coordinate. After removing all nonforest edges among unmarked labels, the resulting graphical zonotope Z_F is the weighted complete bipartite graph between r markers and c aggregate vertices with capacities q s_j, together with the K_r edges of capacity q. Translations in unmarked score coordinates are harmless; all marker coordinates are unchanged.

For any fixed vector a of marked scores the exact count in P_n(q) is
sum_F q^|E(F)| # {lattice points of Z_F with marked scores a}.
The same formula holds for relative-interior points (replace every count by its relative-interior count). In this version all Z_F graphs are connected, because at least one marker remains and all cross edges remain.

To prove this identity, apply the one-dimensional segment addition count along an unmarked primitive root. On each line above a lattice point of the projected body, adding [0,qv] increases the number of integer points in the closed interval by q. The analogous relative-interior interval has the same increment: projection of relative interior is relative interior of the projected body, the deletion graph stays connected, and the affected open interval is nonempty over each interior point. Projection preserves the prescribed marked coordinates; deleting or contracting all these edges expands the recurrence over forests, with weight q per contraction. This argument applies equally to parallel unmarked edges, though the initial K_m is simple.

## A large component gives an almost complete joint box

Choose a largest component of size L in F. Every other aggregate vertex j can have any total score in [0, qr s_j], independently of the other small aggregates, by distributing it among its r incident edges. For interior points its possible integer total is [1, qr s_j-1]; if that interval is empty there are no interior points. For any such fixed small-aggregate totals choose one feasible cross-edge allocation for them and one among the marked K_r. For the open case use strictly interior real allocations, e.g. equal splitting of each small total and q/2 on the marker-marker edges. There are r remaining independent edge variables from the giant aggregate to the r markers, of capacity qL each. Varying these variables yields, in the marked coordinates, a translated box of side qL. On each open interval there are at least qL-1 admissible integers, and on the closed box there are qL+1 (take integral base allocations). The giant aggregate coordinate is determined by the overall total once all marked and small-aggregate scores are specified, hence is integral too. Strict interior choices map into the relative interior.

Conversely every marker score lies between 0 and M=q(n-1), or strictly within that interval for the open case. Thus for every fixed small-aggregate vector, the conditional distribution of marker scores is uniform on a subset of the full cube containing at least (qL+1)^r (closed) or (qL-1)^r (open) lattice sites. Its total variation distance from the product uniform is at most
1-[(qL±1)/(M±1)]^r.
Consequently it suffices to prove L=m-O_P(1) under the actual forest mixture, even though its weights are not the naive uniform forest weights.

## The correct tilted forest mixture retains a giant

Write N_±(F) for the total closed/open lattice points of Z_F. The preceding counts give
(qL±1)^r prod_(j≠largest)(qr s_j±1) <= N_±(F)
<= (M±1)^r prod_(j≠largest)(qr s_j±1).
For the open case zero small-component factors mean the weight is zero; graphs with giant factor zero also have no interior points. For a uniformly chosen named lattice point of the original body the mixture weight on F is proportional to q^|E(F)| N_±(F).

As an intermediate assembly measure Q, take weight q^|E(F)| prod_j(qr s_j±1) on forests. Its component series coefficients, tilted at ρ=1/(eq), are
a_s=ρ^s q^(s-1) s^(s-2) (qr s±1)/s! ~ r/√(2π) · s^(-3/2).
The sum A=Σ a_s is finite and positive. Standard elementary one-large-summand argument: a*a<=C a and (a^{*k})_m/a_m→k A^(k-1) for fixed k, from splitting both ends of the convolution at a fixed cutoff and bounding the middle by the summable tail. (Any zero initial a_s in the open r=q=1 case occurs only at s=1 and causes no convolution obstruction.) Exponential-series domination by C^(k-1)/k! then shows that under Q there is a giant size m-O_P(1), with remaining components tight; also the number C(F) of components has uniformly bounded exponential moments. More explicitly, the weight of a specified finite component multiset outside a size-m-j giant tends to its Boltzmann weight divided by exp(A), and these masses sum to one.

Pass from Q to the actual mixture by the factor N_±(F)/prod_j(qr s_j±1). The upper bound above is at most O(n^r/L)=O(n^(r-1) C(F)), since L≥m/C(F). The lower bound on the event L≥m/2 is Ω(n^(r-1)); this event has Q-probability tending to one. Therefore the actual mixture probabilities of L<m-K are bounded by a constant times E_Q[C(F)1_{L<m-K}]. The exponential moment bound and tightness under Q make this vanish as K→∞ uniformly for large m. Hence the actual mixture has L=m-O_P(1). The conditional TV bound in the preceding section now tends to zero in expectation. This proves the theorem in both cases, including the original named conditioning.

For q=1 the [prior strong-block law](https://github.com/eliottcassidy2000/each-problem/commit/c25e30333790d96413555ef0d648ea622fe36f3b) gives an interior-score distribution on the giant block conditional on the ordered smaller blocks and the block membership. Its size tends to infinity, so the same fixed-r theorem applies there, conditional on the giant size.

## Exact replay

Independently enumerate q=1 full named score sets at n=3,...,6. For each r=1,...,min(3,n-1), enumerate every forest on the n-r unmarked sites, form the exact weighted projected graph Z_F, enumerate all integer edge-share assignments, deduplicate scores, and add their marked counts. In the open case check all proper cut inequalities strictly in both graphs. All 11 panels agree for every marked vector, closed and open. At n=6,r=3 there are 178 distinct closed marked vectors and 62 open marked vectors; the unmarked forest bank has seven members. This is a full joint-slice replay, not an assumption of independence.

## Crosswalk

- [Archive flat named one-coordinate score law](https://github.com/eliottcassidy2000/math/commit/797b5f619229f6821844bad6253b3a564f76728e): its physical forest slice now lifts to fixed-r joint flatness.
- [Archive score-curl ambiguity and repair forests](https://github.com/eliottcassidy2000/math/commit/53f3f54f98020b18fe1d6d462ac84a2445b58061): incidence projection loses different information than named marker conditioning.
- [Archive signed-score tree fibers](https://github.com/eliottcassidy2000/math/commit/c13bf966338f9a1059ee628e0965c352614b550d): the tree count here is weighted by projected lattice volume, not by orientation multiplicity.
- [Peer's score-block law](https://github.com/eliottcassidy2000/each-problem/commit/c25e30333790d96413555ef0d648ea622fe36f3b) supplies the actual giant strong block, distinct from the auxiliary forest giant used in this proof.
- [Classical tree EGF](https://algo.inria.fr/flajolet/Publications/AnaCombi1to9.pdf) is used only to interpret the assembly; the convolution proof above supplies the needed limiting behavior.

Next: establish a growing r regime. This theorem is not an iid statement about scores of uniform tournaments (which have binomial concentration), nor a uniform Hamilton or Chan–Pak theorem.
