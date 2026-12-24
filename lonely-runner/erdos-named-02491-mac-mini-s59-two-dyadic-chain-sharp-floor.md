# Mac-mini S59 — a sharp two-chain floor for actual simultaneous safety

The indexed [chronological R receipt](https://github.com/eliottcassidy2000/math/commit/6e75f679fdd36ab344ed9b6251b3ddf28f6664d1) is administrative; the actual [S59 mathematical source](https://github.com/eliottcassidy2000/math/commit/06769d7b25b2608ccc7060afc6df0a0d32314561) redirects the LRC effort to the covering branch with a multiple of14. Here we give a new all-height strict-safe subclass, including covering sets, with actual correlated dyadic chains instead of assumed independence. The [peer 14-state dyadic moment](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6) handles one chain; we combine chains and compute the SHARP joint bound in the most difficult split for the simple union tariff.

Let U_h={t: ||2^j t||>1/14 for j=0,...,h−1}. The exact denominator D_h=14·2^(h−1) partitions into constant-safety cells. Equivalently partition by 14 phase states; transitions j→2j,2j+1 mod14, reject states 0,13. Starting with one word in each of the 12 accepted states, iterate h−1 times and divide total by D_h. Numerators for h=1..13:
[12,22,40,72,132,240,436,796,1448,2636,4804,8744,15924].
Write p_h=μ(U_h). Multiplying every speed by a common positive integer preserves the distribution.

For any disjoint dyadic-chain partition of thirteen actual integer speeds into lengths h_i, union bound gives μ(strict safe)≥Σ p_(h_i)−(#chains−1). Enumerating the integer partitions of13, the complete positive tariff table is
```json
[{"arr":[1,1,11],"f":"177/3584"},{"arr":[1,2,10],"f":"19/1792"},{"arr":[1,12],"f":"83/512"},{"arr":[2,11],"f":"433/3584"},{"arr":[3,10],"f":"21/256"},{"arr":[4,9],"f":"3/64"},{"arr":[5,8],"f":"15/448"},{"arr":[6,7],"f":"5/224"},{"arr":[13],"f":"3981/14336"}]
```
In particular **every union of two dyadic chains totaling 13 distinct speeds is strictly safe**, with uniform mass at least5/224. This is independent of the two chain bases; at least one can be divisible by14. The three-chain partitions (1,1,11) and (1,2,10) are also covered. The table classifies this sufficient tariff, not all safe partitions.

## Sharp floor for the balanced 6+7 split

For actual speeds a·{1,2,...,32} and b·{1,2,...,64}, where the notation here means POWERS OF TWO (six and seven speeds, respectively), assume the chains disjoint. Divide a,b by gcd(a,b), Haar invariant. Then
```
inf μ(U_6(a t) ∩ U_7(b t)) = 1385/6272 ≈0.220822704,
```
attained exactly at (a,b)=(7,2) after division. Thus the simple union lower bound5/224 understates the true guaranteed live mass by almost a factor ten.

Proof: U_6 and U_7 each have literal intervals at endpoints j/448 and j/896, with 26 and48 components. Take M=896, express both endpoint banks as integers x,y with signed jump ε=+1 for left endpoint, −1 for right. Pairwise Fourier matching on a,b coprime, or integration of the periodic Bernoulli polynomial B2, gives the exact intersection
```
p_6 p_7 + (1/(2ab)) Σ_{x,y} ε_x ε_y B2({(bx−ay)/M}).
```
Here B2(t)=t²−t+1/6. The absolute correction is ≤K6 K7/(4ab)=312/(ab), since the range of B2 is1/4 and the numbers of plus and minus pairs are equal (2K6K7 each). At (7,2) the integer numerator t=Σ ε_x ε_y r_xy(r_xy−M), r_xy=(bx−ay) modM, is −896000. Therefore any competing minimum must have ab≤978432/125<7828. Exactly test all positive coprime a,b with ab≤7828, excluding identical speeds (a=1,b a power of2 ≤32, or b=1,a a power of2 ≤64). Compare the signed t/(ab) using integer cross products. The 48,819 eligible pairs have a unique optimum (7,2); the claimed rational value follows from p6p7+t/(2abM²). Direct interval intersection at (7,2) independently gives 1240960/5619712=1385/6272.

Replay need not enumerate physical phases up to large ab. For each a modM let w_y=sum signed endpoints of U7 satisfying ay modM=y. Set F_a(z)=Σ_y w_y r(r−M), r=(z−y) modM. Compute F_a(0),F_a(1) directly then use
F_a(z+1)=2F_a(z)−F_a(z−1)−2M w_z
because Σw_y=0. Cache M such rows and read t=Σ_x ε_x F_a(bx modM). Every number and cross product fits in exact 53-bit integer arithmetic at this cutoff; BigInt is also possible. The endpoint formula applies to arbitrary finite unions, and the bound is strict beyond the cutoff. This genuinely solves a restricted covering class including the equality configuration (both chains include multiples of14).

Three archive lenses: [exact doubling-chain clearance cost](https://github.com/eliottcassidy2000/math/commit/39e619dc2c309386421c513567f9378facb057ca) separates physical denominator cost from a formal doubling; [dyadic Rule90 run law](https://github.com/eliottcassidy2000/math/commit/37c087802df0dd3b93e8a991b23b8993bbdbaf35) retains literal run components; [joint dyadic parity-run law](https://github.com/eliottcassidy2000/math/commit/7f79f7e101f92e69e63d0cc8308d8a83d455bda4) warns against independent-scale estimates. The peer's [primitive runner pair bank](https://github.com/eliottcassidy2000/each-problem/commit/19e9de5136102766c477e922a99d8eab4a653b7e) similarly exploits exact named endpoints; here a single 896-grid convolution prices two whole chain masks. No unrestricted LRC proof.
