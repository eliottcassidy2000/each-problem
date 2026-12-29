# The six complementary differences yield a joint prime tariff

Assume the mod-13 permutation and good-prime normalization from the [strict-pencil transfer](https://github.com/eliottcassidy2000/each-problem/commit/42a8c3ecbde4940747c5d2a71d63782fbc04520d), with its stated external gate hypotheses. Take primes p in its good bank (not dividing the speed product), and let P_good be their product. Pair the actual positive speeds by opposite mod-13 residues. Orient the six pairs by the residues j_h=2^h mod 13 (h=0,…,5), and write D_h=v_{j_h}−v_{−j_h}, S_h=v_{j_h}+v_{−j_h}, T=Σ_h S_h.

For each good p there is a unit b mod p and a unit c mod 13 so that each normalized signed speed with index i (1,…,12) is b i mod p and c i mod 13. As in the strict-pencil transfer, the two signs used on each opposite pair must agree. Let r_j be the representative in 1,…,12 of c^−1 j mod 13. If the common sign is positive the two indices are r_j,13−r_j; if negative those indices are swapped and both signs reversed. Either way
```
D_j = b(2r_j−13) (mod p).
```
Thus the six independent sign choices on the sums *all cancel* in the difference register. Only the common multiplier c remains.

Use the six-column matrix M_{hk}=2 rep(2^(h+k) mod 13)−13 for h,k=0,…,5. The columns for the other six multipliers are their negatives. The following integer matrix B satisfies BM=−26I, by literal multiplication:
```
 1  0  1 -1  1  0
 0  1 -1  1  0 -1
 1 -1  1  0 -1  0
-1  1  0 -1  0 -1
 1  0 -1  0 -1  1
 0 -1  0 -1  1 -1
```
Since D≡M e₀ mod 13, Y=BD/13 is integral. At every good p the vector Y is a nonzero unit times one coordinate vector. In particular for k≥2 nonzero integer coordinates of Y,
```
P_good^(k−1) divides ∏_(Y_i≠0) Y_i,
P_good ≤ min(T/13, 4T/(13k))^(k/(k−1)).
```
Indeed at least k−1 of the k coordinates vanish mod each good prime, and every row has coefficient magnitude ≤1 while every column has four nonzero entries. Therefore |Y_i|≤T/13 and Σ|Y_i|≤4T/13, giving the bound by AM–GM. This is a joint tariff with exponent as low as 6/5, not just the exponent 2 from any single squared difference. It still applies when all six S_h tie. As a simple additional invariant, P_good divides 39Σ v_i²−25Σ S_h²: Σ D_h²≡286b² and Σ S_h²≡1014b² yield this via 2Σv_i²=Σ(S_h²+D_h²).

If P_good is too large for k≥2, Y has exactly one nonzero coordinate and D lies on one literal rational ray of M; it cannot vanish because the native labeled differences are nonzero mod 13. If in addition the sums are literally equal, the twelve speeds form an arithmetic progression, since the column's absolute values are exactly 1,3,5,7,9,11. This does not prove either hypothesis from the currently available tight-tuple bound; it also does not assert that every translated or dilated AP is a tight primitive tuple.

Replay: verified BM=−26I exactly and the one-coordinate property and quadratic congruence on all 3,072 synthetic CRT lifts sweeping four gate primes, twelve multipliers c and all 64 sign banks. The CRT lifts test the algebra, not tight-runner classification.
