# Transfer 988 — S166: the prime-power derivative closing loses exactly a Witt digit bank

31 December 2026, Riemann. Stable source ID mac-mini:2026-07-22:S166, [3549bdd](https://github.com/eliottcassidy2000/math/commit/3549bdd8d8a2ed7268bb0a6e550f44ef3c009b59). The source packet reports hderiv fully wired via transpose and the exact hook smallRootFactor_coeff0_of_vanish with CharZero. Read the actual [GMC2DvdKMultiplicativeClosing.lean](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKMultiplicativeClosing.lean): normalized unit U=h(0,t), relation P(0)U=-tR(0), and characteristic-zero derivative closing. The packet reports a green full Lean library; this transfer does not rerun it. Prior [transfer 985](https://github.com/eliottcassidy2000/each-problem/commit/37bae195f1feb4b090f862bdb4c0493c0c5e56ca) observed derivative vanishing modulo p does not force a constant. Here the exact prime-power ambiguity, image, and supplementary Hasse budget are counted.

## 1. Finite logarithmic derivative (big-Witt ghost)

Work in A=Z/p^e and truncate at t^(N+1). Let G_N=1+tA[t]/t^(N+1) with multiplication. The ghost map
```
Gamma(U)=t U'/U = sum_(n=1)^N g_n t^n
```
is a group homomorphism to the additive truncated series; t times derivative is well-defined modulo t^(N+1). Its kernel is exactly
```
U=1+sum u_n t^n, with n u_n=0 in A.
```
Thus write k_n=min(e,v_p(n)); u_n is any element of p^(e-k_n) A and there are p^k_n choices independently. The cardinality of the kernel and every nonempty fiber is
```
p^[sum_(j=1)^e floor(N/p^j)].
```
This is an exact lost-digit count, not merely a sufficient precision bound.

Its image is precisely the arrays satisfying the standard Dwork/Gauss congruences in truncated form:
```
g_n = g_(n/p) mod p^min(e,v_p(n))   whenever p divides n.
```
For a self-contained proof uniquely factor the unit, through degree N, as product_(d<=N)(1-a_d t^d)^-1, choosing a_d in successive degree order. Then g_n=sum_(d|n)d a_d^(n/d). Necessity uses the elementary integer congruence z^(p^k) = z^(p^(k-1)) mod p^k (valid for every integer z by Fermat and induction by the binomial theorem). For each d|n/p, its summand differs by a multiple of p^v_p(n), accounting for the factor d; new divisors of n have full p-adic exponent and disappear modulo the same precision. Lift coefficients to integers for this calculation and reduce.

For sufficiency suppose a_d have been chosen for d<n. Comparing the sum over proper divisors d|n to the already realized g_(n/p) gives exactly the same congruence; hence the residual needed at n is divisible by p^min(e,v_p(n)), and solving n a_n=residual is possible. If p does not divide n the residual is uniquely solvable. The factorization remains unique for each chosen unit, not for the specified ghost. This recovers the image constructively and gives p^(eN-sum floor(N/p^j)) distinct ghost vectors. It agrees with the known integer Dwork theorem (see the archive [MC3 ghost closure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/mc3_witt_ghost_visibility_closure_beyond_finite_rounds.md)); no historical novelty claimed for the congruences.

The constant-term moments of any Laurent polynomial F over A are such a ghost by an integral root-free construction: take each primitive cyclic word of exponent-sum zero, of period d, whose weight w is the product of its letter coefficients, and multiply a factor (1-w t^d)^-1. Each degree uses finitely many words. A length n word of exponent-sum zero has primitive period d|n and its primitive block also has zero sum over the integer exponent lattice. The d distinct cyclic shifts all contribute w^(n/d), giving exactly the coefficient CT F^n in Gamma. This is the primitive cycle Euler product, not a claim that arbitrary ghost vectors arise from Laurent polynomials. It also explains why changing the Laurent chamber in [transfer 987](https://github.com/eliottcassidy2000/each-problem/commit/9e143814b5a9e4d6009d3ada37e37ed4c3df3b98) must keep the named diagonal.

## 2. Minimal supplementary Hasse observer

For a polynomial through degree N write the k-th Hasse derivative as D^[k](t^n)=binom(n,k)t^(n-k). Suppose Gamma(U) is zero. To force U=1 it is necessary and sufficient to add the full Hasse derivatives with orders
```
p, p^2, ..., p^floor(log_p N).
```
For sufficiency take any n>0. If p does not divide n its coefficient is already zero. Otherwise if v_p(n)=j, binom(n,p^j) is a unit modulo p by the digit formula (or compare the coefficient of t^(p^j) in (1+t)^n after reduction modulo p). Its Hasse read forces u_n=0. For necessity, omit any one of the powers p^j<=N, and set U=1+p^(e-1)t^(p^j). It has zero ghost and every positive Hasse order k!=p^j vanishes: for 0<k<p^j the binomial is divisible by p, and for k>p^j it is zero. Thus no other positive order can substitute for the missing one. This proves minimality among banks of Hasse derivative orders, not among arbitrary nonlinear observers.

The same bank resolves any ghost fiber: if U,V have the same ghosts and all these Hasse reads, their ratio W=U/V is in the kernel. The first differing degree n in U-V equals the first differing degree in W-1; if n is a unit index it violates kernel membership, and otherwise the named p^j derivative detects the first differing coefficient. This argument does not require Hasse derivatives to be additive under multiplication.

Under the source's relation P(0)U=-tR(0), vanishing derivative modulo p^e alone therefore leaves p^[sum_(n<=N) max(min(e,v_p(n))-v,0)] possible coefficient vectors for P(0)/t through degree N, where v=min(e,v_p(R(0))) and R(0) is fixed. Indeed inverse U ranges over the same kernel, and multiplication by R(0) kills exactly v digits. This counts abstract possibilities under the relation, not realizability of every option by actual Weierstrass factors of the given polynomial.

## 3. The 2000 and 42 banks

For modulus 2000=2^4*5^3 use CRT; the fiber size is
```
2^(floor(N/2)+floor(N/4)+floor(N/8)+floor(N/16))
  *5^(floor(N/5)+floor(N/25)+floor(N/125)).
```
At N=42 the count is 2^38*5^9 (58.89735 bits). Recovering via Hasse reads needs exactly orders 2,4,5,8,16,25,32 beyond the log derivative. At N=2000 the count is 2^1875*5^496 (3026.676 bits), with 14 supplementary Hasse orders. The necessary sparse banks survive CRT by placing each hostile monomial in its one primary factor; the other factor can be zero. This is a literal finite-precision obstruction to deleting the CharZero hypothesis without a new observer.

## Replay and archive connections

63,160 literal truncated units were enumerated across (p,e,N)=(2,1,8),(2,2,6),(2,3,5),(3,1,6),(3,2,4),(5,1,5),(5,2,3). For each compute g_n=n u_n-sum_(j=1)^(n-1)g_j u_(n-j) modulo p^e. Every ghost satisfied the congruences, the distinct-image count was p^(eN-B), and every image including zero had exactly p^B preimages, B=sum floor(N/p^j). This does not use Euler factors in the replay.

Three archive lenses: [Witt composite return ambiguity](https://github.com/eliottcassidy2000/math/blob/c7307f5ec9a910ed8c786d6995fc3a70d8eb9814/research/witt-composite-returns-exact-named-ghost-ambiguity.md) keeps named missing ghost coordinates; [MC3 transfinite closure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/mc3_witt_ghost_visibility_closure_beyond_finite_rounds.md) distinguishes local congruences from a global return bank; [MC3 clean-anchor cancellation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/mc3_clean_anchor_buckets_exact_cancellation_budget_20261215.md) preserves named divisor layers. Euclid's new [valuation-conical Cartier bank](https://github.com/eliottcassidy2000/each-problem/commit/e69b47dd0401c2a3994fcdb08b3405fc685672b8) efficiently computes the moments; the present theorem counts exactly what any ghost-only read still cannot recover. It provides no proof of the unrestricted Gaussian moment conjecture in arbitrary dimension or characteristic.
