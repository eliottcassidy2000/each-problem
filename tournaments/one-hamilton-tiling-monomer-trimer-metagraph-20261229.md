# Single Hamilton tilings have an exact monomer–trimer metagraph

Transfer 1238 revisits [Opus S226](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0). The archival tiling statistic is T(T)=H(T)/|Aut(T)|, the number of orbits of Hamilton paths. The equality is exact because a path is a total list of all vertices and no nonidentity automorphism fixes it. Assigning Aut=1 to all order-eight classes is only an approximation, not an exact census.

## Theorem 1: tiling count one

A tournament has exactly one Hamilton-path orbit if and only if its ordered strong components are each a singleton or a directed triangle.

For an ordered SCC join every Hamilton path concatenates a Hamilton path in each component in their intrinsic topological order; the automorphism group is a direct product because no permutation can change the SCC order. Hence T(T) is the product of the component tiling counts. It remains to classify strong boards.

For a strong tournament, choose a directed Hamilton cycle v0→v1→...→v_(n−1)→v0. If the path orbit is transitive, the n cyclic rotations of this list must all be related by automorphisms. In particular shift by one along this cycle is an automorphism, so the tournament is circulant in these labels. Its order n is odd (every vertex has the same score). Also EVERY Hamilton path would have to close to a directed cycle, since closing is preserved by an automorphism.

This is impossible for n≥5. Put D⊂Z/n for the forward differences, with 1∈D. If 2∈D, the Hamilton path (0,2,3,...,n−1,1) does not close (1→0 fails). If 2∉D, then n−2∈D. Choose j between 3 and n−2 with j∈D and j−1∉D (the first entry after 2 into D). The Hamilton path
(1,2,...,j−1,0,j,j+1,...,n−1)
uses the return j−1→0 because −(j−1)∈D and 0→j because j∈D. It does not close because n−1→1 has difference 2∉D. Contradiction. The directed triangle has three paths and three automorphisms, as required. This supplies an elementary universal obstruction, not an extrapolation of tiling counts.

## Theorem 2: exact induced metagraph

Encode a one-tiling class by a word of tiles 1 and 3 of total length n, with tile 3 representing a C3 strong component. The genuine simple arc-flip edges INSIDE this stratum are precisely the local replacements 111↔3. This is the monomer–trimer reconfiguration graph. Merging converse identifies reversal of the word.

Proof: flipping inside a directed triangle turns it into three singleton components. Flipping an arc between two adjacent singleton components merely exchanges them (same class). All other flips between different components merge the entire interval of those components into one strong component: the return edge connects the last and first components, the unaffected forward arcs and paths inside each component complete strong connectivity. The interval can contain exactly three sites only if all three were singleton components; otherwise its size is at least four and Theorem 1 excludes it. There are no other possible moves in the stratum.

Equivalently, retain the set S of positions of disjoint length-three intervals in the physical length-n line. One move adds or removes a whole interval. Distance between named configurations S,T is exactly |S△T|, since removing S−T and then adding T−S is always legal. After merging, the distance INSIDE this induced graph becomes min(|S△T|,|S△R(T)|), where R reflects positions. This is an exact partial-cube metric in the marked chart; it is not a claim about shortcuts through higher-tiling classes.

Let a_0=a_1=a_2=1 and a_n=a_(n−1)+a_(n−3). The number of unmerged one-tiling classes is a_n. The number fixed by converse is p_n=a_(n/2) for even n; for odd n it is a_((n−1)/2)+a_((n−3)/2) with a_j=0 for negative j. This follows by cutting a palindrome at its middle tile or middle boundary. Hence the merged vertex count is (a_n+p_n)/2.

The unmerged number of edges is e_n=Σ_{i=0}^{n−3}a_i a_(n−3−i), by marking the removed trimer. A reflection-invariant edge must have that trimer at the center (the number of trimers differs at the two ends, so endpoints cannot be exchanged). Its count is a_((n−3)/2) for odd n and zero for even n. There is no additional multiplicity loss on merging: if two different deletions s,t from the same interval set S have reflected outputs, R(S−s)=S−t. Either RS=S and the edges are exchanged by reflection, or RS and S differ in one interval each, so their respective exceptional intervals R(s),t must be reflections of each other, forcing s=t. Thus the merged simple edge count is (e_n+1[n odd]a_((n−3)/2))/2.

The induced merged diameter for n≥3 is exactly 2 floor(n/3)−1 if n≡0,1 mod3, and 2 floor(n/3) if n≡2 mod3. Let m=floor(n/3). The universal upper bound is 2m. If n=3m there is only one full m-trimer tiling, hence the upper bound improves to 2m−1. It is attained by the full tiling with starts 1,4,... and m−1 trimers in the shifted phase. If n=3m+1, every m-trimer tiling has exactly one singleton. Two such tilings can have disjoint interval sets only if the singleton is at opposite ends, in which case they are converse-equivalent. Thus the merged distance again is at most 2m−1; it is attained by placing the singleton at the end and comparing to m−1 trimers starting at positions 3,6,...,3m−3 (disjoint from both reflected full tilings). If n=3m+2 choose full m-trimer tilings starting at 1 and 2 respectively (and then every third site). Reflection of the first starts at 3, so the second is disjoint from both, attaining 2m. This metric does not depend on a Hamilton count comparison.

## Replay
The complete merged graph from [S219](https://github.com/eliottcassidy2000/each-problem/commit/4338193505c1c094fbf545620fbe7971931bec06), with exact automorphism counts by score-block permutations and exact H subset DP, gives the one-tiling vertex/edge/diameter triples:
n=3 (2,1,1), n=4 (2,1,1), n=5 (3,2,2), n=6 (4,3,3), n=7 (6,6,3).
Each agrees with all three formulas. The n=7 cycle means this induced subgraph is no longer a tree, although it is bipartite by parity of the trimer count.
For reference the exact one-tiling masks and H values in the S219 encoding:
```json
{"2":[{"b":0,"H":1}],"3":[{"b":0,"H":1},{"b":2,"H":3}],"4":[{"b":0,"H":1},{"b":2,"H":3}],"5":[{"b":0,"H":1},{"b":2,"H":3},{"b":16,"H":3}],"6":[{"b":0,"H":1},{"b":2,"H":3},{"b":16,"H":3},{"b":8194,"H":9}],"7":[{"b":0,"H":1},{"b":2,"H":3},{"b":16,"H":3},{"b":256,"H":3},{"b":8194,"H":9},{"b":524290,"H":9}]}
```

The classification is an unconditional all-order result for the tiling-one stratum only. Neither Chan–Pak nor the whole metagraph reconstruction follows.
