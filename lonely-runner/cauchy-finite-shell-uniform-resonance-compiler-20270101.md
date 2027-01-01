# Uniform finite-shell resonance compiler, including nonunit speed coordinates

Source: [kind-pasteur June 14 S6, THM-501](https://github.com/eliottcassidy2000/math/commit/30e345e2e0ffd69fbe6a1e02b4ef4265e5e9cbaa). The earlier [absolute sinc convergence and uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/4ea9d7a9e651aded7f740050837745f02ba633a4) and [strict-safe gap](https://github.com/eliottcassidy2000/each-problem/commit/9c0a58bb1e3ef7662e65a96d722f1c312afcec51) resolve two analytic concerns in this source. Here is a finite-modulus uniform analogue that preserves the actual modular relation marks, even for nonunit speeds.

Fix m and 0<h<1/2. For integer speeds v_i>0 and modulus q, let d_i=gcd(v_i,q), q_i=q/d_i, u_i=v_i/d_i, so the physical coordinate is u_i a modulo q_i with u_i a/q_i ≡ v_i a/q mod 1. Write g_i(b)=1_(||b/q_i||>h), and c_i(t) its discrete Fourier coefficients on Z/q_i. Use any centered integer representatives, one for each class (choose one of ±q_i/2 if even). Put Q=min_i q_i.

## Exact finite expansion

D(q,V)/q = Σ_(Σ v_i t_i≡0 mod q) ∏ c_i(t_i),

where t_i ranges over these separate centered representative sets. The map t_i→v_i t_i mod q is injective on this set, whether or not v_i is a unit. The Fourier expansion along a proves the identity by orthogonality.

For t≠0, the geometric sum on the bad arc gives
  c_i(t)=−sin(π(2 floor(hq_i)+1)t/q_i)/(q_i sin(πt/q_i)),
so |c_i(t)|≤1/(2|t|). Also |c_i(0)|≤1. For the continuous good arc, c(0)=1−2h and c(t)=−sin(2πht)/(πt). Uniformly for |t|≤q_i/2,
  |c_i(t)−c(t)|≤C/q_i
with an absolute constant: numerator angle error≤π|t|/q_i, denominator ≥2|t|, and the difference of inverse denominators is bounded by C |t|/q_i² using |x−sin x|≤x³/6. The zero coefficient has error≤1/q_i. These formulae also work if the bad arc is the whole tiny q_i grid.

## Uniform alias tail and low-relation comparison

For any T≥e², the absolute sum of finite terms with any |t_i|>T is O_m((log T)^(m−1)/T), uniformly in q and V, including arbitrary gcd's. Indeed use the same discrete Young proof as in the infinite-lattice note, now on Z/q with counting measure. Embed the coefficient magnitudes at the injective locations v_i t_i. For the large coordinate choose p=log T; its ℓ^p norm is O(1/T). For other coordinates take p'=(r−1)/(r−1−1/p) on each nonzero support of size r≥2, obtaining O_r(log^(r−1)T) from the remaining factors. Zero coordinates cost at most one. A single nonzero coordinate cannot satisfy the congruence because the embedding is injective. Young on finite groups has the same constant one with counting measure, by the standard Hölder proof.

Assume Q>2T, and a second integer bank W has exactly the same named low relation register:
  {t∈Z^m: ||t||∞≤T, Σv_i t_i≡0 mod q}
  =
  {t∈Z^m: ||t||∞≤T, Σw_i t_i=0}.
Then
  |D(q,V)/q − μ(W)| ≤ C_m(log T)^(m−1)(1/T+1/Q).

Proof: both tails obey the uniform estimates, one finite and one infinite. For the common coefficient box telescope each product. For the replacement coordinate use ℓ∞≤C/Q and for all other factors ℓ¹≤C log T. On physical Z/q the zero-fiber sum of the corresponding products is bounded by these norms (the embedding is injective); the register agreement means this is also the literal continuous box. Sum the m telescoping terms.

This gives a finite-shell certificate without requiring q> T Σv_i. It only requires the marked short congruences, on a common coordinate bank. In particular, if the modular register is empty except for the zero tuple then
  D(q,V)/q=(1−2h)^m+O_m((log T)^(m−1)(1/T+1/Q)).
This covers genuinely large speeds represented modulo q. One can also compare two distinct modular banks with the same short named register, adding their two finite error terms. The bound is not a prime-by-prime Euler product nor a proof that the exceptional short-relation banks are all safe. It turns the originally proposed singular series into a shared finite-torus and continuum observer; the effective coordinate periods Q, not just the raw q, govern precision.

Links: [marked finite conductor](https://github.com/eliottcassidy2000/each-problem/commit/9ac54e38893081fabe77a25dc422f80d12157091), [exact finite-height relative tuple comparison](https://github.com/eliottcassidy2000/each-problem/commit/bfed1a1391e03b92c9e15fa5dec1399a5eb5ebcd), and [named relation-lattice gap](https://github.com/eliottcassidy2000/each-problem/commit/9c0a58bb1e3ef7662e65a96d722f1c312afcec51).
