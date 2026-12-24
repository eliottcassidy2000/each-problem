# Dated Erdős 23 synthesis extension: quantitative stability for edgewise 4/5 cut codes

Source [Nov30 Erdős23 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/PACKING.md) proves the conjecture in the edgewise 4/5 crossing-probability class and classifies equality as the balanced pentagon blow-up. This note gives a quantitative stability statement for that entire class, not for every triangle-free graph.

**Theorem.** Suppose G is triangle-free on N=5n vertices and admits a distribution of binary cuts with every edge crossing with probability at least 4/5. Let β(G) be its minimum monochromatic edge count. If β(G)≥(1/25−ε)N² with 0<ε≤10^−6, then G differs from some balanced complete C5 blow-up by at most 2500√ε·N² edge additions/deletions. The constants are deliberately generous. More structurally, it has an induced pentagon of vertices with degrees within (20√ε+10ε)N of 2N/5; all but at most 5(20√ε+10ε)N vertices see exactly two of that pentagon's sites and hence have five concrete color-class types. Equality ε=0 is the archived case.

## Proof

Write m=|E|, x=m/N² and dbar=2m/N. By the edgewise cut distribution and the independent-neighborhood random cut, exactly as in the source,
```
β≤m/5,
β≤m−(1/N) Σ_v d_v²
 =N²(x−4x²)−(1/N)Σ_v(d_v−dbar)².
```
It follows x≥1/5−5ε. For x≥1/5, x−4x²≤1/25−(3/5)(x−1/5), giving x≤1/5+5ε/3. Thus |dbar−2N/5|≤10ε N. On the whole allowed x interval, concavity gives x−4x²≤1/25+3ε (evaluate the tangent at 1/5). Therefore
```
(1/N)Σ_v(d_v−dbar)² ≤4ε N².
```
Let δ=20√ε+10ε. Delete the set B of vertices having |d_v−dbar|>20√ε N. Markov on the squared differences gives |B|≤N/100. Every good vertex has original degree within δN of 2N/5. The induced graph G−B is nonbipartite: if it had a proper two-coloring, extend arbitrarily to B, leaving at most |B|N≤N²/100 monochromatic edges, contradicting β≥(.04−ε)N². Hence it contains a shortest odd cycle C of length s≥5.

In any triangle-free graph, a shortest odd cycle has at most two neighbors on it from any other vertex: if three or more, consecutive chosen neighbor sites around an odd cycle produce an odd gap of length≤s−4 (all gaps ≥2), making a shorter odd cycle through the vertex. The cycle itself is induced. Apply within G−B. Each cycle vertex has degree in that graph at least (.4−δ−.01)N, so summing those s degrees gives s(.39−δ)N≤2N. Since δ≤.02001, s≥7 is impossible. Thus C is an induced pentagon in good vertices.

Every vertex of the **full** G has at most two pentagon neighbors (its neighborhood is independent and α(C5)=2). Summing the five pentagon degrees gives ≥(2−5δ)N, hence the exceptional set Z of vertices with fewer than two pentagon neighbors has size z≤5δN. The remaining vertices partition into five classes by their two pentagon neighbors. Index cyclically so a site i has a neighbor in a classified vertex exactly when that vertex belongs to class i−1 or i+1; each pentagon site belongs to its own class. Triangle-freeness forbids every intra-class edge and every edge between classes not consecutive, by their shared pentagon neighbor. Thus G−Z is a subgraph of the corresponding complete pentagon blow-up.

Write class sizes n_i. Each pentagon site has all n_(i−1)+n_(i+1) classified neighbors, plus at most z exceptional neighbors. Its good-degree condition shows
```
|n_(i−1)+n_(i+1)−2N/5|≤δN+z≤6δN.
```
Inverting the five-cycle pair-sum system (alternating sum of five equations divided by two) yields |n_i−N/5|≤15δN. Put e_i=n_i−N/5, so ∑ e_i=−z. The number of possible edges in the complete blow-up on classified vertices is
```
p=Σ_i n_i n_(i+1)
 =N²/5−(2N/5)z+Σ_i e_i e_(i+1)
 ≤N²/5+1125δ²N².
```
G−Z contains at least m−zN≥(1/5−5ε)N²−zN edges. Thus adding every missing allowed edge costs at most (5ε+5δ+1125δ²)N². To make exactly balanced classes, assign exceptional vertices and move at most Σ_i|e_i|+z≤80δN vertices; completing/deleting all incident edges then costs at most 80δN². This last budget can also account for the initially arbitrary edges touching Z, so no separate unpriced step is needed (overcounting is harmless).

Altogether the edit distance is ≤(5ε+85δ+1125δ²)N². For ε≤10^−6, δ≤20.01√ε, this is less than 2500√ε N². This completes the proof. The result is useful for much smaller ε than the displayed cutoff, since the generous bound can exceed N² at its upper end.

## Structural scope

The proof applies to weighted-blow-up situations by using the actual expanded graph and its inherited pointwise cut bank. It does not require any assertion that all triangle-free graphs admit a 4/5 edgewise code; indeed the archived LP gap constructions explain why an unrestricted rounding theorem is not available in that form. It is independent of the reported finite flag-algebra certificate and of the high-density tail theorem. In a proof search, if a nearly extremal graph is covered by a valid pointwise code, its only possible limiting geometry is the balanced C5, with an explicit O(√ε) edit rate.

Three archive roots: S338 interacting interval source grades (a local invariant must be connected to a global cost), S329 weighted color interfaces (actual satisfying assignments, not marginal guesses), S336 rigid intercyclic triangle strip (finite overlap types). The earlier Petersen mixture/stability in the same dated Erdős23 packet gives a different template-specific quadratic deficit; S331 cycle circuit nullity reminds us to separate visible cyclic structures from unobserved shared incidence. This proof broadens stability to every valid edgewise cut code, without claiming to resolve unrestricted Erdős23.
