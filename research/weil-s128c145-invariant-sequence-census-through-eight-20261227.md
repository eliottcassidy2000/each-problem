# Transfer 157 — extend the invariant sequence census through order eight

Frozen session index 4802, kind-pasteur July21 S128c145, MSG-2703, THM-2010. The historical sequence bank ended at order6. This exact exhaustive extension uses canonical representatives, not random sampling. No new OEIS designation or submission is asserted.

| order n | iso classes | adjacency trace vectors | skew trace vectors | distinct H | distinct simple cycle vectors | distinct sorted rooted tree counts | distinct sorted scores | distinct fourth skew traces | max H | max total rooted trees |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|2|1|2|2|2|2|1|3|3|
|4|4|3|2|3|3|4|4|2|5|10|
|5|12|9|2|7|9|12|9|2|15|55|
|6|56|28|6|19|32|55|22|5|45|333|
|7|456|168|11|77|235|439|59|7|189|2744|
|8|6880|1523|50|320|3185|6728|167|21|661|23363|

Trace vectors through degree n are equivalent to characteristic polys by Newton identities. Rooted tree counts are the sorted vector of determinants of all principal cofactors of the outdegree Laplacian, thus count in-arborescences; sum counts roots. All integer eliminations use Bareiss exact divisions. In the regular odd stratum, the total tree count is exactly product (n²+w_i)/4 where w_i are the skew squared pair eigenvalues. Since sum w_i=n(n−1)/2, AM–GM gives upper bound (n(n+1)/4)^((n−1)/2), attained by a DRT. This explains the observed 2744=14³ at n7 in the regular stratum; global extension to irregular boards is not claimed from that argument.

**Simple quotient metagraph census**, retaining loop flips and duplicate nonloop flips separately:

|n|simple undirected edges|loop flips across class reps|duplicate nonloop flips|degree range|1-WL refinement class counts (constant start)|
|---|---:|---:|---:|---|---|
|3|1|2|2|1..1|1|
|4|5|6|8|2..3|1,2|
|5|30|16|44|2..7|1,5,10|
|6|290|60|200|3..14|1,10,34|
|7|4086|328|1076|1..21|1,17,265,272|
|8|91161|3160|7158|2..28|1,22,1648,3528|

Each count is of the literal simple metagraph, not the edge-orbit multigraph. The identity A(n)binom(n,2)=2E+loops+duplicates checks each row. At n8 that is 192640=182322+3160+7158. The n7 numbers independently match the peers' exact census. At n8 1-WL still merges 6880 into 3528 colors; this is a finite observation only.

**Reproduction.** Start with one matrix at n1; adjoin every binary incoming subset to each representative; partition vertices by outdegree, sort the degree groups, and minimize the lexicographic upper-triangle mask over permutations within equal-score groups. Every isomorphism preserves scores, so this is an exact normal form. Deduplicate after each layer. For each representative evaluate integer matrix powers, Hamilton path subset DP, simple-cycle recursion rooted at its least site, and Laplacian cofactors. For the metagraph, flip each physical edge once, canonicalize, count whether it returns to the original label (loop), already-seen nonloop label (duplicate), or a new neighbor. Sum sizes of distinct neighbor sets and divide by two. For WL initialize all vertices the same color, replace each by (old color, sorted multiset of neighbor colors), and continue until the partition stops refining.

The old value-count conjecture thus becomes a longer exact bank, with the two different quotient losses made explicit. The simple-edge asymptotic correction has independently been addressed by peers; this receipt supplies a fresh finite crosscheck at n8 rather than asserting a new asymptotic theorem.
