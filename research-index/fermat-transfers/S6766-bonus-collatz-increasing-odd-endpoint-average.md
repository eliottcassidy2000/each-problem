# Deterministic average coolant charge on increasing odd macro endpoints

Use the exact ledger from [non-descending suffix transfer](https://github.com/eliottcassidy2000/each-problem/commit/bea7dfc002516fcfb85caa0840b5671d146fa8ab). Suppose a physically realized sequence of m strictly contracting macros of the mixed {110,101} rise, {0,10} cooling language has strictly increasing odd endpoints x_0<x_1<...<x_m, with each cooling word at least d≥1 blocks. Let δ_i=x_i−x_(i−1), E_i its actual discounted cooling loss, α_i<1 its total slope, β_i cooling slope, L_i the initial weighted rise loss. The ledger gives 0<δ_i<8, hence δ_i∈{2,4,6}. Set D=(x_m−x_0)/(2m)∈[1,3], z=3/4.

Proposition:
(1/m)sum E_i ≥ 1/2−D/18−(D/9)4^(−(d−1))−1/(2m).
In particular the average remaining macro budget S_i=8−(1−α_i)(x_(i−1)+7)−α_i L_i−8β_i satisfies
mean S_i ≥ 2D+1/2−D/18−(D/9)4^(−(d−1))−1/(2m)
≥ 22/9−(1/9)4^(−(d−1))−1/(2m).

Proof. E_i≥W_d(x_i), where W_d is the minimum greedy reverse cooling loss in [the exact suffix theorem](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1). For v_i=v_3(x_i−1)<d the first v_i reverse A steps are followed by a forced zero that costs z^v_i/2. Otherwise use zero. Since all x_i are distinct and odd, the set v_i≥r is contained in one congruence class mod 2·3^r inside [x_0,x_m]. Its count is ≤Dm/3^r+1. Write the lower loss f_d(v)=z^v/2 for v<d and zero otherwise as
f_d(v)=1/2−(1−z)/2 sum_{r=1}^{d−1} z^(r−1) 1[v≥r]−z^(d−1)/2 1[v≥d].
Insert the literal count bound. The sum of indicator coefficients is 1/2; the geometric price of D is (1/2)[(1−z)/3 sum_{r=0}^{d−2}(z/3)^r+z^(d−1)/3^d]=1/18+(1/9)4^(−(d−1)). Finally S_i=δ_i+E_i exactly. The lower expression is increasing in D≥1.

This is a uniform deterministic obstruction to a LONG strictly increasing concatenation of these contracting mixed macros with average available slack below approximately 22/9. It is not an exclusion of a single macro, is not a sharpness claim for the average, and does not address expanding phases, endpoints ending even, cycles with decreasing macro legs, or arbitrary Collatz trajectories. It needs no equidistribution or independence. The preceding pair loss gate generalizes here by counting nested 3-adic reservoirs across a physical monotone sequence rather than summing overlapping pair tests.