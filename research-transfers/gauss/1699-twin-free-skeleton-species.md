# Transfer 1699 — Twin-free tournament skeleton species and exact all-order inverse

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59899. Extend the 56 perspective comparison, and transfer 1698's rooted clone map, to an all-order structural decomposition.

Call u,v twins when their incidences to all other vertices agree. The graph of twin edges in a tournament is a disjoint union of directed paths (isolated vertices allowed). A vertex has at most one twin out-neighbor: if v,w were two, the pair u,v would force v→w but the pair u,w would force w→v. Similarly at most one incoming twin. A directed path in this graph is transitive: the consecutive twin equalities propagate each earlier vertex's winning arc to all later vertices. A directed cycle is impossible, since its penultimate prefix would force the opposite of its closing arc. Each connected component is therefore a transitive tournament, homogeneous to all outside vertices by the same twin equalities.

Contract each component to a vertex. The quotient is twin-free: if two quotient vertices were twins, the union of the corresponding homogeneous transitive blocks would be a homogeneous transitive block, and the adjacent pair across their seam would be twin in the original tournament, contradicting distinct components. Conversely inflate each vertex of a twin-free tournament by a nonempty transitive chain. Its twin components are exactly those chains, since a cross-block twin edge would imply the corresponding quotient vertices are twins. Thus this construction is uniquely invertible on labeled and unlabeled tournaments.

## Labeled species
Let T(z)=Σ_n 2^(n(n−1)/2) z^n/n! and B(z) the exponential generating function for labeled twin-free tournaments, including the empty board. Each nonempty ordered chain has EGF z/(1−z). Unique decomposition yields T(z)=B(z/(1−z)), so
B(z)=T(z/(1+z)).
For n≥1 its labeled count is
b_n=Σ_{j=1}^n (−1)^(n−j) binom(n−1,j−1)(n!/j!) 2^(j(j−1)/2).
Exact coefficients:
[[1,"1"],[2,"0"],[3,"2"],[4,"16"],[5,"344"],[6,"14528"],[7,"1172816"],[8,"180364032"],[9,"52868715904"],[10,"29760089311232"],[11,"32469878345559808"],[12,"69272615722378774528"]]
In particular b_6=14528, independently matching the sum of 6!/|Aut| over the 26 twin-free classes of transfer 1698.

## Unlabeled species and observer
For a fixed twin-free quotient Q, the block-size vector consists of positive integer weights on its vertices. Two such vectors yield isomorphic tournaments iff related by Aut(Q). Hence the ordinary size generating function for all unlabeled tournaments is
Σ_{Q twin-free up to iso} (1/|Aut Q|) Σ_{g∈Aut Q} ∏_{cycles c of g} z^|c|/(1−z^|c|).
For empty Q use the constant1. This is a literal all-order size recurrence from finite twin-free quotient banks. In the original clone-perspective map, a block of length l supplies l−1 directed twin edges; its order is rigid. Weighted automorphisms of Q preserve the lengths and act on these internal edge positions. Thus the rooted-parent perspective fiber is exactly the number of edge-position orbits under the weighted quotient action, not the number of nontrivial blocks. For example transitive6 has one block of length6 and five inequivalent twin-edge marks.

This is a decomposition by transitive homogeneous *twin* blocks, not a classification of arbitrary modular decompositions or a count of Hamilton paths. It gives one concrete operation quotient underlying the metagraph hierarchy.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184 — mac-mini-2026-06-22-S22: R-tail = 12*zeta(3) rigorous (owner's arXiv:2409.19980); genuine-wide leg C closed (frozen room + R-tail + window); gK8 concentration verified; LRC(14) essentially analytically closed
- https://github.com/eliottcassidy2000/math/commit/ed04adae8ad9cd940547b21314ff1ebc7ae3c18e — codex-2026-06-01-S491: add LRC pressure DAG audit
- https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584 — kind-pasteur-2026-03-14-S101: session close — Golay-Dynkin chain, tripling tower, {2,3,5}=ADE=tournament
The R-tail, pressure DAG and Golay–Dynkin unification are comparisons of differently priced boundaries. The species inverse here works because the literal twin-chain decomposition is unique, rather than because the counts happen to agree.
