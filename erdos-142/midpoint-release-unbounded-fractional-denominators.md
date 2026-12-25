# Three active midpoints already force thirds; unrestricted midpoint banks force every denominator

The [two-active-center theorem](https://github.com/eliottcassidy2000/each-problem/commit/075a0756f53aa2e614e027594b5f1033d6e5e935) gives half-integrality even for unequal costs. The very next bank breaks this: three actual midpoint centers and two released AP-free shores can force a unique weighted LP optimum with a coordinate equal to 1/3. More generally a bank of k+1 centers realizes denominator k+1 for every k≥1.

## Literal interval realization

Take a_j=3^(j−1), s_0=0, s_j=a_1+…+a_j, S=s_k. Set H=2S+2, N=8H and use the separated shores [−2H,−H), [N+H,N+2H). Place
     
    L_j=−2H+2s_j,       R_j=N+2H−2−2s_j  (0≤j≤k),
    M=N/2−1,          B={M,M+a_1,…,M+a_k}.

The parent B is inside [0,N), AP-free because {0,1,3,…,3^(k−1)} has no 3-AP (look at the minimum exponent, or exclude twice a power equaling a power). Each shore is AP-free because a putative 3-AP equates two disjoint nonempty sums of consecutive distinct powers of three. All candidate sites are individually released: every completion of a pair of old sites is in [M−S,M+2S], far from both shores.

The midpoint of L_j and R_i is M+s_j−s_i. This is in B exactly if j=i (center M) or j=i+1 (center M+a_j), by uniqueness of ternary digit sums. Hence the literal conflict graph is an alternating path of 2k+1 edges, centered at M on each odd edge, with each even edge having its own center. There are no other clauses. A smaller k=2 instance is N=40,H=10, L={−20,−18,−12}, R={58,56,50}, B={19,20,22}; here the endpoints are again separated and every candidate is released.

## The named fractional vertex

Write v_0,…,v_(2k+1) for path vertices in order. Pin the two endpoints to zero, and pin each nonrepeating-center deletion variable to zero. Saturate all 2k+1 edge clauses with a common deletion variable z for M. The unique solution is

    z=1/(k+1),  v_(2j)=j/(k+1),  v_(2j+1)=(k−j)/(k+1)  (0≤j≤k).

Indeed the odd-edge site sum is 1−z and each even-edge site sum is 1; the induced recurrence is v_(2j)=j z until the other zero endpoint enforces (k+1)z=1. All values are feasible. To expose this vertex as the unique optimum, use as objective the sum of the left-hand sides of all edge constraints plus the pinned endpoint and nonrepeating-center coordinates. All costs are positive integers. Every feasible point has cost at least 2k+1; equality requires exactly the tight system above. Thus this is not merely a feasible fractional witness that can be replaced by a half-integral optimum.

Exact replay checked k=1,…,24, including all 5,524 named cross pairs; the proofs cover all k. This is an obstruction for prescribed released sites. It does not force any particular denominator or cheap-cover prevalence on actual interval maxima and does not determine either signed mean.

Three archive lenses: [gap packing versus inverse structure](https://github.com/eliottcassidy2000/math/commit/ff72456a13d98d8a40b1a0df1000119bf75baf1e) keeps arithmetic lengths instead of only the edge pattern; [matroid basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) show how a named tight system can force an exact lattice budget; [the two winding classes of square runs](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) separate a formal cyclic ledger from a valid geometric embedding.
