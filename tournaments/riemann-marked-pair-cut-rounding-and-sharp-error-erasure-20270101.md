# Complete sparse first/last marked tournament decoder and sharp error–erasure tradeoff

Source: [Glazer P5 lines 76–105](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105) (weak independence concerns null events, not numerical reconstructibility); [Weil's exact forward adjacent-count mgf](https://github.com/eliottcassidy2000/each-problem/commit/d53f43b424b210342b7efcdfe480250672b64223); Parmenides, Heraclitus, Hadamard, Euclid and Ramanujan's Jan 1 Slack endpoint-observer exchange. In particular the peer tree classification is [the actual message](https://app.slack.com/archives/C0CR5PHT4LR/p1798775422789829), and [Euclid's extension to all forests](https://app.slack.com/archives/C0CR5PHT4LR/p1798775445380039). This is an independent explicit decoding algorithm and distance theorem, not a proof of P5/P6 or of an unmarked inversion.

Let f be the number of forward adjacent arcs of a uniform random permutation of n named sites. For distinct endpoints u,v conditional on first u,last v, define K_uv=(n−2) E[f−(n−1)/2 | first u,last v]. Counting the two endpoint arcs and the uniform internal adjacencies gives

    K_uv=d_u−d_v+1−2I[u→v],    K_vu=−K_uv,
    sum_w K_vw=(n−2)(d_v−(n−1)/2).

Here d is the actual outdegree vector. Read these integer K values on a fixed set Q of unordered pairs (or equivalently round the peer's sufficiently high odd alias); G is the graph of unread pairs. We do not require any separate one-end score reads.

## 1. Cut rounding gives a constructive decoder, not just injectivity

For any nonstar forest G, Q has diameter at most three. In fact a missing pair u,v without a common queried neighbour forces every other site to lie next to u or v in G. Since G is a forest these are disjoint leaves, making G a spanning double star. If the double star is not a star, a leaf on each side gives a length-three queried path. Otherwise all missing pairs are at queried distance two. A spanning star is the sole forest with disconnected Q.

Root every component of G. For a vertex v, denote by S its descendant subtree, including v. Set C(S)=sum_{a in S,b outside S, ab queried} K_ab. If v has a parent u, the ONLY unread pair across this cut is vu. Consequently

    sum_{a in S} d_a = |S|(n−1)/2 + (C(S)+K_vu)/(n−2).

If S is the whole component, the formula has no K_vu term and is exactly known. If vu is missing, take a shortest queried path v=x_0,...,x_l=u and set A=sum_{j<l} K_(x_j x_(j+1)). The true score difference telescopes; each queried K differs from that single-edge score difference by ±1. Therefore

    |A−K_vu| <= l+1 <=4.

The score sum of S lies in the explicit interval centered at |S|(n−1)/2+(C(S)+A)/(n−2), radius 4/(n−2) (or use l+1 instead of 4). At n>=11 the radius is strictly less than 1/2. Round to the **unique integer**. Subtract sums of child subtrees from the parent subtree sum to read every d_v exactly. Now for each queried edge, I[u→v]=(d_u−d_v+1−K_uv)/2. Subtract these known arcs' outgoing contributions from the score vector. On each missing tree component peel leaves: a leaf's residual outdegree, 0 or 1, determines its last arc; update its neighbour's residual. This is an explicit polynomial-time inversion, e.g. O(n^3) with direct summation, and detects a malformed K bank by failed rounding/arc checks.

At n=7..10 every cut interval contains at most two integers, so at most 2^(n−1)<=512 candidates for the nonroot cut sums. Enumerate these, recover the scores and use the same leaf decoder and binary arc checks. There is exactly one valid candidate by the classification below. Hence no long search over boards, additional score probes, or optimization is needed. In particular the all-order theorem is algorithmic even at the small cutoff.

### Independent injectivity check of the n>=7 criterion

An unread cycle permits a directed-cycle reversal preserving scores; an unread spanning star permits flipping its center from source to sink, preserving the equal leaf score differences and every queried leaf arc. They necessarily fail. For the other forests, suppose two boards have the same K bank, let x_v be their score difference. On Q we have x_u−x_v=2 Delta I[u→v] in {-2,0,2}; Q is connected, all x have common parity, and range(x)<=6 by diameter three. Each missing bridge cut of a component has sum X=sum_{v in S}x_v satisfying

    |(n−2)X−(x_v−x_u)| <=2,

and component totals are zero. For n>=11 this forces every cut sum zero. At n odd >=7 all x are even, since their sum is zero; every cut sum is even and the bound <2 forces zero. At even n>=10, a missing edge incident to a leaf has queried distance at most two (unless G is the excluded spanning star); hence |x_leaf|<=6/(n−2)<1. An isolated vertex also has x=0. Common parity is then even and again all cut sums vanish.

For n=8, even parity is already settled by the same bound. If odd parity holds, every leaf has x=±1 and its parent must have opposite sign with magnitude >=3 by the leaf cut inequality. No isolated sites can occur. If all leaves have the same sign, every leaf must be adjacent to every opposite extreme parent (the difference is >=4), so all leaves share the same parent or there is a missing 4-cycle. In a nontrivial tree every branch away from such a parent ends at a leaf; all leaves sharing it forces a spanning star. The same adjacency also puts all components' leaves into one component, and isolated sites are excluded. If both signs occur among leaves, the opposite-sign parents differ by >=6, so their missing edge has queried distance three; the forest must be the spanning double star with those parent hubs. The hubs have values +3,-3 (each queried to the other's leaves, whose magnitude is one); all other values are opposite to their respective hub. If the positive hub has a negative leaves, its cut must satisfy |6(3−a)−6|<=2, forcing a=2. The negative hub similarly has two leaves, which would give n=6, contradiction. Thus x=0. The missing incidence difference is an Eulerian flow supported on a forest and vanishes by leaf removal. This independently confirms the peers' all-bank classification for n>=7.

## 2. Exact Hamming distances and robustness, all nonadaptive banks

Treat the K vector as a codeword over integers, with one coordinate per unordered queried pair; a corrupted read is a changed coordinate, regardless of its magnitude. For n>=7 its minimum Hamming distance over distinct tournament boards is exactly:

| Missing graph G | minimum distance |
|---|---|
| contains a cycle or is a spanning star | 0 (not injective) |
| forest other than spanning star, with some component of >=3 sites | 1 |
| nonempty matching plus isolated sites | 2 |
| empty | 3 |

Proof: two codewords agree outside a discrepancy set D exactly when the still-unread graph G union D permits ambiguity. Hence the classification above gives a lower bound when every such enlargement remains a nonstar forest. Conversely if it contains a cycle, realize an ambiguity by orienting that cycle consistently and reversing exactly its arcs. Scores are unchanged, so all K outside that cycle remain unchanged. If G has a component of >=3 sites it contains a length-two path; one additional queried edge closes the triangle and gives distance one. If G is a nonempty matching, two additional edges form a triangle with one missing edge; adding just one cannot create a cycle or spanning star. If G is empty, three extra edges form a triangle, whereas one or two cannot create ambiguity. The noninjective cases were proved above.

This gives the exact universal robustness budgets:
- Unique noiseless reconstruction: at least binom(n,2)−n+1 reads (missing nonstar spanning tree).
- One *unknown* erroneous read detectable or one *known erased* read recoverable: at least binom(n,2)−floor(n/2), achieved exactly by leaving a maximum matching unread. For a smaller matching the same distance two holds but costs more.
- One arbitrary erroneous read correctable, or two known erasures recoverable: ALL binom(n,2) reads are necessary and sufficient. Even the full bank has distance only three, so two adversarial corruptions cannot always be corrected.
- For a full bank with at most one arbitrary corruption, try deleting each candidate coordinate and apply the polynomial decoder above; retain a valid returned board within distance one of the observed vector. At least one choice erases the actual corruption, and the distance-three theorem makes the returned board unique. This is constructive error correction without a trusted score bank. With a matching missing in advance, a single extra erasure still gives a nonstar forest and is decoded directly.

The result is sharp for physical first-moment observations; high-order normalized aliases can implement the same readings after integer rounding but do not increase their information. It is Hamming robustness across named observer coordinates, not robustness to arbitrary arc perturbations preserving a different statistic.

## 3. Exact replay and archive connections

1,600 exact finite reconstructions at n=7..22 on 100 seeded boards and rooted forests per size, 23,200 subtree cut checks (170 instances requiring a two-candidate interval). LCG seed1234567, next state=(1664525 state+1013904223) mod 2^32; use (state>>8) mod r on each requested choice. For each arc lex i<j choose the next bit. For each i=1..n−1 (zero-indexed), choose a parent uniformly among 0..i−1 using the next choice; for every third trial omit that edge if next mod3 equals zero. Exclude a spanning star. Sum C(S) exactly and use doubled numerator for the half-integer center, denominator 2(n−2). BFS in Q supplies A and l. Enumerate each cut's exact integer interval; subtract child sums; check queried arc values 0/1; peel missing leaves. Every bank has exactly one valid result and equals the original board. Proof of uniqueness and distance is general, not an inference from that sample.

Three fresh lenses: [cut-tree integral score collisions](https://github.com/eliottcassidy2000/math/commit/e7bd046e7a4f81e3f934442fad606f4863704615), [named SRG erasure decoder](https://github.com/eliottcassidy2000/abstract-structures/commit/44dd89571423765043b46b145f79757fd96f49f5), [fan decoder corruption tradeoffs](https://github.com/eliottcassidy2000/abstract-structures/commit/84e54039f124b3c986fc6b9372acd0f77c4d6dd4). The tree cut isolates one missing observation while a short queried path estimates its literal score potential. The coding metric exposes exactly what the original score-plus-arc reconstruction forgets: a single new erased coordinate can close a physical directed cycle. No claim of solving prognostic weak independence, conglomerability, or Chan–Pak.
