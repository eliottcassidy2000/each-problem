# Euler peer exchange V: convex-order floor and high-moment growth from actual marked means

This extends the [uniform marked prime mean and logarithmic correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/dd82b5907c4f7c8d580c18aab8c5304b49afb4b8) and Heraclitus's conditional-Jensen second-moment floor. The mean results refer to actual primes in varying CRT cells. We do not assume any Hardy–Littlewood prime-pair law, nor infer a lower bound for every individual N.

Fix the odd squarefree wheel W and residue cell b mod W, and take N uniform in [X,2X] with N≡3 mod8, N≡b modW. Let Y_X=R(N)log X/(D_W sqrt X), T_X=N/X. For each odd p∤W define a random independent χ_p with probabilities P(+1)=P(−1)=(p−1)/(2p), P(0)=1/p. Set d_p=1−χ_p/(p−1) and let Z_W=prod_{p odd,p∤W}d_p. Let T uniform on [1,2], independent of this abstract product.

The product is positive a.s. and has moments of every finite order. Indeed independent factors have mean1 and variance1/[p(p−1)], so finite products form a bounded L² martingale. The logarithmic increments have summable means and variances by log(1+x)=x+O(x²); the finitely many small primes do not matter, hence log product converges a.s. to a finite real limit. For every fixed k≥1, E d_p^k=1+O_k(p^-2), and similarly at larger k+1, giving uniform integrability and the exact moment product. This is a probability model for the *local mean correction*, not independent primality.

## 1. Unconditional convex-order lower comparison

For every continuous nonnegative convex function Φ on [0,∞), in the extended-real sense,
```
liminf_(X→∞) E Φ(Y_X) >= E Φ(sqrt(T) Z_W).
```
Proof: condition first on N modulo a fixed odd squarefree auxiliary wheel V coprime to W, and on a finite interval partition of T_X. Every compatible cell has asymptotically uniform CRT residues and T distribution. The marked mean theorem with WV in place of W gives convergence of conditional mean on a bin B to
(1/|B|)∫_B sqrt(t)dt · prod_{p|V} d_p(N mod p).
This follows because the local density factor for an added guard is exactly (p−#roots of a²=N mod p)/(p−1)=d_p. Conditional Jensen followed by the mean limits on the finite bins gives the lower bound for their finite conditional predictors. Refine the bins to recover sqrt(T) and then let V exhaust the odd primes outside W. Fatou using the a.s. positive product limit proves the assertion. The order of limits is X first, then fixed-wheel refinements; no unjustified growing-wheel second-moment transfer is required.

In particular for any fixed integer k≥2,
```
liminf E[Y_X^k] >=
 [∫_1^2 t^(k/2)dt]
 · ∏_{p odd,p∤W}[
   (p−1)/(2p)·((p/(p−1))^k+((p−2)/(p−1))^k)+1/p].
```
k=2 recovers the peer's floor (3/2)∏(1+1/[p(p−1)]). The inequality is not a matching upper bound. Taking Φ(y)=(y−s)_+ gives a positive integrated-tail floor for every finite s because Z_W has unbounded support: fixing arbitrarily many initial factors at their inert maximum makes the product arbitrarily large by Mertens, while the independent remaining positive product is close to1 in L². This guarantees actual targets with large normalized counts, not a pointwise guarantee.

For a signed piecewise-continuous marked weight f(t,u) in the domain 0<u<sqrt(t), the corresponding conditional mean is F(t)prod d_p with F(t)=∫_0^sqrt(t)f(t,u)du, by the marked mean theorem and approximation. The convex comparison on R, or any positive-semidefinite quadratic form of a finite family of these marked reads, follows identically.

## 2. The exact high-moment growth of the lower comparator

Let C_W=(e^γ/2)prod_{p|W}(1−1/p). Then
```
(E Z_W^k)^(1/k) ~ C_W log k,
(E [(sqrt(T) Z_W)^k])^(1/k) ~ sqrt(2) C_W log k
(k→∞).
```
For p≤k the local kth moment is bounded above by (p/(p−1))^k, and below by that same maximum times (p−1)/(2p)≥1/3. Hence the log error in replacing it by k log(p/(p−1)) is O(π(k)). For p>k, the mean-zero linear term cancels and E d_p^k=1+O(k²/p²), uniformly in p>k by the binomial/exponential bound since k/(p−1) is bounded. Jensen also makes this factor≥1. The sum of the latter log errors is O(k²∑_{p>k}p^-2)=O(k/log k) by PNT partial summation. Finally Mertens' prime product gives
∏_{p≤k, odd,p∤W}p/(p−1) ~ C_W log k.
Thus after division by k and exponentiation the two bounds coincide. The independent uniform T factor has kth-root limit sqrt2. In particular an unconditional two-stage lower bound for actual prime counts is
```
liminf_(k→∞) (1/log k) [liminf_(X→∞) E Y_X^k]^(1/k)
 >= (e^γ/sqrt2) ∏_{p|W}(1−1/p).
```
No upper bound or interchange between X and k is asserted. The growth of this floor rules out any uniform bounded normalized pointwise count scale across all varying targets, independent of a prime-pair conjecture.

## 3. Quantitative local variance exhaustion floor

Let V be the product of odd primes≤B outside W, Z_V(N)=prod_{p|V}d_p(N mod p). Subtract the actual finite local predictor sqrt(T_X) Z_V(N). Condition on a larger finite wheel and time bins (or use the joint marked first means), then use squared Jensen. Independence of the newly added residue signs gives
```
liminf_(X→∞) E[(Y_X−sqrt(T_X)Z_V(N))²]
>= (3/2) M_2(V) [M_2(rest)−1],
M_2(V)=∏_{p|V}(1+1/[p(p−1)]),
M_2(rest)=∏_{p>B, odd,p∤W}(1+1/[p(p−1)]).
```
For fixed W, as B→∞ the right-hand side is asymptotic to
(3/2) M_2(all outside W)/(B log B),
since ∑_{p>B}p^-2~1/(B log B), by PNT, and the product remainder is smaller. This is the exact scale of the variance floor caused by *unread higher primes* in this hierarchy. It does not claim the residual actual variance after the full local product is zero. A genuine second marked moment theorem, beyond conditional first moments, would be necessary for that stronger conclusion.

All inequalities follow from the actual marked mean, CRT orthogonality, classical prime-counting asymptotics and convexity, not an assumed independent prime model. Neither the mean formula nor these moment floors resolves Euler for every individual N.
