# Transfer 1052 — an all-order amplification of the scissors invariant separation
Source: [S92f](https://github.com/eliottcassidy2000/math/commit/4396d5db9e87a05c38a2ea540e50e41390a4443e).
Let P_T(z) count sets of pairwise vertex-disjoint directed odd cycles, with constant coefficient one; H is the Hamilton path count. At order six the following two named boards have H=9 but different full P. Rows are out-neighbor bit masks indexed 0,...,5:
A=[28,9,2,4,14,31], B=[46,8,2,4,15,30].
Exact cycle/path enumeration gives
A: (c3,c5,d2,H)=(3,1,0,9), P_A=1+4z;
B: (c3,c5,d2,H)=(2,0,1,9), P_B=(1+z)^2.
Here d2 counts two disjoint triangles. Replay: iterate all 720 permutations for H; for 3- and 5-subsets count directed cyclic listings with least vertex first; count disjoint triangle pairs. Both row lists satisfy A_ij+A_ji=1 for i≠j.

**Amplification.** For every k≥1 and n≥6k, there are at least 2^k pairwise nonisomorphic n-vertex tournaments with H=9^k, and at least k+1 distinct P and k+1 distinct squared norms |P(ω)|², ω=e^{2πi/3}. Choose any binary word of k boards A/B and form their ordered join (all arcs from earlier block to later), followed by n−6k singleton spectators. Every directed cycle is inside a block, so P multiplies. Every directed Hamilton path must exhaust blocks in increasing order, so H multiplies independently. Each block has a unique SCC size list: A is 1,5 (vertex 5 is the source), B is 3,3 (two directed triples). The SCC decomposition of any tournament is canonically linearly ordered, and concatenations of these two size lists are uniquely parsed by cutting after each total of six vertices. Thus all binary words are nonisomorphic. With j A blocks, P=(1+4z)^j(1+z)^{2(k−j)}; distinct j give distinct zero multiplicities; |1+4ω|²=13 while |(1+ω)^2|²=1. The Eisenstein norm is exactly 13^j, recovering j from this one measurement. Within equal j it forgets the order of the blocks.

This resolves the unboundedness of the archived refinement gap, including a stable integral norm read. It does not assert that P(2)=H in general as a new theorem (only the concrete H=9 witnesses and join multiplicativity are needed), nor that either P or the regulator determines geometric scissors congruence. The construction is not strong.
