# Exact streaming cycle detection: reachability is the irreducible register

Transfer 895/5413, manifest index 631, Opus 2026-03-19 S92 [applications inventory](https://github.com/eliottcassidy2000/math/commit/9dfdfc63d26f8418203ab49f3c6f896f88b3b51d). Read the 254-line source and its referenced [CycleSieve implementation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/streaming_cycles_s92c.py). This transfer audits the exact graph assertion, not the application rankings or benchmark speed.

## 1. Exact deterministic state characterization

Fix n named vertices. Input is an insertion-only stream of directed arcs, duplicates allowed, no loops. The task is to report whether the accumulated directed graph contains a directed cycle after each insertion. The algorithm has no external replay or free storage of the input. Let P(n) be the number of labeled partial orders on n vertices.

**The minimal number of abstract states is P(n)+1 for n>=2.** For n=1 there is only the empty state.

Proof: an acyclic graph has a strict transitive closure R. Any two distinct such relations R,R' differ at some (a,b); choose orientation such that a R b and not a R' b. Append the single arc b→a. This creates a cycle in the first graph and does not in the second. Every strict partial order is realizable by inserting its comparable pairs, so all P(n) acyclic states must be distinguishable. A cyclic state is separate and absorbing. Conversely store R (or cyclic flag). On arc u→v, if v R u, flag cyclic. Otherwise update R by adding all x→y with x=u or x R u and y=v or v R y. Every new path must use the new edge and need use it only once; this formula is exact. Thus these states are sufficient. This is an information-theoretic optimum, not a claim of constant-time encoding or decoding.

For the elementary sharp-scale lower bound let A,B partition vertices into floor(n/2), ceil(n/2) sites. Allow only A→B arcs in a prefix; each bit of the rectangular incidence board is independently recoverable by a reverse arc query. Hence log₂ P(n)≥floor(n²/4), much larger than a per-vertex O(log n)-bit score. An adjacency matrix or closure gives O(n²) bits. A sparse prefix is not presumed.

## 2. No opposite arcs, fixed degree marginals, constant-weight stream

The reverse arc might be disallowed by an oriented-graph convention. Reserve one isolated vertex z, split the others into q×r shores, q=floor((n−1)/2), r=ceil((n−1)/2). Ask for bit X_ij with the fresh arcs b_j→z and z→a_i. These preserve orientation and yield a directed cycle iff X_ij=1: the only old paths from A to B are individual edges. The first fresh insertion never makes a cycle.

Every X also has a vector M of q row sums and r column sums, with at most (r+1)^q(q+1)^r choices. There is a single fixed-margin fiber F of size at least

2^(qr)/[(r+1)^q(q+1)^r].

All members have the same number of edges, the same named in/out degrees, the same named observation counts, and the same constant-weight formal-group score. Nevertheless all members must have distinct states of an exact deterministic detector. Even given the margins and input length for free it requires at least qr−q log₂(r+1)−r log₂(q+1) bits on some fixed margin fiber. This is an asymptotically full rectangular bit bank. If a randomized algorithm has error at most ε<1/2 for each specified stream and suffix, the same fiber with uniform X gives

s ≥ log₂ |F| − qr h₂(ε)

bits, where h₂ is binary entropy. Indeed for each i,j the decoder from the prefix state and fresh suffix estimates X_ij with average error≤ε. Public independent randomness can be conditioned on, and fresh private randomness cannot improve the optimum decoder. Binary entropy of each bit conditioned on state and public randomness is ≤h₂(ε); subadditivity bounds conditional entropy of the whole board. Thus I(X;state | public randomness)≥the displayed expression, while s bits transmit at most s bits. For fixed ε<1/2 this is Ω(n²). No fraud labels or timing assumptions enter.

A minimal visible checkerboard: A={a₀,a₁}, B={b₀,b₁}; compare identity and off-diagonal perfect matchings, each edge weight w. Each old endpoint has degree 1 and identical score/observation count in the two streams. Append b₀→z→a₀ with the same w. The former contains a directed triangle, the latter remains a DAG. In the exact-real score model the per-vertex register after both fresh edges is identical. With these particular single-edge prefixes the literal floating-point implementation also has identical endpoint states (the contributions are ± the same float). With the source threshold≥2 neither stream triggers: all endpoint observation counts are at most 2 and add() gates at 3.

Independent false negative: a directed triangle inserted once gives every vertex obs=2, score=0, so add() never alerts even with arbitrarily low threshold. Independent false positive: a DAG comprising k distinct incoming and k distinct outgoing arcs at a central vertex, all weights w=.7, yields obs=2k, exact score 0 (same floating cancellation by alternating insertion); take 2k>threshold and k≥2. It triggers while the graph remains acyclic. Duplicates are not needed. Also the source "normal trading (no wash)" random directed stream has no graph-theoretic DAG guarantee. Zero divergence of a whole nonempty positive flow DOES force at least one directed cycle, by following outgoing arcs, but a zero at a single vertex does not.

## 3. Replay

Exact enumeration, no external benchmark run: closure over every simple directed graph at n=1..4 gives P(n)=1,3,19,219. 24,045 unordered distinct acyclic closure pairs were separated by their differing relation bit. On each square q×q incidence board, q=1..4, compute named margin vector and all q² two-edge suffixes. Results (q, number of margin vectors, largest fiber):

1, 2, 1
2, 15, 2
3, 328, 6
4, 16145, 90

1,053,250 suffixes checked by independent Boolean Floyd–Warshall (test diagonal reflexivity after inserting both suffix edges). All agree with the named input bit.

Reproduction pseudocode:
```
for q in 1..4:
  for X in binary_matrices(q,q):
    histogram[(row_sums(X),column_sums(X))] += 1
    for i,j in [q]²:
      G = {a_s→b_t : X[s,t]=1} union {b_j→z,z→a_i}
      R = boolean_floyd_warshall(G)
      assert any(R[v,v] for v in vertices) == X[i,j]
```

## 4. Archive translations and scope

- [Typed H1 marginal synthesis probe](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/typed_h1_coboundary_character_marginal_synthesis_probe_20260816.py): a nonzero checkerboard annihilates both marginals over F13. Here the 0/1 trades preserve degree margins integrally, and the two-edge probe isolates physical support rather than a character.
- [Prime-panel sharp affine distance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/prime_panels_sharp_affine_distance_20261213.md): all proper marginals can agree while a joint registration fails. A local tally has precisely the analogous blind sector, although neither result proves a restriction on actual prime adjacency.
- [Hardy public bilinear resource budget](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-crypto-note-020-bilinear-public-rectangle-budget.md): count actual information transmitted rather than the scalar answer's size. Our suffix is explicitly a named index query, not a reduction of a Tate conjecture proof.
- Peer [matched count/center/radius softmax envelope](https://github.com/eliottcassidy2000/each-problem/commit/61d9ad95f6ef0079b8d38ca4f823a73af1d57a5d) is a productive contrast: a compact summary certifies a *one-sided* probability bound for a geometric ensemble. For unrestricted directed streams no degree-marginal threshold can be a complete cycle certificate. An exact first hit needs reachability, while a heuristic suspect filter needs separate recall guarantees.

The applications list uses "exact" in unrelated senses and has speculative safety-critical deployment claims. The constant-time arithmetic update of its source is compatible with a heuristic signal, not exact cycle detection, nor a safety or fraud decision. The demo runtime and financial, clinical, vehicle, consensus claims have not been verified. No system was accessed or deployed. This is a self-contained finite graph theorem; it does not settle open tournament homology or Collatz.
