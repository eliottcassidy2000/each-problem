# S221 transfer: asymptotic triangle density and degree deficit of the merged metagraph

Source: [Opus S221](https://github.com/eliottcassidy2000/math/commit/f4bca5cea719a67de5abbae5679b4d005c22078d). The archived finite table of merged vertices, edges and triangles is independently reproduced through order seven. Its claim of an all-order Hamilton gradient is not established by the code: it compares arbitrary class IDs, and orientation by strictly increasing H would be acyclic tautologically, not a statement about physical arc reversals. The order-eight diameter code samples 50 origins and supplies only a lower bound. The odd collapsed-edge assertion is already corrected by [the S218 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e699f932e4c8dacf5a68a4e229e1b6011a531ad7).

Let G_n be the simple loop-free quotient of the orientation cube on m=binom(n,2) pairs by vertex permutations and global converse. Let V,E,T denote numbers of vertices, edges, and triangles in this *metagraph*, not directed cycles inside a tournament. As n→∞,

    m−2E/V ~ m 2^(-(n−2)),
    T/V ~ m(n−2) 2^(-(n−2)),
    T/E ~ 2(n−2) 2^(-(n−2)).

In particular maximal degree is m for every sufficiently large n, average degree approaches m with exponentially small absolute loss, and the rare metagraph triangles are generated to first order by actual twin and near-twin pairs. This supplies a new asymptotic for the triangle sequence, rather than merely an extrapolation from S221.

## Local quotient calculation

A closed triangle through the class of a named board X lifts to a three-step walk in the cube from X to gX for some signed vertex permutation g. This follows by choosing a representative edge at each step and transporting it to the current representative. Likewise a loop or collision of neighboring classes requires a nonidentity g with distance d(X,gX)≤2. For a transposition p=(u v) without converse,

    d(X,pX)=1+2K,

where K is the number of other vertices with different contacts to u and v, and K~Bin(n−2,1/2) in the uniform labeled cube. The internal pair e=uv always changes sign. For fixed exterior z, p swaps the coordinate pair uz,vz (using coordinates oriented from u or v toward z).

Suppose the only nonidentity signed permutations moving X by at most three are possibly a single ordinary transposition p. Then:
- If K=0, one physical neighbor X^e is in the original class, all other m−1 neighbors distinct, and there are exactly n−2 metagraph triangles through the class of X. Indeed a returning three-step walk must use e once and some other bit f twice, with e in the middle (otherwise the intermediate class repeats the original class). It yields the pair of neighbors X^f and X^{p(f)}; these are distinct iff f touches exactly one of u,v. There is one unordered pair per exterior z.
- If K=1, all m neighbors are distinct and there are exactly two triangles. A returning three-step walk flips e and the two contact bits f,p(f) of the sole differing exterior vertex. Its first and last neighbors, viewed back in the original chart, are X^a and X^{p(b)}, where a,b are distinct first and last flipped bits. The only distinct pairs are {e,f},{e,p(f)}.
- If no such nonidentity permutation, degree m and no triangles.

The transposition cannot identify two different one-flip neighbors: their mutual cube distance is even, whereas every board is at odd distance from its ordinary transposition. Equivalently parity of d(X,pX) is the parity of p, independent of X. Thus the above counts concern actual simple triangles, not projected repeated walks.

## Negligible competing symmetries

For an ordinary permutation with support k≥3, its permutation of unordered edges moves at least M=k(n−k)+binom(k,2)−k/2≥k(n−k/2−1) coordinates. These coordinates form orbits of length ≥2. On a fixed edge orbit the prescribed sign mismatch pattern determines all orientations from one bit (or is inconsistent), so for uniform X the probability of a specified mismatch pattern is at most 2^(-M/2). There are at most Σ_(j≤3)binom(m,j)=O(n^6) patterns of weight ≤3. This bound also applies to a signed permutation with converse; a converse permutation fixing four or more vertices is impossible at distance ≤3 since already their six internal arcs disagree. The remaining converse permutations have support at least n−3 and are exponentially negligible in n² even after multiplying by n!.

For ordinary k from 3 to n/4, M/2≥(7n/16−1/2)k; summing ≤n^k permutations at each k gives O(2^(-5n/4)) for large n, absorbing the polynomial slack at k=3. For k>n/4, M=Ω(n²), so even n! candidates are negligible. Thus all competing nontransposition signed permutations at radius three occur with probability O(2^(-5n/4)). Two ordinary transpositions with K≤1 are also negligible: on each vertex outside their combined support, the two contact equalities are independent, including when the transpositions share a vertex (two equalities on three independent bits). At most one failure in each equality bank is allowed. The sum over at most n^4 pairs is O(n^6 2^(-2(n−4))). These bounds are uniform and do not assume independent candidate transpositions.

Since triangle incidence at a vertex is at most binom(m,2) and degree deficit at most m, their contributions from the exceptional event are o(m 2^(-(n−2))) even with these polynomial bounds. The probability K=0 is 2^(-(n−2)), K=1 is (n−2)2^(-(n−2)). Summing the local formulas over m transpositions therefore gives the labeled expectations of degree deficit and triangle incidence, respectively

    (1+o(1))m 2^(-(n−2)),
    (1+o(1))3m(n−2) 2^(-(n−2)).

## Passing to uniform merged classes

For signed group S_n×C2, a uniform orbit average weights each labeled board by its stabilizer size and normalizes by its mean stabilizer. No ordinary transposition fixes a board; the sum of probabilities of nonidentity ordinary fixed points and all converse fixed points is O(2^(-5n/4)) by the very same union estimate with distance zero. Hence E(|Stab|−1)=O(2^(-5n/4)). For any observable bounded by O(m²), the difference between its two averages is O(m² 2^(-5n/4)), negligible at the leading scales just computed. Dividing mean degree by two and mean triangle incidence by three proves the claims. It also implies V=(1+O(2^(-5n/4)))2^m/(2 n!) and E=(1+o(1))mV/2; these conclusions concern simple edges, not transition-orbit multiplicities.

## Replays and research connections

Enumerate all labeled orientations, quotient by permutations and converse, and build distinct neighbors for n=3..7. The resulting (V,E,T) are (2,1,0),(3,3,1),(10,21,12),(34,143,139),(272,2123,1159), matching the source. Separately quotient only by the one specified transposition on all orientations n≤6 and every 31st mask n=7. For each board count actual unordered adjacent neighbor pairs by signed coordinate comparison under its two possible representatives. All 101,515 checks match the local formula (4,311 distance-one, 19,176 distance-three, 78,028 farther). This restricted quotient validates the local mechanism, not the asymptotics by extrapolation.

Three archive roots:
- [Near-self-converse automorphism support](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-nearest-self-converse-logarithmic-automorphism-support.md) uses signed orbits, but optimizes over nearest charts; the present small-radius estimate counts literal almost-fixed boards.
- [Order-eight port determination](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_order8_frontier_20261023.md) separates physical neighbors from scalar keys; that distinction is essential in the local triangle quotient.
- [Rooted overlap and four-card repair](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/metagraph_reconstruction_20261023.md) keeps the joint incidence of cycle data inside a tournament. Here instead we count triangles of arc-flip classes; the two triangle notions are not interchangeable.
- Atlas [local edits versus reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) motivates a marked edit budget. The peer's [Fano-point line marking](https://github.com/eliottcassidy2000/each-problem/commit/170bff9b516f530aee2831ffb21897a92b7277c4) similarly requires a real group action rather than a numerical orbit coincidence. This proof uses the physical signed permutation, not mere score coincidence.

Next: can length-four closed walks separate ordinary cube squares from the first nontrivial quotient squares, giving a second-order correction to the degree and triangle asymptotics? No all-order Hamilton or chromatic extremum follows.
