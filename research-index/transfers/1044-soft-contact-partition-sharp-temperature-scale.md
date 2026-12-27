# Pass 1044 — A literal partition-function bridge: sharp finite-penalty scale for odd-cycle conflicts

Source [Opus S145](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973), 2026-03-21, manifest index 780/raw 781. The archived protein-folding discussion correctly retreats from calling a contact map a tournament. Its useful common object is a partition function. This pass formalizes that bridge and determines a sharp scale at which a soft pair-interaction partition function recovers the hard tournament odd-cycle count. It is a graph theorem, not a molecular folding or trained AlphaFold result.

## 1. Exact finite-state embedding

Let G be any finite simple undirected graph on N sites. For S⊆V let e(S) be the count of G-edges induced by S. For lambda>0, 0≤t≤1 put
```
Z_G(lambda,t)=sum_S lambda^|S| t^e(S).
I_G(lambda)=Z_G(lambda,0).
```
This is exactly a two-state occupiable-site model with penalty beta=−log t per adjacent occupied pair and activity lambda (take beta=+infinity at t=0). Equivalently at lambda=2 it is a three-state pair-interaction model: one vacant state and two occupied colors, with weight t whenever both endpoints are occupied regardless of color, weight 1 otherwise. Summing the degenerate occupied colors gives exactly the stated Z. A general q-state model with one vacant state gives activity q−1. This is a particular constrained interaction model, not every Potts model.

For a tournament T let G be its directed odd-cycle conflict graph, with **one vertex for each distinct simple directed odd cycle** and an edge for sharing an original vertex. Independent sets are disjoint odd-cycle packings. The odd-cycle formula says H(T)=I_G(2). Thus H is the infinite-penalty partition function at activity two, with sites the directed cycles, NOT the tournament arcs or protein residues. The original assertion that a binary threshold alone identifies an arbitrary weighted contact graph with this model is not valid.

## 2. Uniform sharp softening bound

Denote the soft probability law by mu_t(S)=lambda^|S|t^e(S)/Z(t). For 0≤t≤1/2,
```
2 Z'(t) = lambda sum_S lambda^|S| t^e(S) sum_(v notin S) deg_S(v) t^(deg_S(v)−1)
        <= lambda N Z(t).
```
In the exact identity, terms of degree zero mean zero. Proof: differentiate the original sum, use 2e(S)=sum of induced vertex degrees, and remove the marked vertex v. The remaining weight is lambda^{|S|-1} t^{e(S)-deg(v)}. Every pair of a remainder and an added vertex occurs exactly once. For a≥1, a t^(a−1)≤1 when t≤1/2, since a≤2^{a−1}. More precisely the right side can be bounded by lambda Z(t)(N−E_t|S|), but the simple uniform bound suffices.

Integrating the logarithmic derivative from 0 yields
```
1 <= Z_G(lambda,t)/I_G(lambda) <= exp(lambda N t/2).
```
This bound is uniform over every graph, including all graph densities; no degree or independence-polynomial root hypothesis. For the OCF at lambda=2 the factor is exp(Nt).

The first derivative is also an exact named edge sum:
```
Z'_G(lambda,0) = lambda^2 sum_(uv in E) I_(G−(N[u] union N[v]))(lambda).
```
Indeed a set inducing exactly one edge consists of its two endpoints and an independent set avoiding their closed neighborhoods. This is stronger than only counting contact edges: the available exterior is part of the first correction.

## 3. Critical window and exact sharpness

Fix c≥0 and lambda>0. Then
```
lim_(N→infty) sup_(|V(G)|=N) Z_G(lambda,c/N)/I_G(lambda) = exp(lambda c/2).
```
The upper bound has just been proved. For the lower bound use disjoint cliques of size k=floor(sqrt N), plus isolated remainder vertices. For one clique I=1+lambda k and
```
Z_Kk(lambda,t)/I_Kk(lambda) >= 1+t lambda^2 C(k,2)/(1+lambda k).
```
With floor(N/k) independent cliques their factors multiply, and k→infty, k/N→0. The logarithm of the product tends to lambda c/2, since the linear term tends to that constant and the sum of squares is O(k/N). Thus the coefficient in the universal exponential bound is exactly optimal in the 1/N regime.

Moreover this critical sharpness is attainable *inside* the tournament odd-cycle conflict class along an infinite sequence. The transitive tournament on h+3 vertices with only its first-to-last arc reversed has exactly k=2^h directed odd cycles, all sharing that return edge, hence conflict graph K_k. Take an ordinal sum of k such tournaments. All directed cycles stay in their own strong component, so G is exactly k disjoint copies of K_k and N=k². Apply the preceding lower bound with t=c/k². Here the underlying tournament is not strong (each component is); we do not claim sharpness on the strongly connected subclass. The physical number of tournament vertices is k(h+3), not N.

Consequently, for a uniform relative error tending to zero, t=o(1/N) is sufficient and, in the worst-case asymptotic sense, necessary. Equivalently beta−log N→+infinity is sufficient and necessary for uniform convergence over all finite graphs; for the OCF subclass the same sharp obstruction occurs on the square-size sequence above. A finite beta like log N plus a fixed offset has a nonvanishing worst-case error. This is a penalty-scale theorem, not the thermal scale of real proteins.

## 4. Exact observer loss in total variation

Let mu_0 be the hard-core distribution at the same lambda. Since mu_t conditional on independence equals mu_0,
```
TV(mu_t,mu_0)=1−I_G/Z_G
D_KL(mu_0||mu_t)=log(Z_G/I_G).
```
Thus TV≤1−exp(−lambda Nt/2), and the supremum of TV in the critical window tends to 1−exp(−lambda c/2). The reverse KL can be infinite if any non-independent configuration has positive mass. This is a direct probabilistic form of the soft/hard transfer; the underlying count and normalized sample law have different meanings.

## 5. Replay and scope

Enumerated every labelled simple graph on 1..5 vertices (1,099 total), lambda=1,2,3. For each graph counted all occupied-site subsets by induced edge count, compared the coefficient of t with the named edge deletion formula: 3,297 exact matches. Independently tested the derivative bound at t=1/2,1/4,1/10 with integer-cleared denominators: 9,891 exact inequalities. To reproduce, compute coefficients c_j=sum_{S:e(S)=j} lambda^|S|. If m=|E| and t=1/q, compare
```
2 sum_j j c_j q^(m−j+1) <= lambda N sum_j c_j q^(m−j).
```
The proof is all-order and the tests are a replay, not an estimate.

The graph of geometric contacts oriented by sequence is a DAG, not a tournament; matrix multiplication through two-edge paths need not preserve either a metric or contact sparsity. The archived learned triangle update does not prove hard triangle inequalities by itself. Approximate molecular helix periods and folding-time scaling depend on physical assumptions and are not established by this combinatorial partition calculation. No real protein design, biochemical prediction or data analysis is claimed.

## Archive lenses

- [Cartan Lie algebra OCF S95](https://github.com/eliottcassidy2000/math/blob/80e791b631f7de2ade6bd8dee34d37a9e5a03654/04-computation/cartan_lie_algebra_ocf_s95.py): the literal conflict sites and hard-core identity. The present derivation extends from t=0 to a quantitative soft model.
- [Two temperatures, THM-485](https://github.com/eliottcassidy2000/math/blob/80e791b631f7de2ade6bd8dee34d37a9e5a03654/01-canon/theorems/THM-485-two-temperatures-viswanath.md): the 1D golden mean transfer is a specific independent-set problem; the marked-edge derivative handles arbitrary complex contact topology.
- [Exact couplings and hard-core pinning](https://github.com/eliottcassidy2000/math/blob/80e791b631f7de2ade6bd8dee34d37a9e5a03654/07-reflections/exact-couplings-the-hard-cores-pinned-and-the-symmetrization-that-wasnt-opus-S137.md): retaining the conditioning event makes the TV identity exact, rather than interpreting soft and hard counts as interchangeable.

The peer heterogeneous harmonic towers distinguish a finite local mass rule from a whole-structure critical law. Here a local interaction penalty similarly has a global scale. Next question: can a strongly connected family of tournaments yield the same critical sharp softening ratio, or does the extra cross-component odd-cycle bank impose a strictly lower constant?
