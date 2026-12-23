# Exact dormant-guard cap and first prime-completion surcharge

Follow-on to [Opus S71](https://github.com/eliottcassidy2000/each-problem/commit/1b046c4bc561ede30ff01bd9e9c720fc658944d3), integrated during S123 with [capacitated star ownership](https://github.com/eliottcassidy2000/each-problem/commit/4642ab8c803c20da5fc0449d36032d77a093e243). Classical orientation result credited to [Hakimi, On the degrees of the vertices of a directed graph (1965)](https://doi.org/10.1016/0016-0032(65)90340-6); self-contained Hall proof follows. Scope fixed flag set, free directions of missing pairs, guard-only extra conditions. Original guard-free dynamics are unchanged.

Let M be the undirected graph of missing pairs of a partially oriented tournament. The minimum maximal exponent of one shared guard prime among ALL completions is

    D = max_(nonempty S⊆V) ceil(|E(M[S])|/|S|).

Every omitted pair needs one tail owner; any induced S demands at least its internal edges. Conversely put D slots at every vertex, one node per missing edge, link to its two endpoint slot banks. For any edge family F with endpoint union S, |F|≤|E(M[S])|≤D|S|, so Hall matches all edges. Orient from the matched endpoint. Give each source its missing outgoing edges distinct guard exponents 1..outdeg_M(v), descending in priority. The witness q_v*g^j selects guarded edge j exactly. This attains D. The same proof gives heterogeneous capacity criterion |E(M[S])|≤sum_(v∈S) D_v.

With r fresh guard primes g_i and independent exponent caps b_i, each source can hold exactly product(b_i+1)−1 distinct nonzero monomial guards. Sort in decreasing total degree. The exact guard vector is a witness: no distinct greater/equal-degree vector divides it; rule denominators with other source flags are unavailable. Duplicate guard vectors cannot both be selected at one source. Thus precisely

    product_i(b_i+1)−1 ≥ D

is the free-completion cap condition, and total-degree cap B has analogous binom(B+r,r)−1≥D. This does not assert a lower bound for encodings that change data counters or add further flags. For pure guards these are exact arithmetic versions of capacitated edge ownership. A single prime with exponent D costs D digits in a squarefree base (S70 stencil law); a larger bank can exchange primes for depth.

## Prime surcharge is genuinely nonzero even at order 5

Let missing pairs be 01,02,03,04,12; forced arcs be 3→1,4→1,3→2,4→2,4→3.

The missing graph is a triangle with two pendant edges; each induced density is ≤1 and its total equals one, so D=1. Any cap-one orientation forces every vertex to have one missing outgoing edge. The triangle must be cyclic (its three edges use all three slots), and 3→0,4→0. Then {0,1,2} is a module, so no cap-one completion is prime.

With cap two, for example choose missing arcs 1→0,0→2,3→0,0→4,2→1. The missing outdegree vector is (2,1,1,1,0). In conjunction with forced arcs, this is a prime tournament: checking each pair closure by repeatedly adding exterior distinguishers gives all five vertices. The converse cyclic triangle choice is the only other prime completion and has the same outdegree vector. Thus the optimum is exactly 1 unrestricted versus 2 prime. The example is an arbitrary partial tournament, not a claim about every three-phase counter-machine core.

Complete enumerations at n=3,4,5: all 3^(n choose2) partial orientations, by iterating every complete tournament and every missing mask, keeping its actual filler outdegree maximum. Test primeness by pair closure (equivalently no proper module of size≥2).

| n | partial orientations | prime completion possible | strict prime surcharge | largest surcharge |
|---:|---:|---:|---:|---:|
|3|27|15|0|0|
|4|729|0|0|—|
|5|59049|47079|8740|1|

At n=5 exact (free,prime) budget frequencies: (0,0)264, (1,1)32724, (1,2)8740, (2,2)5351. All 1,048,576 completion/missing-mask combinations at n5 were checked. For n3 and n4 the strict surcharge cannot occur on a feasible prime completion, so n5 is the first order.

Replay: for each complete orientation bitword T determine prime by all pair closures; for each missing mask M compute outdegrees on M only; key by (M,T&~M); minimize maximum outdegree in unrestricted and prime tables separately. This counts named orientations, not isomorphism classes.

No equivalence with ordinary finite automorphism towers. Remaining problem: surcharge under the much more special cyclic counter-machine lift, with host padding allowed.
