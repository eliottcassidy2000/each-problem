# Exact census20 good-time measure, distinct from witness existence
Source https://github.com/eliottcassidy2000/math/commit/ff518c4991277244c6ed9a45da632049238aad44 (Klein S109) explicitly distinguishes census20's G2 measure floor from per-row loneliness. For threshold h=1/14 and any integer speed set S⊆[1,20], define G(S)=meas{t∈[0,1]:∀v∈S ||vt||≥h}. Compute exactly on half period using denominator D=14 lcm(1,...,20)=3259095840, 203 open cells. Endpoints are (14k+1)/(14v),(14k+13)/(14v), plus 0,1/2. In each cell mark the good speeds at the rational midpoint. Accumulate twice cell length in D-units at its exact mask, then compute superset zeta transform f(S)=Σ_{M⊇S} f_exact(M), using f(mask)+=f(mask∪{i}) for absent bit i. This proves the measure identity, and computes all subsets simultaneously. All arithmetic integers ≤D; the midpoint predicate is exact modular arithmetic.

For thirteen distinct speeds, minimum positive measure by maximum:
13: AP13 has zero good mass (but a lonely witness).
14: 7/858 attained on 1,2,3,4,5,7,8,9,10,11,12,13,14
15: 7/858 attained on 1,2,3,4,5,7,8,9,10,11,12,13,15
16: 7/858 attained on 1,2,3,4,5,7,8,9,10,11,12,13,16
17: 1/364 attained on 1,2,3,4,5,7,8,9,10,11,12,13,17
18: 7/858 attained on 1,2,3,4,5,7,8,9,10,11,12,13,18
19: 37/9044 attained on 1,2,3,5,7,8,9,10,11,12,13,17,19
20: 1/980 attained on 1,2,3,4,5,6,7,8,9,11,12,13,20
The smallest positive floor over [1,20] is 1/980 at {1,2,3,4,5,6,7,8,9,11,12,13,20}. AP13 has zero measure, so no uniform positive floor over ALL rows follows from loneliness. This fills a literal finite G2 register, but the archived witnessMP inequality depends on its exact shape and the far peel remains separate.