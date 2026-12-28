# The halving graph has a literal Möbius ladder neighborhood

Let M>=3, N=2^M+1 (primality unnecessary), H=<2> in (Z/N)*. Its order is 2M: for 0<i<M, 2^i-1<N; 2^M=-1; for M<i<2M, 2^i=-2^(i-M) is not 1. Thus H={±2^i:0<=i<M}. The undirected Cayley graph G on Z/N has degree 2M.

For u,v in H the adjacency v-u∈H is equivalent to v/u-1∈H. The possible normalized ratios are exactly 2,-1,2^(-1). To see this, represent v/u as ±2^i. For positive 2^i, 2^i-1 is a positive power of 2 only for i=1 and cannot wrap to a negative power (sum <N). For negative -2^i, -2^i-1 is a negative power only for i=0. It wraps to a positive power exactly when 2^i+2^j=2^M, which forces i=j=M-1. These cases give the three ratios stated.

Hence the induced graph on the neighbors of each vertex, in logarithmic order modulo 2M, is the cycle C_(2M) with all antipodal chords, a Möbius ladder. It has 3M edges and is triangle-free for M>=3: cycle edges alone have no triangles, a triangle with one antipodal edge would require distance M=2 along two cycle edges, and two antipodal edges cannot meet. Consequently:
- all edges of G lie in exactly 3 directed-unmarked triangles (ordinary unordered graph triangles);
- the total number of triangles is NM, and the clique number is exactly 3.
- For each divisor s>=2 of M the smaller connection set <2^s> gives a triangle-free graph. Indeed 2 and 2^-1 are not in the subgroup, and the ratio -1 requires difference -2, also outside it. Every coset scaled graph has the same conclusions by multiplication by a unit.

For the Fermat rung F_n, M=2^n. If F_n is prime, the halving subgroup lies at level 2^n-(n+1) in the cyclic unit tower of size 2^(2^n). The exact local degree-three graph therefore works unchanged at all prime or composite Fermat rungs n>=2, not just 257. At n=3, N=257, the local graph is the 16-site Möbius ladder and G has 2056 triangles. At M=2 the neighborhood is K4 and G=K5, the exceptional cutoff.

Inherited source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat257_tower_sigma4_open_questions_20261028.md (finite clique/halving result at 257). The general proof is independent of primality, so cannot distinguish the putative sixth Fermat prime. It does distinguish the physical signed ratio and its additive carry from the mere cyclic quotient.

Replay checked exact neighbor sets for M=3..11 and every proper undirected subgroup <2^s> with s|M, s>=2.
