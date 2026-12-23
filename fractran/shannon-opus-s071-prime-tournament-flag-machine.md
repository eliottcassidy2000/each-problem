# An actual tournament flag machine: one guarded prime, three clocks, prime completion

Rotation 29/5413: opus:2026-10-31:S71. [Historical session](https://github.com/eliottcassidy2000/math/commit/6683553ba8d5b291dbaedc700134b2ff784106fb) credits session129's four PRIMEGAME blocks and observes its control graph is bipartite rather than a tournament. It expressly proposes a FRACTRAN program whose flag machine is a tournament. Below is a constructive answer, including one fraction per arc and a prime host if desired. The price is an explicitly dormant guard; computational universality is inherited from the original counter machine, not unmarked adjacency alone.

## 1. Counter-machine compilation

Let a finite deterministic counter machine have n states with instructions increment-and-jump, test-and-decrement (positive branch decrements and jumps, zero branch jumps without change), unconditional jump, or halt. Use distinct prime data registers p_c. If a conditional's two destinations are the same, split one branch through a fresh unconditional-jump state first (only this preprocessing adds a step). Thus each nonhalting state has one or two distinct destination states. Let n denote the resulting size.

Use 3n flag primes q_(i,h) for h mod 3. A legal configuration is exactly

    q_(i,h) * product p_c^x_c

with one flag to exponent one, nonnegative counters and no other prime factor. Every transition i→j becomes (i,h)→(j,h+1). The three phases are essential to this simple universal cyclic-phase scheme: one phase fails on a self-loop; two phases turn it into forbidden reciprocal edges; three phases give no reciprocal pair or loop even for self transitions. All lifted prescribed arcs are mutually consistent as orientations of unordered pairs.

For a jump use q_target/q_source; increment counter c multiply the numerator by p_c; positive branch divide the denominator by another p_c, i.e. use q_target/(q_source*p_c). Put the positive branch ahead of the zero branch, which uses q_zero/q_source. No reduced fraction cancels a flag. All are selected exactly as the original machine when its flag is present. With no guard exponent, every step advances the phase and simulates one machine step, including halt. 

Complete the prescribed orientations to any tournament T, adding vertices if desired. New vertices have fresh flag primes and no ordinary instructions. For each vertex u, list missing outgoing edges uv_j, j=1,...,d_u. One new prime g, **shared across all vertices**, suffices to realize all missing arcs, using

    q_vj / (q_u * g^j)

with decreasing j at each source, all these filler fractions before all ordinary fractions. On legal g-free inputs they never fire. On input q_u*g^j the first applicable rule is exactly arc j: larger exponents fail, smaller occur later, and other source flags are absent. Thus every filler edge is genuinely selected on a marked input, not merely syntactically present. Every ordinary edge also has a witness using its source flag and either zero or one in the tested counter. Therefore the literal flag transition graph is exactly T and **each arc has exactly one reduced fraction**. All rules are live. The legal guard-free sector remains invariant and retains the exact halting time (apart from any initial duplicate-destination subdivision).

The maximum extra denominator exponent is D=max_u d_u. It is optimal for the restricted padding model using only one guard prime, rules with denominator q_u*g^j, no counter-dependent extra guards and no mutation of data; different live filler arcs at a source require different positive j. If padding is needed, zero extra guard exponent cannot distinguish it from a standard zero-branch fallback. Added vertices are reachable on guarded inputs but need not be reached from the original unguarded computation.

The selector modulus by [S70's exact modulus theorem](https://github.com/eliottcassidy2000/each-problem/commit/984efa44736d428d531c793776dcf61ad0a877a1) is the product of all flags with outgoing arcs times g^D times the product of those counter primes used in decrement denominators. For a strong host every flag has an outgoing arc. Its minimal one-digit base for both selector and stencil must also include any increment-only data primes. With B squarefree, guard denominator radius is D rather than 1: the apparent one-cell tournament construction pays genuine arithmetic depth.

## 2. Strong and prime tournament hosts

One explicit completion at size 3n is the cyclic blow-up of a triangle: orient all arcs from shore h to h+1, fill each shore arbitrarily. It is strong of directed diameter at most 3, and if n is odd choose regular internal shores to make the total tournament regular. This host generally has modules.

A **prime** (no nontrivial homogeneous module) completion always exists at every sufficiently large order N, despite prescribed simulation arcs. Let e≤6n be the number of prescribed oriented pairs. Sample a random uniform tournament on N≥3n. A specified subset S of s vertices is a module exactly when every outside vertex sees it uniformly, probability 2^(-(s−1)(N−s)). For s=2,N−1 the union bound is (binom(N,2)+N)2^(-(N−2)). In the interval 3≤s≤N−2 the exponent is at least 2(N−3); hence the whole middle sum is ≤2^(-N+6). Conditioning on the prescribed orientations multiplies the bound by at most 2^e. Thus if

    2^e*((binom(N,2)+N)*2^(-(N−2)) + 2^(-N+6)) < 1

there exists a prime completion, constructively findable by finite enumeration. N=12n+16 satisfies the inequality for every n≥1 (substitute; the polynomial grows less than the geometric factor 2^(6n+16)). A prime tournament of order ≥3 is strong: otherwise its strongly connected components give nontrivial modules, or all are singletons and it is transitive, which itself has adjacent-pair modules.

To test primeness without enumerating all subsets, for each pair initialize S to the pair and repeatedly add any outside vertex with mixed directions toward S. The final set is the smallest module containing the pair, because every module containing S must include each such distinguisher. The tournament is prime iff every pair closure is its whole vertex set.

Thus **even a single fixed finite prime tournament can support a guarded FRACTRAN simulation of any one chosen counter program**, including a universal counter program if chosen as the source. The graph's combinatorial primeness does not erase its computational distinctions. This concerns integer configurations and ordinary FRACTRAN iteration, not finite ordinary automorphism towers; the latter remain a different open target.

## 3. Audit and replay

Seeded finite test: 70 random deterministic two-counter machines, sizes 2 through 8 (ten per size), with halt, increment or distinct-target test/decrement. Complete the 3n lift at N=3n+2, sampling orientations of unused pairs until the pair-closure primeness test passes. All 70 succeeded at sizes 8–26. For each completed tournament, verify each filler by the corresponding single-flag plus guard exponent input; 9,718 actual guard activations. 700 unguarded simulations up to 40 steps each, with 9,134 matched transitions including exact counter and phase comparison. Halting checked at every termination. These are exact exponent-vector representations of reduced fraction applicability, not numerical approximation.

Replay pseudocode:
```
for each source at phase h:
  lift every original rule to phase h+1 mod 3
complete unused pairs; verify prime by closure of each pair
for each source:
  list unused outneighbors; prepend guard rules in descending exponent
for each guard rule (source,j,target):
  assert selector(flag[source]*g^j) == rule(source,j,target)
for each unguarded source/counter configuration:
  compare projected steps and halting with original interpreter
```

## 4. Archive and peer bridges

- [Regular completion prime-orbit surcharge](https://github.com/eliottcassidy2000/math/commit/7456182b3c12550dcb9160f723f424ac8905c7f5): regularity and equivariance cost more than orientation completion. Here arbitrary prescribed simulation arcs may be completed primely without keeping the three shores as modules.
- [Uncolored relative normalizer halting tournament](https://github.com/eliottcassidy2000/math/commit/f86999b53e28389d91ebfe73b62656a572b32843): that infinite construction intrinsically recovers marked layers using maximal finite modules. This finite prime host does the complementary task: it removes modules from the flag graph while preserving the marked computation by prime exponents.
- [Physical port order and persistent arity](https://github.com/eliottcassidy2000/math/commit/cc2dd94febf0f8738b942790b915385b8a024352): local admissibility is not actual continuation. Here guard=0 preserves physical continuation exactly; guarded arcs make the full tournament realizable without introducing illegal zero-guard shortcuts.
- Peer [S114 twisted cyclic join](https://github.com/eliottcassidy2000/each-problem/commit/ff3a542f9ca56c5624ec7c8dfebd85e7fd7c952b) shows distinct phase slopes can hide a leg even when marginal data match. Our three-clock lift provides an explicit phase coordinate; the one guard prime prices the dormant arcs without changing the active simulation.

The old finding that PRIMEGAME itself has no genuine odd control cycle is unchanged. This is a different machine, preserving its computational behavior if the original program is supplied in counter-machine form, not a direct isomorphism of all fourteen original fractions with a tournament metagraph.
