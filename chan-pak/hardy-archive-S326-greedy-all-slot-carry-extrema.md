# S326: two greedies simultaneously extremize every higher slot

Archive index 5384. Source: [base-four slot carry inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md). It gives a complete nonnegative polynomial relaxation at fixed order n, H and Q(2), with slack t=(S-G)/3. The first-slack theorem proves total order at t=1. The following solves the extremal problem at ALL slacks, not the physical realizability problem.

## Every monotone level cost is simultaneously optimized

Represent W by bounded greedy digits a_j at levels 0..r. Every permissible response is obtained by t splits (one coin at level j becomes four at j-1). Let u_j count splits at level j. Run two deterministic algorithms:
* LOW: repeatedly split an available coin at the least positive level.
* HIGH: repeatedly split an available coin at the greatest positive level.

For every permitted vector u and every j>=1,

sum_(i>=j) LOW_i <= sum_(i>=j) u_i <= sum_(i>=j) HIGH_i.

This stronger-than-convexity statement holds for the entire split-tree ideal. To prove it, make a rooted forest by expanding each initial coin into the four children of the next lower denomination, stopping at units. Split schedules correspond exactly to ancestor-closed sets of t nonleaf nodes. At any stage, fix an available lowest-level node x of level l. If a feasible completion doesn't include x, but includes a node y of level l, replace the chosen subtree rooted at y by its identical copy rooted at x. The two subtrees are disjoint, and ancestor closure is retained because x is available. Level counts are identical. If no chosen node has level l, none can have level below l: such a node must descend from an available root of level >=l through level l. Replace a maximal chosen node (a leaf of the chosen ideal) by x, weakly decreasing every upper-tail count. Continue by induction with x fixed. This converts any completion to LOW without increasing any upper tail. For HIGH use the same replacement of a maximal chosen node by a highest currently available node, which is at least as high as every chosen node in the remaining forest. This converts any completion to HIGH without decreasing any upper tail. The proof works for repeated equal levels, with no assumptions on the numerical digits except nonnegativity.

Thus LOW minimizes and HIGH maximizes every weighted sum sum_j u_j f(j) with f nondecreasing. This is also an exact algorithm for all real z>2 simultaneously, since

Q_u(z)=Q_g(z)-2 z^delta (z²-4) sum_j u_j z^(2j-2).

LOW maximizes Q(z), HIGH minimizes it. For 1<z<2 the order reverses, and at z=1,2 all responses agree as required.

## Stronger: the full nonempty-cover response is sandwiched

Let u,v have equal total t and upper tails of u no larger than those of v. Put D_j=sum_(i>=j)(v_i-u_i)>=0. Summation by parts yields

Q_u(z)-Q_v(z)=2 z^delta(z²-4)(z²-1) sum_(j>=2) D_j z^(2j-4).

As in the source's first-slack argument this is z(z−1)(z−2) times a polynomial with nonnegative coefficients when written in z−2. The identity is direct by factoring z²−4=(z−2)(z+2), z²−1=(z−1)(z+1) and z^delta=z*z^(delta−1). Consequently the ordered nonempty-cover counts F_m of u dominate those of v for EVERY m>=3, by finite differencing; F1,F2 agree. Therefore LOW and HIGH are simultaneously greatest and least elements of the *whole relaxed nonempty-cover profile* partial order, not just Q3 extremes.

This does not say all intermediate profiles are ordered. Example n=9, delta=1,r=3, bounded greedy digits (a0,a1,a2,a3)=(0,2,1,7), W=472, t=16 => S=58,H=117,Q2=2400. Two admissible split triples in levels 1,2,3 are (10,2,4) and (0,13,3). Their final coefficient vectors are (40,0,15,3) and (0,54,0,4), so both even satisfy the source's elementary triangle lower bound c_r>=3. Their first minus second Q3 difference is +240 and Q4 difference −8640. Thus F3 difference +240 and F4 difference −9600, an exact sign crossing. These are relaxed polynomials only, NOT a claim either occurs for a physical tournament. Both are separated by the global greedy envelope.

## Verification

21108 feasible carry vectors: r=1..4, W=0..150, t=0..min(12,(W-G)/3). Enumerate every vector by descending levels, choosing u_j from 0 through min(remaining,a_j+4u_(j+1)); check every upper tail against both greedy schedules. In the crossing example independently evaluate sum u_j*9^(j-1)=352 vs360 and sum u_j*16^(j-1)=1066 vs976. These checks are finite controls, while the forest exchange proves the all-slack statement.

Three source roots:
* [Arbitrary-Q inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/ARBITRARY_Q_INVERSE.md): literal one-apex cuts need additional feasibility.
* [Next-slot collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/NEXT_SLOT_COLLISION.md): actual same-(H,Q2) boards already separate at Q3.
* [Source gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SOURCE_GATES.md): selecting a least scalar cost without the full profile can fail.

The [typed banana cluster weights](https://github.com/eliottcassidy2000/each-problem/commit/13dd7dd78cad5e3781d2fb6f3fce9b62f0ccb361) similarly keep a named physical tree before compressing. Here ancestor closure is what makes each level-cost extremizer uniform. General tournament physical entry and Chan–Pak remain open.
