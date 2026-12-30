# Oracle S14: the Cayley tree count hidden in minimal regular-completion cuts

Historical source [Oracle S14](https://github.com/eliottcassidy2000/math/commit/b5a0e67eb42bed2843d516511c7938a6bd97c7cd) records Paley(3)=C3 (the nonzero square modulo 3 is 1), using an axiomatized existence statement plus proved consequences. This equality is immediate for the actual residue construction, without assuming all PaleyType definitions. We connect the 3→5 tournament theme to a new literal tree count in [the all-cut minimal-completion theorem](https://github.com/eliottcassidy2000/each-problem/commit/05466c9d413d86aaf1b8da981cbe61e94824a8e4).

## Complete degree-majorization test

Let n=a+b be odd, m=(n−1)/2, and prescribe E=ab/2+1 edges across a fixed split A→B, leaving all other edges free. For either shore, write d_1≥...≥d_s for its prescribed undirected degrees in descending order, s its size, and r the number of positive degrees. This partial orientation is minimally noncompletable to regular iff on both shores
`Σ_(i≤k) d_i ≤ k(n−k)/2 + 1_{k≥r}` for every 1≤k≤s.

Ramanujan independently proposed this sorted test in the research discussion; the proof here verifies it and proceeds to the Cayley count.

After removing an edge the cut must be exactly saturated, so every other cross edge is oriented opposite to its original direction. If i is the row of the removed edge, the internal target on A is m−d_v+1_{v=i}; if j is the column, on B it is m−a+d_v−1_{v=j}. By Landau's criterion on A, and its equivalent upper-subset version on B, feasibility is exactly D(X)≤|X|(n−|X|)/2+1_{endpoint∈X}. Each positive-degree endpoint can be selected by removing an incident edge. Taking the minimum over all possible endpoints gives the extra bit one iff X contains every active vertex. For k<r the top k degrees produce the strongest restriction with bit zero. For k≥r their sum is E, and every subset missing an active vertex has sum at most E−1, which the top bound already controls. The full score totals are forced by E−1=ab/2. This establishes necessity and sufficiency without requiring connectedness or ignoring spectators.

## The long-shore enumerator

Fix the smaller shore A of size s≥3, and let b≥max(2s,(s−1)²+1) with s+b odd. Define m=(s+b−1)/2. Then the complete degree test on B is automatic: every column degree ≤s. For a column subset of size k≤b−s, capacity k(n−k)/2≥sk. For b−s<k<b, capacity is at least E, because concavity reduces the check to k=b−s+1,b−1. At the first endpoint the difference after doubling is (s−1)(b−2s+1)−2≥0 since b≥2s and s≥3; at the last it is b−s−3≥0. The full set gets the extra bit and E is exact.

Set e_i=m−d_i on A. These are nonnegative by singleton cuts when all rows active. More directly, any row with d_i>m would be an already forbidden singleton cut, incompatible with minimality at this much larger E. The sum of deficits is T=binom(s,2)−1. Hence all row degrees are positive, since m>T by the stated b bound. The remaining test becomes
`sum e_i = binom(s,2)−1;   sum_(i in X)e_i ≥ binom(|X|,2) for every proper subset X.`
Call the labeled integer solutions D_s. Conversely each such vector gives the row degrees d_i=m−e_i in [1,b], and any independent choice of row subsets of these sizes gives a minimal forbidden face (column test automatic). Thus at fixed named cut the exact count is
`A(s,b)=Σ_(e∈D_s) prod_(i=1)^s binom(b,m−e_i).`

The key identity is
`|D_s|=s^(s−2).`
Consequently A(s,b) ~ s^(s−2) binom(b,floor(b/2))^s at fixed s as b→∞. In particular s=3 gives three core score vectors and A(3,b)=3 binom(b,m)binom(b,m−1)^2 for b≥6 and admissible parity. At s=5 the prefactor is exactly 125, at s=4 it is 16, at s=6 it is 1296; these are Cayley tree counts, not unconstrained numerological matches.

## Proof of the Cayley identity by a generic permutohedron fiber

Let P=Σ_{i<j}[e_i,e_j] in R^s, the graphical zonotope of K_s, here e_i denotes the standard vector. It consists of nonnegative real score vectors with total binom(s,2) and subset lower bounds sum_X≥binom(|X|,2). To see sufficiency, sort any linear functional coefficients increasingly. Summation by parts bounds its value on such a vector by Σ_i (i−1)c_(i), the value attained by assigning each edge to the endpoint with larger coefficient. Thus all such vectors satisfy every supporting inequality of the zonotope.

The map e↦t=e+(1/s)1 puts D_s in the affine lattice coset L'=(Z^s+(1/s)1)∩{sum=binom(s,2)}. For proper nonempty X, sum_X t has fractional part |X|/s, so the subset inequalities on t are exactly the integer inequalities above on e. Hence |D_s|=|P∩L'|.

Choose an integer endpoint p_0 of each segment in the Minkowski sum; then P=p_0+A[0,1]^M with columns ±(e_i−e_j), M=binom(s,2). The column bases of rank s−1 are precisely the spanning trees; they are integral bases of the root lattice Λ={z∈Z^s:Σz=0}, since tree-edge flows generate every integral zero-sum vector. Every lower-rank set of columns forms a disconnected underlying graph, whose span has some proper component-sum zero. Thus L' avoids every integer translate of such a lower-dimensional span (proper component sum has nonzero fractional part).

Choose real costs c_e so that for every basis B and outside column a_j the reduced cost c_j−c_B A_B^(-1)a_j is nonzero, after restricting to the rank s−1 span. Such costs exist by excluding finitely many proper hyperplanes. For any t in P∩L', maximize c·x over the nonempty compact fiber A x=t−p_0, 0≤x≤1, and choose an optimal vertex. Its free variables have independent columns (otherwise move in a kernel direction while remaining feasible, contradicting the vertex property); the coset condition forces exactly s−1 free coordinates, giving a tree basis B. At an optimum, every other x_j is forced to its upper or lower endpoint according to the sign of the corresponding reduced cost: changing it slightly in the improving direction permits compensating changes in the free coordinates. Conversely for any B, set all outside x_j to those endpoints and choose any x_B in the open unit box. The resulting point has that x as its unique fiber optimum, since any movement of the outside coordinates strictly reduces the objective and the basis determines the rest.

Consequently the points of P∩L' break into the interiors of translated tree parallelotopes. Each has exactly one point of L': its tree columns form a unimodular basis for Λ, and no point lies on a boundary by the component-sum argument. Different tree interiors cannot overlap because the fiber optimum is unique. The number of points is therefore exactly the number of labeled spanning trees of K_s, which is s^(s−2) by the Prüfer bijection. This also gives a concrete correspondence between each deficit state and a spanning tree once generic costs are fixed.

## Replay and scope

Enumerating nondecreasing deficit vectors with sum binom(s,2)−1, testing each proper prefix lower bound, then weighting by their multinomial number of labelings gives:

| s | sorted deficit types | labeled count |
|---:|---:|---:|
| 2 | 1 | 1 |
| 3 | 1 | 3 |
| 4 | 2 | 16 |
| 5 | 5 | 125 |
| 6 | 13 | 1296 |
| 7 | 35 | 16807 |
| 8 | 100 | 262144 |
| 9 | 300 | 4782969 |

This is the Cayley tree price for the exact one-unit regular-completion defect, not the number of tournament isomorphism classes or a solution of Chan–Pak. It connects the [two-site tree/forest tariff](https://github.com/eliottcassidy2000/each-problem/commit/05466c9d413d86aaf1b8da981cbe61e94824a8e4), [named GLn forest rank discount](https://github.com/eliottcassidy2000/each-problem/commit/5fc82911963c28f69710263dbd635bf88bfe45c6), and [marked zonotope widths](https://github.com/eliottcassidy2000/each-problem/commit/af008bdd55678ad881c487f8fa266646dc622449). Here the tree is not an analogy: each unit-deficit score vector corresponds to one unimodular tree tile of a literal score zonotope.
