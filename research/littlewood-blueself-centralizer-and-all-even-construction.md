# Blueself parity: constructive sufficiency and a centralizer census (Littlewood transfer 325)

Source: [Opus March S3, THM-023](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0). The archived endpoint proof establishes necessity; the text's "if and only if" needs an existence argument. Here is one for every even order, plus an exact faster finite census. Earlier transfer [blue/black extremality audit](https://github.com/eliottcassidy2000/each-problem/commit/d0bd7cc059510ab58eb1677eb1af8af82a473956) already rules out general Hamilton-maximality claims.

## Definitions and necessity
The named Hamilton backbone is 0→1→...→n−1; F reverses all remaining arcs. GS means reflection R(i)=n−1−i is an anti-automorphism (for ordered i<j the bit equals that of the reflected unordered edge). Blueself means GS and T≅F(T).

The internal score multiset is reflection-complement symmetric, hence unchanged by flip. The two endpoint scores before and after are {s,n−1−s} and {n−s,s−1}. Multiset equality requires s=n/2 (the other possible matching requires n−1−s=n−s). Thus odd n is impossible for n≥2.

## All-even constructive theorem
Let p commute with R. Build T by imposing all backbone arcs forward and propagating along ordered edge orbits:
  A[p(i),p(j)] = A[i,j] times (+1 if |p(i)−p(j)|=1, else −1),
where A is skew sign adjacency. This is precisely the isomorphism T→F(T). The remaining constraints are closing each orbit, agreement of multiple backbone seeds, and reflection anti-symmetry.

### n=0 mod 4
Write n=2m, m even. Use the pendulum cycle
  (0,1,3,5,...,n−1,n−2,n−4,...,2).
Then R=p^m. In p-cycle coordinates, each of the directed distances 1,...,n−1 occurs exactly once among the n−1 backbone edges: pos(0)=0, pos(2k+1)=k+1, pos(2k)=n−k for k≥1. Consequently each unoriented distance d<m has two backbone edges, separated by m rotations under p; the antipodal orbit d=m has one.

Any half-turn of a non-antipodal orbit encounters exactly one backbone target, so its propagation sign is (−1)^(m−1)=−1. This is exactly the required anti-reflection relation; in particular the second forward backbone orientation agrees with the first. The full turn has even sign. For d=m, the half-turn swaps endpoints, and the same negative sign is required for skewness. Thus every orbit closes consistently, gives GS, and p is an isomorphism to F(T). Every orbit has a backbone seed, so this T is unique for that p.

### n=2 mod 4
Now m is odd. Use two cyclic phase layers {0,1}×Z_m, p(a,t)=(a,t+1), R(a,t)=(1−a,t). Label the first m path vertices by a Walecki sequence of distinct phases
  t=(0,m−1,1,m−2,2,...).
Its successive ordinary absolute differences are m−1,m−2,...,1. Start in layer 0; toggle layer precisely on steps with absolute ordinary difference >m/2. Label the second half by reflected first-half labels in reverse order. This is a bijection: each phase appears once on each layer, and named reversal coincides with R.

Each nonzero circular distance up to sign occurs twice in the first-half backbone, once as a same-layer step and once as a cross-layer step. Same-layer steps plus their reflections fill exactly one backbone edge per orbit in each layer. Cross-layer steps plus their reflections give the two opposite nonzero offsets, and the central backbone edge gives offset zero. Therefore every unoriented p-edge orbit contains exactly one backbone arc. (There are 2·(m−1)/2+m=n−1 such orbits.) Each orbit has length m and never swaps its own endpoints under p^m, so propagation closes with m−1 even reversals. Reflection maps each seed to its reversed orientation, and commutes with propagation; uniqueness implies A[R(i),R(j)]=−A[i,j]. Hence this is again GS and self-flip.

The trivial order two is covered by m=1. Together these constructions establish the full archived parity theorem, without assuming the score condition sufficient for arbitrary tilings.

## Exact centralizer search
The automorphism group of any tournament has odd order: an involution would swap at least one vertex pair, reversing its arc. When an anti-involution exists, all anti-involutions are conjugate under Aut(T) by Sylow 2 conjugacy in the extended group Aut∪Anti; if the conjugator is anti, compose with the target anti-involution. For a GS T, both T and F(T) have anti-involution R. Thus any isomorphism T→F(T) can be postcomposed with an automorphism of F(T) so it commutes with R. At n=2m its search space is just C₂ wr S_m, 2^m m! permutations.

For each such permutation p, represent each reflection orbit of off-backbone unordered edges by one bit x; the backbone is a common fixed zero bit. For every i<j add the XOR constraint
  x_{sort(p(i),p(j))} XOR x_{ij}
  = [|p(i)−p(j)|>1] XOR [p(i)>p(j)].
A parity union-find or signed graph BFS gives exact consistency and number 2^c of assignments, c = number of connected components not containing the fixed zero variable. Deduplicate masks across p; no general uniqueness of p is claimed. This searches permutations rather than the entire GS cube of size 2^{m(m−1)}.

| n | GS free bits | centralizer size | consistent p | distinct blue masks |
|---|---:|---:|---:|---:|
|4|2|8|2|2|
|6|6|48|4|4|
|8|12|384|8|8|
|10|20|3840|48|48|
|12|30|46080|176|176|
|14|42|645120|576|576|

Every consistent system in this range had zero free components; all masks were distinct. This is a finite observation, not a claimed closed counting formula. The explicit constructions were also directly checked at every even n=4,...,200 (99 cases): every edge assigned, every reflected sign and every flip-isomorphism edge equation checked exactly.

Replay pseudocode: enumerate permutations of the m reflection pairs, then all 2^m choices of swaps within their images. Build orbit-id matrix by scanning i<j: adjacent edges id=0, otherwise assign one shared id to (i,j) and (n−1−j,n−1−i). For each p join the two ids with parity given above; reject inconsistent cycles. If consistent, set id0=0, enumerate free-component bits and record full arbitrary-precision mask, not a 32-bit integer. Count distinct masks and successful permutations separately.

## Bridges and limits
- [Path tiling canonicalization](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917): a marked backbone turns the flip into a fixed affine XOR.
- [Signed paired transpose](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): reflection is an anti-involution, not an ordinary graph symmetry; the wreath centralizer retains the pair labels.
- [Boundary matching](https://github.com/eliottcassidy2000/math/commit/971a0c09b4dab411334bd752e60c7bb2ce425e7e): a literal starter visits each cyclic difference orbit, so parity closure replaces search.
- [Peer orbit path-cover formula](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86): both constructions distinguish phase offsets within equal-length vertex cycles rather than merely their lengths.

Next: classify which permutations in the centralizer can solve the parity equations with unanchored components; count consistent p or classify multiple witnesses. This proves existence, not a Hamilton extremum or complete enumeration at arbitrary n.
