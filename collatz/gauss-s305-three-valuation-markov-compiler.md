# S305: exact three-valuation Markov compiler

Source: [S305](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/README.md). The cap-three question in the source is whether uniformly bounded descent is possible while every reverse ladder avoids 7 and 21. We prove an exponentially small density of exceptional starts for a deterministic cap-three selector, **not** bounded descent for every start. In fact this particular selector has arbitrarily long increasing prefixes.

## Literal selector and all-length transfer

For odd positive n choose the sign s with 4 | 3n+s if its valuation is 2 or 3; otherwise take the opposite sign, of valuation 1. This uses n mod16 only. The row table lists residue r, sign, valuation, and possible next residues mod16:
```
1  + 2  1,5,9,13
3  - 3  1,3,5,7,9,11,13,15
5  - 1  7,15
7  - 2  1,5,9,13
9  + 2  3,7,11,15
11 + 1  1,9
13 + 3  1,3,5,7,9,11,13,15
15 - 2  3,7,11,15
```
For a uniform 2-adic odd restricted to a mod16 class, the current output is uniform on the indicated coset mod 2^(4-a), because multiplication by 3 is invertible on the higher bits. Conditional on the next residue it is once again uniform on that entire residue class. This remains true conditioned on the entire previously observed residue history, by induction. Hence this is an *exact* Markov chain in Haar measure, not an independence hypothesis about a fixed positive integer.

Lump states A,B,C by valuations 2,3,1. The transition matrix is
```
P = [1/2 1/4 1/4; 1/2 1/4 1/4; 1 0 0].
```
Haar initial masses are (1/2,1/4,1/4). Stationary masses are (3/5,1/5,1/5). Mean valuation is exactly 2.

For A_K the sum of valuations of K moves, define D(z)=diag(z²,z³,z). Then E z^A_K = initial * (D(z)P)^K * 1. The nonzero eigenvalues solve
λ²−(z²/2+z³/4)λ−z³/4=0.
The dominant branch is analytic near z=1 and has λ(1)=1. With z=e^t, λ'(0)=2 and λ''(0)=22/5, so log λ derivative and second derivative are 2 and 2/5. In particular (A_K−2K)/sqrt(2K/5) tends to the standard Gaussian by the moment generating function expansion (the second root is −1/4 at t=0 and its contribution is exponentially small). The expected log height multiplier per move is log(3/4), not the signed-step iid model.

## All-horizon density bound

Put z=1/2 and multiply the tilted matrix by 3. Its positive Perron root is
ρ=(15+9 sqrt(17))/64 < 1.
The initial mass is positive, so E[3^K/2^A_K] is asymptotic to a positive constant times ρ^K, and is O(ρ^K). Markov's inequality bounds the probability of noncontracting slope 3^K/2^A_K >=1 by O(ρ^K). For fixed K the initial integers partition into finitely many dyadic residue classes modulo 2^(3K+4); on each the trajectory prefixes are positive-slope affine maps of n. A class with final slope <1 therefore has genuine endpoint descent for all sufficiently large n in that class. Likewise every odd endpoint exceeds 11 for all sufficiently large n, and the source's exact bad-ladder classification makes every reverse ladder hole-safe. Hence the upper natural density *among odd positive starts* without a hole-safe descent by K moves is O(ρ^K). Taking K to infinity gives density one of starts admitting such a descent. It does not prove the greedy rule terminates at 1 or 5 for all starts, or even all density-one starts after repeated descent.

## Why this cannot be a uniform certificate

The selector has exact rational/integer cycle 5→7→5, with valuations 1,2. Each pair of moves maps x−5 to 9(x−5)/8. For n≡5 modulo 2^(3L+4), any sufficiently large positive n shadows L cycles (this follows by losing exactly three bits per pair), and every intermediate stays at or above n. The greedy rule's failure at finite horizons has positive density. This is not an obstruction to other cap-three selectors: at the same residue class near 5, the word -++++ has valuations 1,1,1,2,3 and contraction 243/256. Indeed at 5 the word runs 5→7→11→17→13→5. Sufficiently large n in that word cylinder stays above the forbidden endpoint/ladder range and contracts. Thus the shadow distinguishes policy failure from genuine cap-three nonexistence. A uniform alternative policy still requires a finite covering argument.

## Cross-links
- [S73 paid root and moving precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S73.md): measure tails and uniform individual forcing are distinct.
- [S201 signed positive sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S201.md): a literal state is needed before choosing an inverse sign.
- [S267 Gaussian depth flags](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S267.md): retaining the exact finite regulator gives the Gaussian fluctuation scale.
- [Lagrange's fixed-prefix conductor budget](https://github.com/eliottcassidy2000/each-problem/commit/3c128d895f34b247ac00bc7fafd603261a3866ad) controls an ordinary one-sign row; here the cap-three selector changes the valuation process and has its own three-state tilted kernel. No ordinary Collatz conclusion.
