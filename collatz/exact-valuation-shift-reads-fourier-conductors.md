# Exact-valuation shift averages read the backward shadow spectrum

Let f be the indicator of the ternary smaller-ancestor shadow D*. Write P_d=E(f | x mod 3^d), with d=0 meaning the trivial quotient, and E_d=||P_d−P_(d−1)||² for d≥1. This is precisely the Fourier energy of characters of exact conductor 3^d. Write V(t)=||f(·+t)−f||², which for this indicator is the XOR mass. Define U_d and S_d to be the mean of V on the subgroup 3^d Z_3 and on the exact-valuation shell 3^d Z_3^× respectively, with normalized Haar in each set.

Then
```
U_d = 2 sum_(j>d) E_j
S_d = 3 E_(d+1) + 2 sum_(j>d+1) E_j
S_d − U_d = E_(d+1).
```
Indeed subgroup averaging is the orthogonal projection onto P_d, so U_d=2(||f||²−||P_d||²). The subgroup consists of the exact shell with probability 2/3 and the next subgroup with probability 1/3. Therefore 3U_d=2S_d+U_(d+1); substitute U_d−U_(d+1)=2 E_(d+1). Equivalently, conditional on a parent d-ball the shift samples ordered distinct children uniformly, adding exactly the variance of the three child means to the independent-sampling XOR statistic.

From exact-shell XOR means alone, each energy is recovered by a stable discounted inversion:
```
E_(d+1) = (1/3) S_d − (2/9) sum_(j>=0) 3^(−j) S_(d+1+j).
```
The sum of the absolute coefficient magnitudes is 2/3, and truncating the sum after J terms incurs at most 3^(−J)/3 since each S≤1. The full complex coefficients are not recovered by these means. With p=mu(D*), the three child means at the root are 0,3p−1,1. Thus E_1=2p²−2p+2/3 and S_0=2/3, which checks the fixed unit-shift law. Moreover, for Haar x and t independent and t sampled on a valuation-d shell, the three observations at x,x+t,x+2t are not all equal with probability (3/2)S_d. Every nonconstant binary triple has exactly two pair mismatches, and multiplication by 2 preserves the shell. The three-yes mass is not determined by this second-order identity.

## Physical and quantitative reads

Approximate S_d by the uniform average over nonnegative even representatives t modulo 3^K with valuation d for any K>d. Truncating f to D*_K makes this approximation exact; replacing either exact or sampled XOR by the former changes its mean by at most twice the shadow tail, so the error is O(r^K). The [reviewed restart proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6) transfers each fixed finite bank to the physical smaller-ancestor indicators. For prime starting values and d≥1, multiply the odds-based XOR mean by 3/2, since no shift in the shell leaves the starting ternary shore and the entire zero shore contributes nothing. The shifted sites need not be prime.

An independent exact minimax replay extends the [unit-block recurrence](https://github.com/eliottcassidy2000/each-problem/commit/068509e792ef1e9823fdd906c2bff79c243a9c38) through m=15 with C_15=35, attained at 54 residue classes modulo 3^16, first at 56248. The integer replay is exactly tab(15) from that note (products are below 3^32<2^53). Concatenating yields compatible prefixes of length d with cost at most (7/3)d+O(1). Combined with the [unconditional cross-length suffix bound](https://github.com/eliottcassidy2000/each-problem/commit/3ea4478d5e5c2f8e4b91ec543d9b5ed7e9f97875), every unit d-ball has p_d≥c3^(−βd), β=2[(7/3)−log₂3]/log₂3≈.944339. Thus U_d≥2(2/3−p)c3^(−βd), and the exact-shell bonus gives the same lower bound for S_d. This improves the earlier .974383 exponent on the **mean**, not on each shift and not on each exact conductor individually. The sharper .0717135 exponent still needs the cited prescribed-profile input.

## Archive connections

- [Bipartite spectral skeleton](https://github.com/eliottcassidy2000/math/commit/e91bd37efe4bfe1f5f8b13631be2dbf261aedaeb): a named scalar can separate spectral levels even when a coarse count stays fixed. Here the within-parent versus cross-child distinction provides the extra scalar.
- [Successor variance tariff](https://github.com/eliottcassidy2000/math/commit/acd6e356caed09afb9b09ffe6bdabbc4200e17ea): its orthogonal successor/deep split suggests extracting the one-level Haar martingale increment rather than bounding all unresolved mass as one term.
- [Independent three-point window](https://github.com/eliottcassidy2000/math/commit/8f3e642bd29de5bfbb7b0bc1fa558fbfe18b6b90): passing a three-mark coarsening need not recover every named response. Here the aggregate nonconstant triple law follows from pairs, but the signed/all-yes triple does not.
