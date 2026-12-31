# Exact endpoint-order compiler and strict contiguity gap
Gauss transfer 3353/5415, Klein 2026-07-05 S137.
Source: https://github.com/eliottcassidy2000/math/commit/9217d623d1740f190dc8e38594022d7801f46d68 (merge-grid attainment). Here a finite endpoint-order certificate replaces the phase continuum in the mixed-coset sparse schedule from S136/S136b. Relevant: https://github.com/eliottcassidy2000/each-problem/commit/d10379fd4046984da1dcbd0ed9a72707eb54f1b5 and https://github.com/eliottcassidy2000/each-problem/commit/eb54e34790ef6174ffef04906c5f4ac25041e87d.

## Exact all-coset compiler
Fix a label set X and named classes S_i subset X, each with positive available tooth width ell_i. Each spectator may place ONE open interval. In the sparse lift setting this is exactly the offset-robust problem, conditional on the class assignment: for a lift modulus c and g_i=gcd(w_i,c), the width is ell_i=2ch/w_i and the sparse gate is L w_i<=g_i-2ch.
A cover word is a finite sequence C_1,...,C_m of subsets of spectators, every C_j satisfying union_{i in C_j} S_i=X, with each individual spectator's occurrence indices consecutive (possibly empty). Adjacent identical masks can be merged, and m<=2n+1 for n spectators since each interval has two endpoints.

For a fixed word let [a_i,b_i] be the occurrence interval of spectator i in slot indices. Introduce durations z_j>=0 and impose sum_{j=a_i}^{b_i} z_j<=ell_i. The optimum total duration T_word has an exact shortest-path formula:
  vertices 0,...,m;
  edge j -> j-1 with cost 0 for j=1,...,m;
  edge a_i-1 -> b_i with cost ell_i for each present i.
Then T_word is the distance from 0 to m. Indeed prefix time t_j=sum_{k<=j} z_k obeys precisely the difference constraints from those edges; each path bounds t_m. All vertices are reachable since every slot has an active spectator, and the shortest distances themselves satisfy every constraint, including nondecreasing prefix times. Thus the maximum is attained and equals the distance. If widths are integral multiples of u, T_word is also an integral multiple of u. This is a consecutive-ones integrality theorem without needing a generic LP solver.

The sharp full contiguous threshold is max over cover words of T_word. Any actual full closed-window cover produces such a word after sorting endpoints; finite open cover of every lift on the closed interval extends slightly past both endpoints, so L must be STRICTLY below the threshold. If L<T_word, take an optimal duration vector and shrink its total slightly but keep total >L, discarding zero-length slots. Each used interval has slack in its available width. Enlarge the contiguous used intervals slightly to cover all joins and both endpoints; actual tooth width can be made larger still, which never hurts coverage. Arbitrary offsets realize the chosen centers and assigned cosets. This proves the converse under the sparse gate. The bound m<=2n+1 gives a wholly finite algorithm; optimize also over finitely many possible class assignments if they are not frozen. For rational widths the common-denominator lattice is exact.

## Actual three-prime fixed-class gap to the preemptive LP
Unlike axis-only or laminar cosets, a genuine strict LP gap already occurs for the sparse teeth of distinct integer speeds and a fixed assignment of their legitimate cosets. Use c=30 with label coordinates x mod2,y mod3,z mod5. Choose three axis slabs
 A: x=0, B: y=0, C: z=0
 with speeds 30015,30010,30006 respectively (gcd with c is 15,10,6). Color these three spectators by 0,1,2 respectively.
For every cell that lies in only one slab, add one singleton spectator of a different color; for each cell in none add two singleton spectators of different colors. Use speeds 30001+30j for j=0,...,29 in increasing lexicographic cell order, choosing the least available different colors. Their gcd is 1 so the singleton assignment is legitimate. There are exactly 8 cells in no slab, 14 in one, 7 in two, and 1 in three, hence 30 singleton spectators and 33 distinct speeds total.

Every lift label sees at least two colors. Therefore deleting any ONE entire color class leaves a cover. In the preemptive cover LP, use each of these three covers for half the smallest width. Every spectator appears in exactly two covers, hence no capacity is exceeded; the feasible total is at least 3 min ell_i/2.

But no two disjoint covers exist: the labels (0,0,1), (0,1,0), (1,0,0) are covered ONLY by the pairs AB, AC, BC, respectively. If two disjoint covers existed, these pair constraints would force a two-coloring of the triangle on A,B,C, impossible. If a closed interval of length exceeding max ell_i were covered by contiguous teeth, its two endpoint covers would have to be disjoint, since no single interval of that width reaches both endpoints. Contradiction. Thus contiguous duration <=max ell_i.

Take h=1/300, giving ell_i=1/(5w_i). The widths lie in [1/154355,1/150005]. For L=1/120000,
  max ell_i < L < (3/2)min ell_i.
All speeds obey Lw_i<=30871/120000<4/5<=g_i-2ch. Thus this is an actual sparse bank of integer speeds whose fixed-class cover LP says it can cover a duration larger than L, whereas NO contiguous arrangement of those class-marked teeth can cover L. It is not a counterexample to the unrestricted offset problem, where the classes could be reassigned, nor to ordinary LRC.

Replay: enumerate 30 cells and add singleton colors as above. Each of the three color complements covers all 30 cells, and the three named pairs have no singleton additions. Integer comparisons: 120000<150005 and 3*120000>2*154355. This construction uses a literal three-pair incidence cycle rather than a fractional-only abstract set system.

Three archive lenses: [linked alternating path fibers](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Scope: exact mathematical model of sparse shifted teeth, not a new Lean build or a global Lonely Runner theorem.
