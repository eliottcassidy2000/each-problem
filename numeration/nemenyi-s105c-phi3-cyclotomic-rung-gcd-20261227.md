# S105c — the Phi_3 numbers have a genuine prime-rung structure

Source: [S105c Phi_3 extensions](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b). Put N_k=Phi_3(2^k)=2^(2k)+2^k+1 for k>=1. The initial 7,21,73 are Eisenstein norms; the recurring divisor pattern is a literal cyclotomic consequence, not a universal forbidden Hamilton-value law.

For prime p≠3 dividing N_k, write ord_p(2)=3^a m with (m,3)=1. Necessarily a>=1, and the exact membership rule is v_3(k)=a−1 and m|k. Conversely this rule forces 2^k to be a nontrivial cube root mod p. At p≠3:
 v_p(N_k)=v_p(2^(3^a m)−1)+v_p(3k/(3^a m))
by LTE, since p does not divide 2^k−1. At p=3, v_3(N_k)=1 for even k and 0 for odd k: for even k lift the factor (2^k)^3−1 relative to 2^k−1; for odd k reduce mod3.

Consequently for positive j,k:
- if v_3(j)=v_3(k), gcd(N_j,N_k)=N_gcd(j,k);
- otherwise gcd(N_j,N_k)=3 if both indices even, and 1 otherwise.
Indeed every non-3 prime belongs to exactly one v_3 index stratum, and within a stratum its valuation minimum is the valuation at the gcd index. The possible remaining factor 3 is as stated. Thus there is a *ternary* rung separation for projective plane counts, complementary to the peer dyadic order separation for the Fermat numbers. It is not a primality cutoff at k=2 and does not settle Chan–Pak.

The archive's rapidly converging Phi_3 zeta at s=1 also has an exact Lambert-series form:
 sum_{k>=0} 1/N_k = 1/3 + sum_{j>=0} [1/(2^(3j+2)−1)−1/(2^(3j+3)−1)].
For k>=1 expand 2^(−2k)(1−2^(−k))/(1−2^(−3k)); nonnegative differences or absolute convergence justify swapping sums. There is no established equality to a zeta constant purely from this form.

This replaces the old norm coincidences with explicit prime orders, valuations, and gcds. The k=0 convention N_0=3 is special and the membership theorem excludes it.
