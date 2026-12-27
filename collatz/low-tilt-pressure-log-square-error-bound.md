# Quantified flat low-tilt Collatz pressure: a log-square error bound

For the guarded odd-unit inverse operator
```
A_z f(y)=sum_{e>=1: I_e(y)=(2^e y-1)/3 in Z_3^*} z^e f(I_e(y)),
Lambda(z)=lim_r ||A_z^r 1||_infinity^(1/r),
```
the limit exists by submultiplicativity on bounded functions with positive operator norm equal to the row-sum norm. The all-e=1 path on the unit -1 gives Lambda(z)>=z. The [critical stationary transfer](https://github.com/eliottcassidy2000/each-problem/commit/0144fe6da326f88c15b729f0ae098982cc46c982) concerns z near 3/4; here we quantify a different, low-z regime using an explicit finite core-separation construction.

**Theorem.** For every c<1/(24 log 3), there is z_c>0 such that
```
1 <= Lambda(z)/z <= 1+exp(-c (log(1/z))²),   0<z<z_c.
```
In particular the low-tilt pressure excess is smaller than every fixed power of z. This implies an explicit upper entropy O(epsilon sqrt(log(1/epsilon))) for paths of r odd inverse steps spending at most (1+epsilon)r halvings. All constants in the word-count prefactor may depend on epsilon; this is a uniform exponential-rate statement in r, not pointwise Collatz convergence.

## Separating a core excursion from the exact negative path

Normalize the operator by z, so exponent e has weight z^(e-1) and a total excess budget K bounds the sum of e-1 along a path. Choose k=6K+5 and mark R=-1 mod3^k. The lift y=-1 mod3^(k+1) has an e=1 edge back to R; the other marked lifts have e=1 edges leaving R.

From the exact negative integer -1, a first permitted e>1 produces an integer -a with a>=2. No later exact inverse path can return to -1 because I_e(-a)=-1 would imply 2^e a=2. The first magnitude is at most 2^(e-1); subsequent magnitudes for a>=2 satisfy
```
(2^e a+1)/3 <= (5/6) 2^(e-1) a.
```
Thus under budget K every subsequent exact magnitude is at most 2^K (5/6)^(j-1) at step j after including the first defect. An exact negative path cannot persist beyond 5K+2 steps, and until then its magnitude is at most 2^K.

For a word from the marked staying lift that first uses e>1, compare with the exact negative integer trajectory. Even if each later mod3^k state is allowed an arbitrary lift mod3^(k+1), congruence persists through at least k+1-j trits after j steps. All first 5K+2 validity checks are therefore the same on the negative shadow. Since 3^(k+1-j)>2^K on that interval and no actual negative magnitude equals one, the path cannot return to R during that time. Nor can it continue longer at budget K. Hence every alternative first return from the marked staying lift has total excess strictly greater than K.

## Explicit resolvent control

On the nonmarked unit states mod3^k, form a nonnegative matrix B(z) of transitions normalized by z, summing all three lift rows to bound any individual physical lift. Let b(z) be the nonmarked-to-marked column, also summed over lifts. Every row has at most three transitions for any exponent e. The zero-excess graph B(0) is nilpotent: e=1 decreases v3(y+1) by one, so a nonmarked path cannot remain valid after k zero-excess steps, and cannot reach the marked state by a zero-excess edge. In particular b(0)=0 and
```
||(I-B(0))^(-1)||_infinity <= 1+3+...+3^(k-1) < 3^k.
||B(z)-B(0)||_infinity <= 3z/(1-z),
||b(z)||_infinity <= 3z/(1-z).
```
For t=1/(12*3^k), and all 0<=z<=t, Neumann expansion about B(0) gives a nonnegative resolvent with norm at most 2*3^k. Define a strictly positive potential h_R=1 and
```
h_N(z)=(I-B(z))^(-1)(b(z)+z^K 1).
```
Every nonmarked physical row of A_z/z is then <=h_N by the union bound. For any marked leaving lift, its e=1 contribution is at most ||h_N||, and the remaining normalized row mass at most z/(1-z)*max(1,||h_N||). For z<=t/4 and K>=1 the above norm bounds give ||h_N||<=2*3^k(3z/(1-z)+z^K)<1/2, so the marked leaving rows also satisfy the upper potential condition.

For the marked staying lift, the e=1 contribution is exactly 1. Every alternative return to R contributes a nonnegative power series of total degree >=K+1, by separation. Write this return series J(z). At z=t the return part of h_N has norm <=2*3^k*3t/(1-t)<1, hence J(t)<=t/(1-t)<1. Coefficient nonnegativity gives J(z)<=(z/t)^(K+1) for z<=t. The forcing part of h_N has norm at most 2*3^k z^K and enters the staying row only through e>1, contributing at most 4*3^k z^(K+1) when z<1/2. Consequently, uniformly over all unit rows and for z<=t/4,
```
A_z h <= z [1+(12*3^k z)^(K+1)+4*3^k z^(K+1)] h.
```
Since h is strictly positive on a finite bank, iterating this inequality proves the same exponential rate bound for Lambda(z)/z.

## Optimizing the depth

Write L=log(1/z). Take K=floor(L/(12 log 3)) and k=6K+5, so k log 3<=L/2+5 log 3. Then z<=t/4 for all sufficiently large L. The first error term has logarithm at most
```
-(K+1)(L/2-log(12*3^5)) = -L²/(24 log 3)+O(L).
```
The second has logarithm <=-(K+1)L+k log 3+log4 = -L²/(12 log3)+O(L). Combining proves the stated bound for every strictly smaller c.

For fixed small epsilon, choose log(1/z)=sqrt((1/c)log(1/epsilon)) with c fixed below 1/(24 log3). A path with E<= (1+epsilon)r contributes weight at least z^((1+epsilon)r), and the operator norm is at most a z-dependent constant times [z(1+epsilon)]^r from the explicit potential. Its count therefore has logarithmic rate at most epsilon log(1/z)+log(1+epsilon)=O(epsilon sqrt(log(1/epsilon))). This improves the qualitative flat-to-all-orders entropy result without extrapolating any finite numerical bank. Positive integer roots are included in the unit domain; the negative integer is a comparison shadow only.

No assertion is made that Lambda(z)=z on a nonzero interval. The explicit log-square upper error may itself be far from sharp; the construction deliberately overcounts arbitrary lifts and uses a simple norm bound instead of the true reachable cone.
