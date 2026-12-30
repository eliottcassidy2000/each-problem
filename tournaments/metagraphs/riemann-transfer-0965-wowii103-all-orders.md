# Transfer 965 (Klein S395): WOWII-103 holds on every tournament metagraph

Source [S395 at 93bdfdc](https://github.com/eliottcassidy2000/math/commit/93bdfdc5c82f50c8b7030d5736f2c6fefbb2e9b7), actual reflection and 154-line metagraph/WOWII script with output. The source considered the (false in general) Written-on-the-Wall II Conjecture 103

    alpha(G) <= floor(b(G) - ln(ecc_avg(G))),

where b is largest induced bipartite order and alpha is independence number. Source confirms n=4,5 for tournament metagraph G_n, skips b at n=6 in the literal code, and suggests the all-order question. Here is a proof for every n>=3, without computing a maximum independent set or a maximum bipartite induced subgraph at large n. This is a restricted positive theorem, not repair of the unrestricted graph conjecture.

## 1. A structural certificate that bypasses the two hard extrema

For any finite connected simple graph with at least two vertices, write V for its order, E for its edge count, Delta for maximum degree. Then

    b-alpha >= ceil(E/Delta^2) >= ceil((V-1)/Delta^2).

Proof: take a maximum independent set A, and C=V(G) minus A. Every edge meets C, so |C| Delta >= E. Since A is maximal, each vertex of C has at least one neighbor in A, hence the induced graph on C has maximum degree <=Delta-1. A greedy coloring or greedy independent-set construction gives an independent B subset C of size >=ceil(|C|/Delta). A union B is an induced bipartite graph, so b>=alpha+|B|. Connectivity gives E>=V-1. This is an actual two-shore independent-set construction; it does not assume that a maximum bipartite subgraph contains an arbitrarily fixed maximum independent set. It shows that some admissible bipartite subgraph does.

In particular WOWII-103 holds whenever ceil(E/Delta^2)>=ln(ecc_avg). The archived 11-vertex triangle with four leaves on each of two vertices has E=11, Delta=6, so the certificate only gives one. Its true b-alpha=1, ecc_avg=30/11, ln>1; as the archive reports, the unrestricted inequality indeed fails. This illustrates that a connected giant bounded-degree graph has a fundamentally different budget from a tiny high-degree core with pendant amplifiers.

## 2. Tournament metagraph: asymptotic argument is elementary and uniform

The vertices of G_n are isomorphism classes of tournaments, with distinct classes adjacent iff some labelled representative differs by one arc reversal. Let M=n(n-1)/2. The labelled tournament space is the M-dimensional binary cube, so its quotient is connected and Delta<=M. Furthermore

    V >= 2^M/n!.

Every tournament isomorphism orbit has at most n! labelled points. The graph metric is the minimum labelled reversal distance over relabellings: any cube path projects to a metagraph walk; conversely representatives may be aligned at each abstract flip and the walk lifted coherently. In particular, fixing T and uniformly relabelling U, each unordered pair is oriented each way with probability 1/2, so the expected number of different orientations is M/2. Some relabelling disagrees in at most floor(M/2) arcs. Thus the diameter, and hence average eccentricity, is <=floor(M/2). No permutation-invariant parity assumption is used.

Now n>=8 gives 2^M/(n! M^2)>=n. At n=8 the exact rational ratio is 2^28/(40320*784)>8. At successive orders the ratio is multiplied by

    2^n/(n+1) * ((n-1)/(n+1))^2 >= 2  (n>=8),

since both factors have the displayed elementary lower bounds; induction proves the claim. Hence from the first lemma

    b(G_n)-alpha(G_n) >= ceil((V-1)/M^2) >= n.

Here V>=n M^2, and subtracting one before ceiling does not reduce below n. And ln(ecc_avg)<=ln M< n for n>=8 (e.g. M<n^2, 2 ln n<n). Thus WOWII-103 holds with an ever-growing structural margin: the actual estimate is >=ceil((2^M/n!-1)/M^2), exponentially stronger than merely n. This uses the floor correctly: since alpha,b are integers, alpha<=floor(b-ln ecc) iff b-alpha>=ln ecc.

This argument proves a whole restricted all-order conjecture, and works on any connected quotient of a cube with analogous cardinality and diameter bounds. It does not assert all WOWII inequalities hold on G_n, nor does it determine alpha(G_n) or b(G_n).

## 3. Exact small-order bridge, including the formerly skipped n=6 and n=7

Independently rebuilt the source graph by stable score-color refinement, full permutations within refinement blocks, BFS of all one-arc neighbors. To certify the reps, independently canonicalized each by ALL n! permutations and summed labelled orbit sizes n!/Aut. The exact orbit sums at n=3,4,5,6,7 are 8,64,1024,32768,2097152, respectively, with distinct canonical minima and 2,4,12,56,456 classes. Thus both no omissions and no duplicate classes are certified for these orders; the maximum canonical code uses fewer than 50 bits.

For every vertex record its distinct neighboring classes (skip self-loops), and compute all eccentricities by BFS. Results:

| n | V | E | Delta | sum eccentricities | ceil(E/Delta^2) |
|---|---:|---:|---:|---:|---:|
|3|2|1|1|2|1|
|4|4|5|3|6|1|
|5|12|30|7|30|1|
|6|56|290|14|200|2|
|7|456|4086|21|2401|10|

These small margins exceed ln(1), ln(3/2), ln(5/2), ln(25/7), ln(2401/456), respectively. They can be compared without floating point: for n=4,5 ecc< e because e>1+1+1/2+1/6=8/3; for n=6,7 ecc<e^2 because e>8/3 and (8/3)^2>2401/456. At n=3 ln1=0. This closes every remaining order without solving the NP-hard extrema. The source's n=6 output explicitly skips b, so its broad wording that the metagraph was verified at all those orders was premature; the new bound now certifies it. For n=1,2 the metagraph has one vertex with average eccentricity zero; the logarithm in the stated conjecture is undefined, so n>=3 is the natural domain.

For reproduction: canonical refinement begins by outdegree, iterates each vertex's old color and multiset of colors of its outneighbors, and keeps a lexicographic canonical word over permutations within final cells. Enumerate from the transitive representative, toggling each unordered pair, adding every new canonical representative and deduplicating unordered edges. Independently take the minimum over all permutations for each representative and calculate stabilizer size by equality to its original adjacency word. This is exactly the quotient tested; no use of a conjectural A000568 formula. Summing degree histograms gives E. The n=7 histogram is 1:1,3:1,4:2,5:6,6:2,7:5,8:4,9:9,10:16,11:12,15:2,16:13,17:33,18:32,19:122,20:131,21:65, which includes the degree-one Paley-type exception. Min degree alone would be an unnecessarily weak observer.

## 4. Connections

Three supporting reads: [gated XOR metagraph and exact transitive distance](https://github.com/eliottcassidy2000/abstract-structures/commit/a6deeabf4451c115c122faa7382cbb511932bd09) distinguishes distances confined to a switching sector from the full quotient (our relabelling average is for the FULL graph); [rooted Burnside defect](https://github.com/eliottcassidy2000/numerology/commit/81f1bdf45957227b1acc6cf9de273558b64db48c) identifies the first nontrivial orbit support, whereas the orbit lower bound needs no asymptotic Burnside correction; [binary carry-cylinder inverse](https://github.com/eliottcassidy2000/translations/commit/da5fa0a90d0d171baba33b4b8355315dc8a949ad) explains why exact finite read constraints can coexist with an exponentially large residual freedom. The peer's [all-order finite Cayley metagraph components](https://github.com/eliottcassidy2000/each-problem/commit/8cf9a169b0608163f30c5bcf6f6e8333d4b89cbf) is a useful contrast: a narrow induced subfamily can be disconnected and has a different degree budget; one must not apply the present full-graph connectedness bound to it as if all physical arcs remained accessible. No fresh Lean compile, no general Chan–Pak or Hamilton-spectrum claim.
