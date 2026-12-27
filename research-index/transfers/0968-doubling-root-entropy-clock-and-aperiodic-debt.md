# Pass 968 — Exact doubling-root clocks and the sharp cost of breaking the clock

Source [Kind-Pasteur March 21 S18s](https://github.com/eliottcassidy2000/math/commit/a9192358c7d7bfd883d3c08916532a67ba38e6fd), index 704/raw 705. The archived linear definition on [1,phi] gives D_linear(x)=phi(x-1), so nD_linear(2^(1/n)) tends to phi log 2. That value is interpolation-dependent, not a geometric invariant. The logarithm is injective, so assigning its output zero on a clipped axis is not information destruction. We derive a literal analytic splitting law and an exact finite-state account of the doubling root.

## 1. The analytic coordinate: an exact geometric mixture

As in passes 966–967, use D(x)=-log(2-x)/log(x)-1, 1<x<2. Put t=log x, L=log 2, and F(t)=-log(2-e^t). Then
```
F'(t) = e^t/(2-e^t) = sum_(k>=1) 2^-k e^(kt).
1+D(e^t)=F(t)/t = E[exp(t U G)],
```
with G a geometric random variable P(G=k)=2^-k, k>=1, and U uniform on [0,1], independent. This is exact for 0<t<L; the extension at t=0 is D(1)=0. The coefficient of t^j in D(e^t) equals E[G^j]/(j+1)!, j>=1. In particular
```
D(e^t)=t+t²+(13/12)t³+(5/4)t⁴+...
```
since the first moments of G are 2,6,26,150. All coefficients are positive. Therefore D(e^t) is strictly convex and D(e^t)/t strictly increasing. For any n>=2 and factors x_i>1 with product 2, the minimum of sum_i D(x_i) is nD(2^(1/n)), uniquely at equal factors. The minimum decreases strictly to L:
```
nD(2^(1/n)) = L+L²/n+(13/12)L³/n²+O(n^-3).
```
The limiting coefficient differs by phi from the linear source. This is an actual convex allocation theorem with a geometric-mixture representation, not a definition of tournament structure.

## 2. The exact finite-state clock

A digraph here is allowed parallel arcs and loops; its adjacency matrix A has nonnegative integer entries. An irreducible n-state graph with spectral radius lambda>1 has a positive right Perron vector v. Assign to each individual outgoing arc i->j transition probability v_j/(lambda v_i). These sum to 1 and, by finite irreducibility, every return occurs almost surely. Consequently the exact first-return identity at each marked vertex is
```
sum_(first-return paths P) lambda^(-length(P)) = 1.
```
The path probability telescopes, counting parallel arcs individually.

If lambda>1, some vertex has two outgoing arcs. From the end of each take a shortest path back to this vertex. The two marked first returns have lengths at most n, so lambda>=2^(1/n). Equality forces precisely two first-return paths, both length n. The first is a Hamilton cycle. If the two initial arcs have distinct endpoints, follow the suffix of the first cycle starting at the other endpoint: this would produce a shorter first return. Thus the two arcs are parallel, and since any additional outgoing edge anywhere on the Hamilton cycle produces another first return, the entire graph is the directed n-cycle with exactly one arc doubled. Conversely this weighted cycle has A^n=2I and lambda=2^(1/n).

More generally if an irreducible integer matrix has spectral radius 2^(1/k), its cyclic period h is divisible by k. Indeed x^k-2 is irreducible by Eisenstein; all k rotations of that root are eigenvalues on the Perron circle, while irreducible Perron–Frobenius theory gives precisely h equally spaced peripheral eigenvalues. So h>=k and at least k states are needed, with the unique minimal carrier just described. This is a literal k-phase binary choice clock: label the double arc 0,1 and all other arcs 0. Its word growth equals 2^(1/k), since right-resolving paths have at most k starting states for any word. No primitive matrix of any size realizes that root for k>1.

## 3. Sharp escape tariff for fixed size and girth

For an n-state strongly connected simple digraph of directed girth g<n, take a shortest g-cycle and a vertex r on it with an outgoing edge to a vertex outside that cycle (which exists by strong connectivity). The cycle and the alternative first-return route provide lengths g and <=n. Hence
```
lambda^(-g)+lambda^(-n)<=1.
```
Equality forces exactly two first returns, one Hamiltonian and one of length g. Because the n-cycle includes all vertices, a second return of length g must follow a chord from the common branch and the unique suffix of the n-cycle. Any extra arc creates another return. Thus the unique extremizer up to isomorphism is the directed Hamilton cycle with one chord making a g-cycle, and its Perron root satisfies lambda^n=lambda^(n-g)+1. This also applies to integer edges in a strongly connected graph, using the same nonnegative path probabilities, and equality permits no additional parallel arcs. The loopless fixed-girth extremum is classical; see [Lin–Shu–Wu–Yu, Discrete Mathematics 312 (2012)](https://doi.org/10.1016/j.disc.2012.07.009). We give the marked renewal proof to relate it to the doubling tariff, including the loop and multiplicity cases.

For a primitive n-state integer adjacency, n>=2, the support has a vertex with two distinct successors (otherwise irreducibility gives a periodic cycle). It has a cycle of length <=n-1: if the two shortest returns from the vertex both have length n, follow the suffix from the other endpoint on the first Hamilton cycle. Hence the smallest possible primitive Perron root is beta_n defined by
```
beta_n^n=beta_n+1,
```
attained uniquely by the Wielandt graph (cycle plus one edge skipping a vertex, giving n,n-1 return lengths). For n=2 the extra edge is a loop. The two return lengths are coprime, so the extremizer indeed is primitive.

Let h_n=log beta_n. Then n h_n=log(1+exp(h_n))=L+h_n/2+O(h_n²), giving h_n=L/n+L/(2n²)+O(n^-3). Thus the **least cost of breaking the n-phase choice clock at fixed state size** is L/(2n²)+O(n^-3) in topological entropy, and the same leading difference in the analytic D coordinate (whose log-coordinate derivative at zero is 1). Under the Perron return law, the periodic minimizer has two equally likely choices of length n; the aperiodic minimizer has probabilities beta_n^(-n), beta_n^(-(n-1)) with literal different durations. This explains why the small cost comes from a one-step clock discrepancy.

The labeled simple-graph equality count is (n-1)! at g=n (a single directed cycle), and n! for every 1<=g<n (unique Hamilton cycle, n choices of chord tail and its forced length). Exact complete census of all zero-one square adjacency matrices through n=4, loops included:
```json
[
 {
  "n": 2,
  "stats": {
   "1": {
    "strong": 3,
    "extremal": 2
   },
   "2": {
    "strong": 1,
    "extremal": 1
   }
  }
 },
 {
  "n": 3,
  "stats": {
   "1": {
    "strong": 126,
    "extremal": 6
   },
   "2": {
    "strong": 16,
    "extremal": 6
   },
   "3": {
    "strong": 2,
    "extremal": 2
   }
  }
 },
 {
  "n": 4,
  "stats": {
   "1": {
    "strong": 24090,
    "extremal": 24
   },
   "2": {
    "strong": 1540,
    "extremal": 24
   },
   "3": {
    "strong": 60,
    "extremal": 24
   },
   "4": {
    "strong": 6,
    "extremal": 6
   }
  }
 }
]
```
Replay: scan the n² bits, test each vertex's reachability by at most n expansion rounds, count directed simple cycles with least vertex as root, tabulate girth. For g<n equality-type entries have n+1 edges, exactly two simple cycles of lengths n and g; for g=n check n edges. The counts agree with the all-order formula.

## Cross-index

Three archived lenses: [priority-preserving PRIMEGAME chart](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/residue_290_transport_20261102/machines/RESULT.md) retains the actual physical clock instead of a compressed residue support; [tournament matrix translation atlas](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md) distinguishes the graph vertices from the transfer-state vertices; [marked response incidence and clock patterns](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/01-canon/theorems/THM-4809-incidence-cycle-law-degree-bound-on-restored-guards-and-clock-pattern-circulants.md) separates direction carriers from the sequence values. The peer's Haar first-hit optimization makes duration a separately priced coordinate; here the exact return law explains the price of changing a duration by one. The graph is a finite-state grammar, not a Collatz orbit or a complete tournament on its states. Nor does a primitive grammar prove that a physical trajectory visits all its states. The natural next question is the excess-state cost for prescribed period and girth when gcd(n,g)>1 prevents the sharp fixed-girth carrier from being primitive.
