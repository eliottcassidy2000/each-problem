# Twisted paired doubles with factorial cut-response ambiguity

Chronological sweep 14, S124. Builds on the [canonical weighted-cut law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_tournament_cut_response_20261031/README.md) and its exact two-path-cover weights. All statements concern raw Hamiltonian path counts.

## The all-order construction

Let R be any arc-transitive tournament of odd order m≥3. On two marked shores A_i,B_i (i∈V(R)), make A induce R and B induce its converse R^op. Orient A_i→B_i, and B_j→A_i for every j≠i. Call this D^−(R). The positive double instead uses R in both shores.

For a tournament T write F_T(S)=H(T+x_S), where the new vertex points exactly to S. By the source formula

F_T(S)=H(T)+2Σ_{u∈S,v∉S,u→v} b_uv,
b_uv=(W_uv+W_vu)/2.

**Theorem.** The full named cut response F of D^−(R) is invariant under *every* simultaneous permutation of the m matched pairs, though only Aut(R) acts this way by tournament automorphisms. In particular, its labeled response fiber contains at least m!/|Aut(R)| distinct tournaments (within one isomorphism class). This is an actual ambiguity of the entire oracle, not only its first/second moments.

Proof. The diagonal Aut(R) action preserves the tournament, and is transitive on each shore and on each shore's unordered pairs. Thus b is constant on each shore, constant on matched cross pairs, and initially has at most two values on unmatched cross pairs, one for each directed type i→j or j→i in R. Swapping A_i↔B_i simultaneously is an anti-automorphism. Under any anti-automorphism, reversal exchanges the two ordered path-cover terms W_uv,W_vu, so b is invariant. This swap identifies b(A_i,B_j) with b(A_j,B_i); the two cross values coincide. (It also identifies the within-shore constants.) Write the three constants b0,b1,b2 for within-shore, matched and unmatched pairs respectively. Weighted outdegrees are constant on each shore by vertex transitivity; they equal
q_A=((m−1)/2)b0+b1,
q_B=((m−1)/2)b0+(m−1)b2.
The oracle is the quadratic polynomial
F_T(S)=H(T)+2Σ_{u∈S}q_u−2Σ_{unordered {u,v}⊆S}b_uv.
Every simultaneous permutation preserves all its coefficients. Relabeling the underlying graph by such a permutation therefore gives the same named oracle. Ordinary outdegrees are (m+1)/2 on A and (3m−3)/2 on B; these differ for m≥3. Every automorphism preserves the shores, and the unique A→B edge from each A vertex forces the same permutation on the two shores. Such a permutation must preserve R, and conversely each automorphism of R works. Hence exactly m!/|Aut(R)| distinct labeled graphs arise in this orbit. QED.

More generally, for vertex-transitive R the same proof gives every simultaneous permutation preserving Aut(R)'s **unordered-pair orbits** as an oracle symmetry. Arc transitivity is the condition making the entire symmetric group available. No assumption about the unmarked quotient or the automorphism group of the oracle outside this diagonal action is made.

## Concrete instances and hostile control

Exact subset-path DP (start/end counts on all masks, then complementary two-path covers) gives:

| R | double | H | within-shore b | matched b | unmatched b | weighted outdegrees A/B |
|---|---|---:|---:|---:|---|---|
| cyclic3 | twisted |45|9|15|12|24 / 33|
| cyclic3 | positive |45|11|14|10,11|25 / 32|
| Paley7 | twisted |4,753,161|641,505|1,135,413|763,221|3,059,928 / 6,503,841|
| Paley7 | positive |4,730,397|644,533|1,125,621|732,235 and 780,851|3,059,220 / 6,472,857|

Twisting is necessary for this uniform symmetry argument: positive doubles fail the cross-weight test even at m=3. For Paley7, an affine square-multiplier action of order21 is transitive on arcs; Aut has order21 (can also enumerate 7! permutations). Thus the 14-vertex twisted double has at least240 distinct labeled realizations of exactly the same complete response.

## Exact small-order census

Enumerate all 33,866 labeled tournaments of sizes2…6 and compute the signature (H, all symmetric b_uv, all weighted outdegrees q_u). Equality of signatures is equivalent to equality of the full oracle by its degree-two polynomial with unique Boolean coefficients. The fiber histogram (number of signature classes of each cardinality):

| n | count | singleton fibers | double fibers | quadruple fibers |
|---|---:|---:|---:|---:|
|2|2|2|0|0|
|3|8|6|1|0|
|4|64|48|8|0|
|5|1024|840|92|0|
|6|32768|29760|1464|20|

For each fiber through n=6, the following explicit flips generated **exactly** all its members from its smallest bitmask representative; no exceptional fiber remained:
* reverse an induced cyclic triangle which is a module (all outside vertices see its three vertices uniformly);
* reverse a regular 5-vertex module;
* in the marked twisted double of cyclic3, reverse both cyclic shores simultaneously, keeping the matching and every cross arc.

The first two are certified by the census, not asserted as a new general module theorem. The third has the independent all-order proof above. In size6 the first two rules miss exactly120 fibers; all are twisted doubles, with the expected 20 choices of outdegree-2 shore times 6 matchings. One simultaneous transposition of two matched pairs swaps the two orientations, which reverses 6 arcs without an individual module flip. The positive double at the same H=45 is distinguishable by b and supplies the required hostile control.

## Relevance to binary banks and Chan–Pak

For arbitrary tournaments, equality of extension oracles is exactly equality of H, symmetric b, and weighted outdegrees. Among graphs with the same b and H, their changed arcs must form a weight-balanced circulation at every vertex; conversely that condition suffices. Thus an oracle cannot in general determine the actual next state even if *all* its 2^n query responses are retained. The twisted construction supplies a large class of genuine exact fibers instead of only formal weighted orientations. A recursively closed binary-bank compiler needs an additional orientation mark or an equivariance proof that travels through extensions. It neither proves nor refutes the unrestricted Chan–Pak spectrum.

Three S124 archive transfers: the two/three-ear obstructions compare scalar and legal state occupancy; the affine parity interface keeps named leg constraints while the double identifies a twisted diagonal action; the mixed-radix square-sum rays require a prefix-decodable schedule, not an unlabeled cardinality. The common question is precisely which register must be transported through the next gluing rather than discarded after matching a present scalar.
