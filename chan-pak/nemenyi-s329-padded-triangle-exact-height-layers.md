# S329: exact padding layers, collisions and distinct-height asymptotics

Root: [S329 two-sided activation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/TWO_SIDED_ACTIVATION.md). Fix two nonempty reservoir tournaments U,W with slots q_i=Q_i(2) and Hamilton counts h_i. Insert a,b transitive singleton SCCs in the reservoirs respectively, retaining the cyclic three-module join with singleton x. Then q multiplies by powers of two and h is unchanged. Archive formula gives

N(a,b)=q_U q_W 2^(a+b)−h_U q_W 2^b−h_W q_U 2^a+3h_U h_W.

We classify ALL collisions in this fixed physical two-reservoir grammar.

Put u=h_U/q_U, v=h_W/q_W, L=a+b, M=q_Uq_W. Both 0<u,v<=1/2 because the ordered two-slot cover includes two one-slot choices. At fixed L, the normalized count is 2^L−u2^(L−a)−v2^a+3uv. The minimum is at an endpoint, by convexity of the subtracted sum; it is 2^L(1−max(u,v))−min(u,v)+3uv. The maximum is at most 2^L−u−v+3uv. Consequently the minimum at L+1 exceeds the maximum at L by at least

2^L(1−2max(u,v))+max(u,v)>0.

This handles even singleton reservoirs. No cross-depth collision can ever occur.

Within layer L, write A=h_Uq_W, B=h_Wq_U. For c>a,
N(a,L−a)−N(c,L−c)=(2^c−2^a)(B−A2^(L−a−c)).
Thus a and c coincide iff B/A=2^(L−a−c). There are no repeats unless B/A is an integral power of two 2^d (d may be negative). In that case all coincidences are reflection a↔L−d−a. No fiber contains more than two addresses. For |d|<=L, the intersection of [0,L] with its reflection has L−|d|+1 elements, among which exactly floor((L−|d|+1)/2) disjoint pairs collide. The exact number of distinct counts in layer L is therefore

L+1−floor((L−|d|+1)/2) when |d|<=L, otherwise L+1.

There is an integral decoder: layer L is unique, then y=2^a solves the quadratic B y²−(M2^L+3h_Uh_W−N)y+A2^L=0. Check positive powers of two in [1,2^L]. In the dyadic-ratio case the two roots are the two explicitly named reflected addresses. The quadratic is a literal count compiler, not merely a real-valued interpolation.

Since N/(M2^L) is bounded above and below by fixed positive constants, complete layers through log2 X+O(1) contribute the following exact leading order for distinct heights <=X:
* generic ratio: (log2 X)^2/2+O(log X);
* dyadic ratio: (log2 X)^2/4+O(log X).

The O(log X) includes the terminal incomplete layer and fixed offsets. This quantifies the loss under a reflected dyadic phase, even though the determinant of the one-pad transfer can be nonzero when d≠0. It does not establish density for variable reservoir cores, nor unrestricted Chan–Pak.

Verification: 145,600 exact pair comparisons across L<=12, h1,h2 in {1,3,5,9,15}, q1/h1 selected from 2,4,12 and 2+2/h1; q2/h2 from 2,4,16 and 2+2/h2. Every predicted equality matched and successive layer ranges were strictly disjoint. Some parameter controls are abstract nonempty-profile inequalities rather than physical realizability; the proof works for all and hence for the physical subset.

Additional archive links: [S328 low-edge gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_LOW_EDGE.md), [S330 norm/cut geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md). The reciprocal quadratic involution here is an exact echo of conjugating one factor of the archived norm identity, not the same norm map.
