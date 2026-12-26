# Collatz numerator mixing on positive gap words at exactly fixed total time

This complements [Plasma L85's periodic coefficient box](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g0_cycles/L85_two_shift_normal_form/_proof.md) and the [finite coset-norm law](https://github.com/eliottcassidy2000/each-problem/commit/06469d326b35ebf305769cf3e9cc73b786c19cee). Instead of sampling a periodic gap box, sample the actual positive gap words (g_1,...,g_k) uniformly subject to the exact total n. Write
```
G_j = g_1+...+g_j, G_0=0,
N(g) = sum_{j=0}^{k-1} 3^(k-1-j) 2^G_j.
```
The last gap contributes to the fixed total and not to the anchored numerator. Fix 1<alpha<=n/k<=beta<infinity. For every modulus M>=5 coprime to 6, uniformly in a mod M,
```
| Pr(N(g)=a mod M) - 1/M | <= C_{alpha,beta} exp(-c_{alpha,beta} k/M^2).
```
In particular for fixed M the count is binom(n-1,k-1)/M with exponentially small relative error. The same estimate gives relative equidistribution for M=o(sqrt(k/log k)). It does not estimate a modulus as large as a whole cycle denominator.

## The equal-time local switch

Use the normalized affine maps F_g(y)=(3y+1)/2^g modulo M. Starting at zero, their endpoint is 2^(-n)N(g). Pair slots (1,2),(3,4),... . Conditionally on their common totals and on an unpaired final slot if present, fill each pair independently and uniformly. A pair of total 3 is exactly (1,2) or (2,1), with fair order. The composed maps for those two words have equal slope 9/8 and translations differing by 1/4. All later slopes are units modulo M. After fixing the other pair orders, the endpoint is therefore a fixed baseline plus J independent fair additive switches, each with a unit step, where J is the number of pairs with total 3. The step of each switch depends only on later pair totals, not on their orders.

At each nonzero character modulo M, a fair switch contributes a factor of magnitude at most cos(pi/M): its unit step cannot annihilate that character, even when the character itself is not primitive. Conditional Fourier magnitude is at most cos(pi/M)^J. Multiplication by the fixed unit 2^n does not change the uniformity claim.

## Passing to the exact positive-composition measure

Temporarily sample independent geometric gaps on {1,2,...}, parameter p=k/n. Conditional on sum n their law is exactly uniform on positive compositions, because each word has probability p^k(1-p)^(n-k). Before conditioning, J is binomial with floor(k/2) trials and success probability 2p^2(1-p), bounded away from zero on the stated compact ratio range. Hence Pr(J<eta k)<=C exp(-c k) for a small constant eta>0. By Stirling, Pr(sum=n)=binom(n-1,k-1) p^k(1-p)^(n-k) is bounded below by a constant times k^(-1/2). Therefore the low-switch probability under the fixed-total law is still O(exp(-c' k)). On its complement the character bound is cos(pi/M)^(eta k)<=exp(-c'' k/M^2). Inverting the finite Fourier transform proves the displayed probability estimate.

There is also a deterministic marked version: after specifying all pair totals, or any event determined by them, the same character bound holds with the actual J or its conditional mean factor E[cos(pi/M)^J]. Thus every even-cut elapsed time can be kept exactly. Conditions on the intermediate order *inside* a total-three pair need not preserve the switch.

## An actual rank-two test, not a rotated cycle row

Prescribe the lengths k_1,k_2 and physical spans n_1,n_2 of two consecutive blocks, with both ratios in the compact range. Their uniform positive fillings are independent. Each block has its own normalized affine intercept B_i, and the endpoint pair (Y_1,Y_2) from starting zero is (B_1,A_2 B_1+B_2), with A_2=3^k_2/2^n_2 fixed and a unit. This triangular transformation is invertible modulo M. Consequently simultaneous tests of the first checkpoint and full endpoint give a genuine two-coordinate approximately uniform law, with one error estimate per block (or the product of their point probabilities before the triangular change). Arbitrary finitely many prescribed blocks work the same way. Rotating a closed cycle is different: its numerator rows agree up to a unit modulo a divisor of the common denominator.

This is a positive, exactly fixed-time word law with marked checkpoints. It does not impose a least site, an all-prefix height inequality, or simultaneous numerator divisibility by the entire integer denominator, and it does not imply a physical Collatz cycle or convergence.
