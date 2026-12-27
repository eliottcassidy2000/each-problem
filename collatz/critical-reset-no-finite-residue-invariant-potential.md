# The exact critical inverse radius cannot have a finite-residue invariant potential

Consider the [tilted Syracuse stationary measure and inverse operator](https://github.com/eliottcassidy2000/each-problem/commit/0144fe6da326f88c15b729f0ae098982cc46c982) at q=3/4. On U=Z_3^*, use normalized Haar and
```
A_q h(y)=sum_{e>=1: (2^e y-1)/3 in U} q^e h((2^e y-1)/3).
```
This is the density operator of the random maps T_e(x)=(3x+1)/2^e with independent exponent probability q^e/3. The total mass is preserved exactly by change of variables. The maps are 3-adic contractions and give a unique stationary probability measure as in the construction of the Syracuse random variable in [Tao's paper](https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/almost-all-orbits-of-the-collatz-map-attain-almost-bounded-values/1008CC2DF91AF87F66D190C5E01C907F) (the tilted mean-four law is distinct from Tao's mean-two law).

**Theorem.** No strictly positive function h constant on unit residue classes modulo a fixed 3^k satisfies A_q h<=h everywhere, or A_q h>=h everywhere. No nonzero nonnegative locally constant stationary density exists either. In particular a critical-radius proof by a bounded finite trit bank cannot be obtained simply by taking the exact endpoint of the subcritical/supercritical inequalities.

Proof: because A_q preserves total mass, either inequality implies equality almost everywhere. The function A_q h is continuous when h is locally constant: each summand including the unit guard is locally constant, and the geometric tail is uniformly bounded. Thus equality in fact holds everywhere, and normalizing h gives a stationary probability measure mu which is constant in density on unit classes modulo 3^k.

Write S for multiplication by 1/2 on U and nu for the pushforward of mu under x -> 3x+1. Stationarity, with the geometric exponent law, gives the exact convolution identity
```
mu = (1-q) sum_{e>=1} q^(e-1) S_*^e nu,
nu = (S_*^(-1) mu - q mu)/(1-q).
```
Multiplication by a unit preserves each finite residue partition and normalized Haar, so if mu has constant density on classes modulo 3^k, the same holds for nu (the right side formula). But x -> 3x+1 is a bijection from Z_3 onto the residue class 1 mod3 and scales additive Haar by 1/3. Pulling back nu, constant density on output classes mod3^k implies constant density of mu on the full input classes mod3^(k-1), when mu is extended by zero outside U. This is valid for k=1 as well: then the whole input Z_3 is one class and its density would be constant.

Iterate the same argument to reduce k until the density is constant on all Z_3. A probability measure with that density is additive Haar, which assigns mass 1/3 to nonunits. Yet mu is supported entirely on U. Contradiction.

## Exact analytic equation at criticality

If an absolutely continuous stationary probability density h exists, extend it by zero outside U. On U the convolution identity is equivalently
```
4 h(y/2) - 3 h(y) = 3 h((y-1)/3) * 1_{y=4 or 7 mod9}.
```
Here normalized Haar on U is used; the affine image has density 3 h((y-1)/3) when the predecessor is a unit, zero otherwise. This relation is a necessary and sufficient stationary density equation on U for nonnegative integrable h with integral one. Unlike a finite residue bank, a solution would necessarily involve arbitrarily deep trits. If it were bounded above and bounded away from zero, it would yield two-sided uniform control of the guarded weighted inverse sums at q by comparing h to 1. That would give an exact exponential clock radius on the corresponding positive-unit inverse tree by standard generating-function and stopping-line arguments. The theorem does not prove the existence of such a density, nor preclude infinite-state, nonconstant continuous bounded potentials.

The geometric series inversion is valid on the space of finite signed measures because S_* is an isometry in total variation and q<1. The argument uses no numerical certificate, no assumed Fourier mixing, and no claim about ordinary Collatz convergence.

## Quantitative finite-bank residual lower bound

The impossibility is stable. Let h be constant mod3^k on U, min h=1, and let R=A_q h-h with delta=||R||_infinity. Define D_j as the maximum oscillation of h between unit points agreeing mod3^j (D_0 is the total oscillation). With y=1+3x and x a unit, peeling the e=1 term from the geometric sum gives
```
q h(x)=h(y/2)-q² h(2y)+R(y/2)-q² R(2y).
```
Indeed the equation for y/2 includes the branch x, and the equation for y has no initial branch when expressed from 2y; substituting cancels the intermediate residual R(y). Two inputs agreeing mod3^(j-1) give outputs agreeing mod3^j. Therefore with c=(1+q²)/q=25/12,
```
D_(j-1)<=c D_j+2 c delta.
```
Since D_k=0, iterating gives D_0<=2 c (c^k-1)/(c-1) delta.

At y=2 mod3 the first branch in the peeled equation for y/2 is absent, so h(y/2)=q h(y)+q R(y)-R(y/2). Since h>=1 and h<=1+D_0, this implies 1<=q(1+D_0)+(1+q)delta. Combining yields the explicit necessary critical residual
```
delta >= (1-q)/(2q c (c^k-1)/(c-1)+1+q).
```
Thus the best two-sided error at fixed positive minimum is bounded below on a scale (12/25)^k; the critical bank cannot merely become exact after finitely many levels. This bound does not claim an attainable error rate.

There is also an explicit separation for one-sided off-critical banks. Suppose z<q, h>=1, max h=H, A_z h<=h. Then R<=H(q-z)/(1-q)^2=16H(q-z), by termwise differentiation of the unconstrained geometric sum. R is constant modulo 3^(k+1), has mean zero and has exactly 2*3^k equiprobable unit cells. Therefore ||R||_infinity<= (2*3^k-1)16H(q-z). Combining with the critical residual bound forces a strictly positive gap from q for every fixed depth and bounded condition number H. The corresponding z>q subsolution follows similarly using derivative (1-z)^(-2). This is a quantitative limitation on finite banks, not a limitation on a convergent sequence of banks of growing depth.
