# S178 — Optimal nonnegative observer counters: the SCC seam

Status: proved for all finite directed multigraphs and vertex observations, including disconnected graphs; finite replay below. It is not a universal Collatz convergence proof. Archive S178's exact signed-chain sequence gives |V|−|Y| counters for connected hosts. The positivity of actual traversals buys an exact further reduction.

## Model and theorem

Let G=(V,E) be a finite directed multigraph, with edge identities retained under the surjection π:V→Y. Let Q be the quotient. An observed nonnegative integral circulation is z∈N^E with ∂_Q z=0. Its debt is d=∂_G z. We seek the smallest number of **integral linear counters** of d whose simultaneous zero is equivalent to d=0 on this class. Equivalently the counters may be linear in z: each must vanish on genuine nonnegative circulations; the lower bound below still holds for those more general counters (see last paragraph of proof).

Let P be the physical SCCs of G, k=|P|. Form a bipartite multigraph B with vertex shores P,Y, one edge for every v∈V joining its SCC to its observation. Let c be the number of connected components of B. Call an original edge active when it lies on a directed cycle of Q (including quotient loops). Let ε=1 if some active edge crosses physical SCCs, and 0 otherwise.

**Optimal counter count = |V|−k−|Y|+c+ε.**

No connectivity assumption; isolated sites contribute to B. The first summand is exactly the binary/integral cycle rank of B, not the cycle rank of Q. The final bit is conceptually a directed crossing indicator, but its integer additive implementation requires an unbounded register if arbitrarily many traversals are permitted.

### Proof

Let C={∂_G z: z≥0 real, ∂_Q z=0}, a finitely generated rational polyhedral cone because nonnegative quotient circulations decompose into directed simple cycles. Its lineality L=C∩(−C) is a linear rational subspace. Write E0 for physical SCC-internal edges.

If d∈L, take nonnegative quotient circulations z,w with debts d,−d. The sum z+w has zero physical debt, hence decomposes into physical directed cycles. All its positive edges are in E0; so d comes from a nonnegative circulation supported on E0. Conversely any quotient circulation z≥0 supported on E0 can be dominated by a genuine nonnegative physical circulation u: for each e∈E0 take a physical cycle containing e and sum sufficiently large multiples. Then u−z≥0, is a quotient circulation and has debt −d. The same domination allows all signed quotient circulations on E0 to be represented as nonnegative ones with the same debt.

The debt image of signed chains on E0 is exactly the vertex chains summing to zero on each physical SCC, by signed spanning-tree paths. Thus L is the subspace of chains with zero sums **both** over every SCC and over every observation fibre. Identifying each v with the corresponding edge of B, this is the kernel of the oriented bipartite incidence matrix (negate one shore). Hence dim L=|V|−k−|Y|+c, call it b. Integral L is the circulation lattice of B; it has an integral fundamental-cycle basis.

Choose an integer height h constant on SCCs and strictly increasing along every inter-SCC arc (topological sorting). For any nonnegative observed circulation z, h·∂z=Σ z_e(h(target)−h(source))≥0, and it vanishes exactly when z uses only E0. Consequently C=L iff ε=0. If ε=1, a directed quotient cycle containing an active inter-SCC edge has positive height debt. The height counter plus b coordinate counters injective on L suffices; if ε=0 omit the height. Choose the b coordinates on non-tree edges of a spanning forest of B. Their restriction is even an integral isomorphism L∩Z^V→Z^b.

For optimality, rational d∈C has a rational nonnegative edge witness (rational linear constraints), whose denominator can be cleared. Any detector with fewer than b linear counters has a rational kernel element in L, giving a nonzero integral feasible undetected debt. If ε=1 and there are exactly b counters, injectivity on L forces its rational image to be all Q^b. Take a rational d∈C\L and pick l∈L with the same image. Then d−l∈C is a nonzero rational kernel point, again scalable to an integral witness. Therefore b+1 is necessary.

If counters are linear in z rather than d, first restrict to the quotient circulation space supported on active edges. Any signed physical circulation on this restricted graph is a difference of nonnegative physical circulations on E0 (all actual positive edges lie in E0; signed circulations involving inter-SCC edges may exist). On the E0 subgraph the counters factor through d, giving the b lower bound. With b counters and ε=1, take an active quotient cycle crossing SCCs: its counter value can be canceled by adding a nonnegative quotient circulation on E0 with suitable rational debt in L (since the b counters on L surject onto Q^b). Its height remains positive, contradiction after scaling. Thus the same optimal number holds for general edge-linear counters annihilating true nonnegative physical circulations. □

## Geometry: positive seam versus bidirectional debt

The B graph is a literal intersection diagram of two partitions, hence the old full signed observer budget is replaced by the cycle space of their incidence graph plus one monotone direction. This connects the previously independent SCC supply budget and the observed fibre lattice. In particular no additional independent counters are needed for multiple acyclic crossing branches: the nonnegativity of their height charges lets one exact additive counter detect them all. Modulo any finite integer this conclusion does not extend to arbitrary repeat multiplicity, because multiplying any nonzero feasible debt by the modulus defeats all modular reads.

For a local nonnegative per-edge height design, one may choose h by longest-path lengths in the DAG of SCCs using just active inter-SCC arcs. Its height range is the longest such directed path, exactly optimal among integer heights increasing by at least one on each of those arcs. This is a sharp spacing rule for the height part of the observer, not a minimum over arbitrary signed counter designs.

## Collatz and tournament examples

* Finite truncation of the Collatz functional graph consisting of any actual acyclic tail/tree edges plus the known 1→4→2→1 cycle, with any observation: b equals length 3 minus the number of distinct observed names on that cycle. Every other physical SCC is a singleton, i.e. its incidence edge is a leaf in B. Under parity b=1. If even one tail edge is active, e.g. 8→4 (quotient even loop), ε=1. Then exactly TWO integer additive counters suffice and are necessary, independent of the size of any such finite tree, whereas the signed-chain theorem can need arbitrarily many counters. A directed potential on these already known finite tails is not a proof that every positive integer reaches the cycle. No classification of other Collatz components is assumed.
* For a transitive tournament, every physical SCC is a singleton, b=0. Any nontrivial fibre identifies two comparable vertices, causing at least one active edge. One counter then detects every positive fake circulation, however many distinct vertices are collapsed. This is the positive counterpart to the transitive total ordering. For any strong tournament, k=c=1, b=|V|−|Y|, ε=0, so positivity does not reduce a single counter from the signed result.
* On the S178 spiral detector, the eight literal arrows form an actual graph whose quotient cycles can be processed without confusing the independent long jumps with actual short arrows. On the honeycomb finite inverse-tree subdivision, branch and wire vertices lie in singleton SCCs; a depth-to-root negative or reversed height is enough to detect all positive fake cycles. Reinterpreting these counters as globally well-founded arithmetic height would require a separate descent theorem.

## Finite audit

For all 4096 loopless directed simple graphs on four labeled sites (opposite arcs allowed) and all 15 partitions, enumerate every simple directed quotient cycle including loops, retaining each original edge identity. For cycles using only E0 form debt vectors and compute their rank; compare to b from the incidence graph. Check ε by enumerating cycles using any inter-SCC edge and compare to active-edge reachability. Exact integer elimination on four coordinates. Results: 61,440 graph/partition pairs, 300,544 quotient cycle witnesses, exact optimal counter histogram 0:5822, 1:31112, 2:21802, 3:2704.

Replay algorithm:
```text
for every subset E of {(i,j): 0≤i≠j<4}:
  S ← SCC labels by transitive closure
  for every restricted-growth partition P of {0,1,2,3}:
    B ← graph with one edge per v, joining S[v] and P[v]
    b ← 4 − #S − #P + #components(B)
    Q ← quotient retaining each edge
    good, bad ← [], false
    recursively enumerate simple cycles from their smallest Q vertex;
      debt D ← sum(e_head−e_tail) over named edges
      if every edge internal to physical SCC: append D to good
      else: bad ← true
    assert integer_rank(good) == b
    assert bad == any(S[u]≠S[v] AND reach_Q(P[v],P[u]) for (u,v)∈E)
    tally[b+bad] += 1
```

## Roots and peer connections

- [S178 observer boundary debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/unification/NOTE.md): exact signed rank becomes a sharp positive-cone theorem.
- [S178 honeycomb wire subdivisions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md): physical wire traversal is positive, not an arbitrary signed chain; path length and counter count are different resources.
- [S178 prime-flow cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/primeflow/PROOF.md): the SCC cut and arithmetic valuation holonomy are different coordinates. Positive monotone debt is detectable via a single height but an arithmetic balance may still hide exterior obligations.
- [Hadamard low-weight Collatz certificates](https://github.com/eliottcassidy2000/each-problem/commit/f2ec8d43d45c2119167262ab3b2120af49e77044): exact finite/algebraic signed address vs actual trajectory is the same needed distinction. His reported bound for weight≤9 supplies a restricted family with genuine first-descent certificates; the counter theorem can compress its observed positive flows without establishing that all other states descend.
- [Euclid's Heawood integral repair](https://github.com/eliottcassidy2000/each-problem/commit/560ba0dd150021bdaba9abb6c17d7ba2ea7db31b): here the bipartite incidence register is saturated and its nonforest reads have unit Smith factors, in contrast with the higher-index restricted Heawood cycle/line bank. This explains exactly when local edge readout is sufficient over every prime; the added height still needs its integer sign.
