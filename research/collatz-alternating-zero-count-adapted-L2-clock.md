# Alternating-zero count replay: charge the actual hidden depth in L²

This is an independent verification and shorter tail cutoff for [Hadamard's corrected three-lift replay](https://github.com/eliottcassidy2000/each-problem/commit/cd8de1856274a64c6c95ec7da8b4048e4ded258c). Work on X=1+3Z₃; A(z)=z/4, B(z)=1+3z/2, selected with probabilities 3/4, 1/4. Let f_t be the density from Haar after t steps, F_m the stationary depth-m cylinder density and P_m the Haar projection. Write L_m=||F_m||₂², with L_0=1.

For every m and t there is the clock-adapted bound
```
||P_m f_t−F_m||₂ ≤ Σ_{k=0}^{m−1} Pr(Bin(t,1/4)=k) · 3^(k/2) · sqrt(L_(m−k)−1).
```
Indeed a named word with k occurrences of B is a similarity of ratio 3^(-k). Its image is one depth-k cylinder. Below that image, projection to depth m is the scaled pushforward of projection to depth m−k on the input. Thus the Haar/stationary difference conditional on the word has L² norm 3^(k/2)||1−F_(m−k)||₂ when k<m. For k≥m it vanishes. Average this exact conditional norm by the triangle inequality; there is no need to pay sqrt(3^m) for every missed word.

At m=14, use [L_14<1.071931](https://github.com/eliottcassidy2000/each-problem/commit/643a4f02efa08de4a287458028c17a43f51d4ff2). At t=120, Σ_{k<14} Pr(K=k)3^(k/2)<88639/10^6. This is an exact integer comparison substituting 1732051/10^6 for √3 in odd k. Each binomial point mass in this sum decreases thereafter: its consecutive ratio is (3/4)(t+1)/(t+1−k). Therefore for every t≥120,
```
||P_14 f_t||₂ < 1.03535 + .2682·.088639 < 1.06065 < sqrt(9/8).
```
The square comparisons for the decimal upper bounds use only positive rationals. The earlier coarse coupling waited until 200; the bound here leaves only clocks at most 119 for replay.

## Independent integer replay

Let N=3^14, L=N/3, S=2^35 and Q=2^22. Start the integer array at S. At each update define g_j=u_j+u_(j+L)+u_(j+2L), then
```
u'_i = floor((3u_(4i+1 mod N) + 1_(i=2 mod 3) g_(((2i−1)/3) mod L))/4).
```
This retains the literal three hidden lifts. The array is a lower approximation; the mean deficiency is at most t/S because the exact positive transition preserves mean. Thus ||P_14 f_t||₂ ≤ sqrt(U_t/(N·2^26))+sqrt(N)t/S with U_t=Σ_i ceil(u_i/Q)^2. Independent integer-exact binary64 replay through t=134 gives U_1=U_2=361102068154368, max U_t for 3≤t≤134 equal to 355459848339456 at t=4, and U_134=344107011754141. The floor error and upward-square bound for 3≤t≤134 give a norm <1.053. Directly t=1,2 have no floor or square-rounding error (the densities are dyadic with denominator dividing 16) and second moment exactly 9/8. Projection contracts L² at every lower precision. No bound here at unbounded precision or for an individual positive starting root.

Archive parallels: [restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [physical seven-power tail](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), and [fixed-short fiber ledger](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md).
