# Linear native-metagraph distance from sorted score transport

Source: [S51 score-layer separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session51_structural_errors_relational_packets_20261024/score-layer-separation/THEOREM.md).

For a tournament T on n vertices let σ(T) be the sorted score vector and let R(x)_i=n−1−x_(n+1−i) be its sorted converse. Define
d_score(T,U)=min(||σ(T)−σ(U)||_1, ||σ(T)−Rσ(U)||_1)/2.
This is a quotient pseudometric because R is an isometry of the sorted-score space. It is at most the distance in the converse-merged native metagraph.

Proof: for any retained Hamilton path from s to t, all nonpath arcs reverse. The new outdegree at v is n−1−old_degree(v)+1[v=s]−1[v=t]. Before sorting it differs in L1 from the converse score vector by exactly 2. Sorting cannot increase L1: uncrossing two assignments uses |a−c|+|b−d| ≤ |a−d|+|b−c| for a≤b and c≤d. So d_score across an edge is at most one. Triangle inequality along a path proves the claim; it applies regardless of color and even when intermediate boards are not in the two-score family.

In particular the layer a^p,(2p−1−a)^p and the layer a'^p,(2p−1−a')^p each have self-converse score vector. Their score distance is p|a−a'|. The original no-common-neighbor threshold ≥3 is strengthened to a growing lower bound: consecutive distinct layers at order 2p are at distance at least p, and layers separated by j are at distance at least pj. At n=10, layers 3^5,6^5 and 4^5,5^5 require at least five actual native moves, not three.

Equality imposes monotone transport after choosing a coherent converse representative at each step: every step must reduce the score L1 distance by exactly 2. This follows from the triangle inequality with the final representative chosen to have the smaller distance; no cancelled score unit is allowed in a shortest path attaining the bound. It is a necessary condition, not a path-existence or sharpness claim. In particular no unrestricted metagraph connectivity or Hamilton maximizer claim follows. 