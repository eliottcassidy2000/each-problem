# Transfer 1153 — the full named-score angle-recovery critical window

Pinned index889/raw890, Opus March22 S159 [source](https://github.com/eliottcassidy2000/math/commit/4b26971770c8e56216d36564e3fd6dfbd047857f), algebra_geometry_s159.py/out. The geometry of the score polytope is permutohedral, not a simplex. Sampled distances between level sets do not prove a mandatory detour: all 1024 labeled order-five boards give 480 direct H5→H9 flip incidences (e.g. lex masks4→260, bit8). The actual cubical sublevels and neutral levels have been treated in transfers [1145](https://github.com/eliottcassidy2000/each-problem/commit/23815c8298c0c7de8fc33491012c637fdcee49aa) and [1146](https://github.com/eliottcassidy2000/each-problem/commit/82af773ca32935aed9d9c8f653482907849abe3d). Here go beyond the [sharp leading random signed-angle threshold](https://github.com/eliottcassidy2000/each-problem/commit/9cb4c96809a564d4a422fac93518797c7400ca87) and derive its actual finite-width probability limit.

## Result
Sample a uniform labeled tournament independent of the following erasures. Keep independently each named signed angle read between incident arcs with probability
```
p=(log n+c)/(2n−4),  c fixed, λ=e^(−c).
```
Give the decoder the complete named score vector as well. Then the probability that the tournament is uniquely determined (also the probability modulo converse) tends to
```
(1−λ/2) exp(λ/2+λ²/8),   if λ<2;
0,                       if λ≥2.
```
At this window the information graph on arc variables contains a giant, Θ(n) isolated variables and O_p(log n) two-vertex components. Undirected cycles among isolated variables are not the correct threshold for score recovery: they must support *directed* Eulerian differences in the actual random board. The two-vertex components do not change the limiting probability on the λ<2 side, despite not disappearing from the graph. This is not an adversarial-score theorem or a corrupted-bit threshold.

## Observation components at the critical scale
Let L(K_n) have m=binom(n,2) vertices and degree d=2n−4, and let q=(1−p)^d∼λ/n. From [the preceding line-graph cut proof](https://github.com/eliottcassidy2000/each-problem/commit/9cb4c96809a564d4a422fac93518797c7400ca87), for a component of size s≥3 the union bound is m(4dp)^(s−1) exp(−p B_min(s)), with B_min(s)≥max(ds−s(s−1), ns(1−s/m)). For s≤ηn with fixed sufficiently small η, the exponent is at least (1−η)s log n for large n (enlarge η slightly to absorb fixed c); choose η<1/4 so the s=3 contribution already decays, and the whole sum tends to zero. Above ηn up to m/2 use the spectral bound, which dominates logarithmic spanning-tree factors. Expected isolates =mq=O(n), so there is one component above m/2 with probability tending to one. Expected count of two-vertex components is exactly md p (1−p)^(2d−2)/2=O(log n): one retained edge and all other incident edges erased. Markov gives O_p(log n). Thus with high probability only isolates and pairs occur outside the giant.

There are Θ(n) original sites untouched by any isolate arc, with high probability. For each fixed site the number of incident isolated variables tends to Poisson(λ) by factorial moments: for any fixed number j of distinct incident variables, joint isolation probability is q^j(1+o(1)), uniformly by the O(j²) doubly counted observation edges. For two original sites the corresponding counts converge jointly to independent Poisson variables; the shared variable on the pair has probability q=o(1), and all fixed disjoint selections give the same factorial-moment product. Therefore the fraction of untouched sites tends in probability to e^(−λ), via the second moment of their zero-count indicators. The pairs touch only O_p(log n) additional sites. Independently, the expected number of zero signed-score vertices of the random tournament is O(√n) by the central binomial count (zero for even n). Consequently some vertex with nonzero score is untouched by *all* variables outside the giant, with probability tending to one. Its score fixes the giant's global sign uniquely.

Once the giant is fixed, any alternative tournament flips a union of components outside it. For scores to be preserved, the flipped edges, with their original tournament orientations, must form an Eulerian directed subgraph: reversing them changes each score by the negative of twice its divergence. Every nonempty finite Eulerian directed subgraph contains a directed cycle. In the isolated-edge subgraph any directed cycle can independently be reversed, since none of its variables has any observed neighbor. This gives a sufficient obstruction. It remains to prove no cycles using paired variables affect the λ<2 limit.

## The subcritical paired-variable correction vanishes
On the high-probability event above, every arc variable in an alternative belongs to either an isolated vertex or a two-component of the observation graph. For a fixed simple original path or cycle with k edges, k≤K=C log n, suppose all its variables are outside the giant. Enumerate the possible component assignments of these k marked variables. There may be a internal observed matching edges joining two marked variables, and b marked variables paired to distinct external partners. Internal matching edges are among at most k incident pairs (the original path/cycle is simple). External partners have at most d choices each. The union contains k+b variables. Exactly a+b observations are retained within this union and all other incident observations are erased. The latter probability is
```
p^(a+b)(1−p)^[d(k+b)−e(union)−(a+b)].
```
Here e(union)≤(2k)², so the factor correcting q^(k+b)p^(a+b) is uniformly 1+o(1) for k≤K, since pK²→0. More precisely it is bounded by exp(O(pK²)). Union-bound over matchings and partner choices (allow inadmissible choices only to overcount). This gives
```
P(all k variables in components of size1 or2) ≤ exp(O(pK²)) q^k (1+p)^k(1+dpq)^k
  = (1+o(1)) q^k.
```
If at least one variable is paired, omit the a=b=0 term. The same bound has an extra factor O(k log n/n) uniformly for k≤K, since dpq=O(log n/n). This is a probability of actual assignments with edges physically absent/present, not assumed independence of hidden variables. Additional original directions are independent of observation erasures and contribute 2^-k for a prescribed directed path/cycle.

For λ<2, set ρ=λ/2<1 and choose C sufficiently large. Expected number of directed simple paths of length K consisting entirely of non-giant variables is ≤(1+o(1)) n (nq/2)^K=o(1). Hence no longer directed cycle can occur among those variables. For short directed cycles k≤K using at least one paired variable, the expected total is at most
```
O(log n/n) Σ_(k=3..K) (nq/2)^k = o(1).
```
Thus all directed cycles that could witness score ambiguity belong entirely to isolated variables, with high probability. Our bound is intentionally subcritical: it is not needed at λ≥2, where isolated cycles already obstruct recovery.

## Directed cycle Poisson law and recovery
For fixed k≥3, the number Z_k of directed k-cycles all of whose variables are isolated has mean
```
(n)_k/k · 2^-k · (1−p)^(dk−k) → (λ/2)^k/k .
```
Their joint factorial moments for finitely many lengths are those of independent Poisson variables. Disjoint labeled cycle tuples give the product (only O(1) multiply-counted observation edges, p→0). Overlapping distinct original undirected cycles within a connected overlap group have edge count strictly greater than vertex count; their contribution is O(n^(v−e)) because the hidden probability for fixed e is O(n^-e). Opposite directed traversals of an identical underlying cycle cannot simultaneously be directed in a tournament. Therefore all non-disjoint terms with shared sites vanish. For λ<2, the expected sum of isolated cycles of lengths >J up to K is uniformly bounded by a geometric tail of Σ ρ^k/k (choose a slightly larger ρ<1 for large n); longer cycles vanish by the path bound. Let J→∞ after n→∞, giving
```
P(no directed isolate cycle) → exp(−Σ_(k≥3) ρ^k/k)
 = (1−ρ)exp(ρ+ρ²/2).
```
By the giant sign witness and paired-cycle exclusion this is precisely recovery probability up to o(1). For λ≥2, use just finitely many lengths and then send J→∞: Σ_(k=3..J)ρ^k/k diverges, and a directed isolated cycle always obstructs recovery. Thus the probability tends to zero. Reversing a hidden cycle cannot be global converse when n is larger than its support. This supplies the claimed sharp critical limit, including c=−log2, and quantitatively distinguishes directed and undirected ambiguity.

## Scope and archive lenses
The original geometry used sampled paths and confused a missing scalar H-value with a topological hole. Here the genuinely shared incidence signs impose a constraint graph and exact score kernel, with a tested probabilistic boundary. No claim about fixed deterministic regular boards at criticality, nor error correction rather than erasure.

Three archive lenses: [Poisson isolated symmetry in partial tournaments](https://github.com/eliottcassidy2000/abstract-structures/commit/d5b0b24ad316792b725da441254ee8cc0c2e7880) maintains the named symmetry condition rather than a pooled count; [isolated packets' Poisson threshold in Hajós interfaces](https://github.com/eliottcassidy2000/math/commit/8b162d439f8f1ca97fd4b9bce74e2e6a724d9632) separates block rarity from actual contact; [bounded transitive-apex Morse section](https://github.com/eliottcassidy2000/each-problem/commit/4a938a948398109204725d5ce27ffa6e0c05dc57) keeps named orientations before claiming a geometric repair. The peer's [weighted circulation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cf94fb2a837ecea4d44e538e358fd511e785ed49) is the analogous exact conservation restriction on ordered-cover collisions. Here conservation gives an actual directed-cycle threshold. No general reconstruction from unmarked angle histograms nor proof of Chan–Pak follows.
