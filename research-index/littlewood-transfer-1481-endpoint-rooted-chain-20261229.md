# Transfer 1481: the endpoint-rooted vertex-addition chain

Source: [Opus April 4 S7](https://github.com/eliottcassidy2000/math/commit/952b467b6dfb39b6ba2fb0a880938ec2fedd27be), especially metagraph-as-transfer-chain.md; the same commit contains THM-304.

**Theorem.** Uniformly append a vertex w to a tournament whose named Hamilton spine ends at v, forcing v→w and allowing all other n−1 new arcs independently. The process on endpoint-rooted isomorphism types (T,v) is an exact Markov transfer. The unrooted tournament-class process is not lumpable: it first fails at n=4, even for spines whose last vertices have the same score and the same Hamilton endpoint count.

For rooted types X=(T,v) and Y=(D,w), set a_X=|Aut(T,v)|, a_Y=|Aut(D,w)| and
d(X,Y)=#{u∈V(D)−{w}: u→w and (D−w,u)≈X}.
Then the integer extension multiplicity is
E(X,Y)=d(X,Y)a_X/a_Y.
The stochastic transition is E(X,Y)/2^(n−1). Indeed, fix a labeled representative of X with v named last, and name the new vertex w. Each eligible u admits exactly a_X identifications of the previous labeled board with D−w, taking v to u. Each distinct resulting extension is counted a_Y times, since its identifications with Y are an automorphism torsor. This proves the count and its integrality. The outgoing row sum is 2^(n−1).

Write b_X=H(T;v)/a_X, where H(T;v) counts Hamilton paths ending at one fixed representative v. The automorphism action on those paths is free. Thus b_X counts path tilings of type X, and b_Y=Σ_X b_X E(X,Y): delete the last named vertex from the extended path to recover its unique predecessor. Summing b_X over rooted orbits of T gives H(T)/|Aut(T)|. No averaging over unmarked types is necessary. This is a vertex-extension transfer, not the same-order arc-flip metagraph adjacency.

**Minimal obstruction.** Use 0-based vertices and little-endian bits in lexicographic order (01,02,03,12,13,23); bit 1 means the smaller vertex points to the larger. At n=4 masks 41 and 43 both have spine 0→1→2→3. They are isomorphic via i↦i+1 mod4; each has H=5, the endpoint 3 has outdegree 2 and exactly one Hamilton path ends there. Nevertheless, in increasing 3-bit extension order, their eight five-vertex successor classes have sorted canonical masks
- 41: 8,8,9,10,10,12,12,41;
- 43: 8,8,8,9,10,12,40,41.
Canonical means the minimum numeric mask over all relabelings. The corresponding sorted Hamilton counts are
- 41: 5,9,9,9,9,11,11,13;
- 43: 5,9,9,9,9,11,13,15.
Thus even the projected height transition fails. For n≤3 every tournament type has a unique path-spine orbit (the transitive tournament has one path, and the cyclic triple's three paths are conjugate by rotation), so n=4 is the first failure.

A compact independent replay: for each mask, enumerate x=0,...,7, append vertex 4 with arc 3→4 and bits x specifying arcs 0,1,2→4; enumerate all 5! permutations to canonicalize, and count H by subset-endpoint DP F(S,j)=Σ_{i∈S−{j},i→j} F(S−{j},i), F({j},j)=1.

**THM-304 audit.** The OCF truncation itself is exact for n≤8, and in general at floor(n/3). But the archive's claim that positive coefficients make the map (α1,α2)↦H injective is false. At six vertices masks 60 and 81 (same lexicographic convention) have (c3,c5,α2)=(6,5,0) and (5,4,1), respectively, so H=23 in both by OCF; direct Hamilton DP also gives 23. Count disjoint triangle pairs once via the unique side containing vertex0. This is minimal order, since α2=0 at n≤5. The forward determination is valid; its inverse is not. In particular the shape of the cycle pack cannot be recovered from this scalar.

Cross-index: [matching-marked stabilizers](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [named root order](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer [two-defect physical flip trace](https://github.com/eliottcassidy2000/each-problem/commit/572f60d8b5abf6fc858daf39bbda60faf183c9fb) similarly keeps the actual orbit multiplier, but is a same-order process. These are exact finite transfer and obstruction results, not a Chan–Pak proof or a small transfer matrix for arbitrary independent labeled tile biases.
