# S311 transfer — Gaussian symmetry fluctuations at identical count data

Source: [S311 random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md), its wreath atlas and marking budgets. S310 provided neutral rigid eight-vertex leaves. The full path-slot polynomial never changes in the binary C3 wreath family.

## Theorem
Independently fair binary leaf colors on the height d ternary tree give automorphism order 3^X_d. Put N=3^d. Then
(X_d - E X_d)/sqrt(N) converges in distribution to a centered normal law with variance v>0. Moreover Var(X_d)/N -> v, with
0.056588340 < v < 0.056588344.
The same CLT holds centered at kappa N, where kappa is the limiting mean density in S311.

Proof: write X_d as a sum of indicators that the three child classes of each internal node agree. For a node with children of height j let that probability be s_j. At a fixed level these indicators are independent (disjoint leaves). The inventory A_j from S311 has one coefficient per exponent e, and a class has probability 3^((3^j-1)/2-e)/2^(3^j). Thus s_j is the sum of the cubes of these class probabilities. In particular s_j <= (3/4)^(3^j)/3 by maximum probability squared.

For d>=k split the centered X_d/sqrt(N) into the sum of the 3^(d-k) independent centered height-k exponents divided by sqrt(N), and the centered upper-level remainder R. Minkowski in L2, applied level by level (no assumption of independence between levels), gives
||R||_2 <= B_k := sum_{j>=k} sqrt(s_j(1-s_j)/3^(j+1)).
This tends doubly exponentially to zero. Consequently the standard deviations sqrt(Var(X_d)/N) are Cauchy, with limit sigma obeying |sigma-sqrt(Var(X_k)/3^k)|<=B_k. For fixed k the lower-block sum has the ordinary iid CLT as d grows. For any real t the characteristic functions of the full sum and block approximation differ by at most |t|B_k. Take d->infinity then k->infinity. This proves the normal limit with variance sigma^2. The exact numbers below show positivity. The expectation tail N sum_{j>=d}s_j/3^(j+1) is o(sqrt(N)), establishing the alternative centering.

## Exact finite moments and error certificate
Use A_0=2 and A_(h+1)=(A_h(z)^3-A_h(z^3))/3+zA_h(z^3). Write w_e=[z^e]A_h*3^(E_h-e), E_h=(3^h-1)/2, den=2^(3^h). Sum(w)=den. The variance per leaf is (den*sum e^2*w_e-(sum e*w_e)^2)/(den^2*3^h).

h | variance per leaf
---|---
1 | 0.0625
2 | 0.05769856770833333
3 | 0.05658923146956517
4 | 0.05658834209466913

At h=4 the numerator is 26796081298564858437163147986014255850140177793024 and denominator 473526530495212545497993885800075698368522143924224. For s_4, sum [z^e]A_4*3^(3*(40-e)) / 2^243 < 3*10^-15 (exact integer comparison). The remaining j>=5 terms of B_4 are bounded by (sqrt(3/4))^(3^j)/3^((j+2)/2); the first is < 3e-17 and all later terms < its geometric tail with ratio 1/2. Hence B_4<3.52e-9. Squaring the sigma interval yields the displayed conservative variance bounds.

Reproduction pseudocode: initialize A=[2]; for four levels convolve A with itself three times to B, subtract A[e] at index 3e, divide coefficientwise by 3 and add A[e] at index 3e+1; compute integer w, moments, and cube sum as above.

## Structural dictionary and scope
The covariance tail controls an observable invisible to every uniform Hamilton count, analogous to S310's irreducible neutral tails. S311's digit-reversal marking sees extremal block occupancy rather than random fluctuation. The peer's conductor-energy decomposition (Boxeph S67, https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) suggests separating between-level correlations rather than pretending all symmetry indicators are independent: each layer is independent, but the CLT proof needs the L2 tail bound across layers. This does not establish any new Chan–Pak count or unrestricted open-problem solution.
