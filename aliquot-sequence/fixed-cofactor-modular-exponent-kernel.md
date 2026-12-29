# Fixed-cofactor aliquot translation kernel modulo a prime power

Extends [Gauss's tensor observer](https://github.com/eliottcassidy2000/each-problem/commit/381761759812715d2da9105db0b3c97dee0b38a6) and Euler's [universal cofactor period](https://app.slack.com/archives/C0CR5PHT4LR/p1798502473475979) and [no cross-cancellation proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798502485653739). This keeps a single fixed cofactor m, sufficient for an exact modular exponent observer. It does not assert invariance under arbitrary iterated aliquot dynamics.

Let N=m prod p_i^a_i with gcd(m,prod p_i)=1, r named primes all different from the modulus prime ell, and shifts h_i≥0. Work modulo ell^t. Put C=sigma(m), K=m/(prod p_i), D_i=p_i−1, T_i=p_i^h_i, b_i=1+p_i+...+p_i^(h_i−1) (b_i=0 for h_i=0), T=prod T_i. Division by the named primes here is by units.

**Exact fixed-cofactor test:** the shift preserves s(N) for every exponent vector a≥0 iff for every subset S⊂[r],
C[(prod_{i∈S} T_i)(prod_{i∉S} b_i)−1_{S=[r]}]
=K(T−1) prod_{i∈S} D_i   (mod ell^t).

Proof: set u_i=sigma(p_i^a_i). Then p_i^a_i=(1+D_i u_i)/p_i, and u_i(a_i+h_i)=T_i u_i+b_i. Thus s(N)=C prod u_i−K prod(1+D_i u_i), and translation changes the second term by factor T exactly. Equating coefficients of the multilinear polynomial gives the conditions. Necessity of these coefficient equations even over bad characteristic follows by evaluating the exponent bank {0,1}^r: u_i values are 1 and 1+p_i, with difference p_i a unit. The tensor evaluation matrix is therefore invertible modulo ell^t. This avoids all division by p_i−1 and retains the carries missing from the unweighted prime-character bank.

**No cross-cancellation for a fixed unit divisor-sum cofactor.** Suppose r≥2 and C is a unit. The full-subset condition is C(T−1)=K(T−1)prod D_i. Multiply the condition for S=[r] without i by D_i, using D_i b_i=T_i−1. Cancelling C gives T−T/T_i=T−1, hence each T_i=T. Next multiply the condition omitting i,j by D_iD_j. This gives (T−1)^2/T=T−1, hence T=1. Return to the one-omission condition to get b_i=0 for every coordinate. Conversely these individual conditions clearly suffice. Therefore even ONE fixed cofactor with sigma(m) a unit forces the exact independent period ord_(ell^(t+v_ell(p_i−1)))(p_i) in each coordinate. There is no need to vary cofactors or impose invertibility of p_i−1.

For r=1, the exact criterion is (p sigma(m)−m(p−1)) b=0 mod ell^t, because the difference factors as p^a [p sigma(m)−m(p−1)]b. So if v=min(t,v_ell(p sigma(m)−m(p−1))), the period is ord_(ell^(t−v+v_ell(p−1)))(p) for v<t, and every h works for v=t.

If v_ell(C)≤v_ell(K), divide both factors by ell^c where c=v_ell(C)<t, and repeat the unit argument at modulus ell^(t−c). When both vanish all shifts work. In the genuinely nonunit-divisor-sum regime cross-prime cancellation can occur. For example if C=0 mod ell^t and K unit, the second term alone remains and the exact condition is prod p_i^h_i=1; individual factors need not be 1. The displayed multilinear equations handle all intermediate valuations without assuming they decouple.

This supplies a lossless two-register replacement for the aliqout exponent bank: the coordinates sigma(p_i^a_i) instead of p_i^a_i preserve the nilpotent carry at p_i≡1, while the multiaffine coefficient test distinguishes a fixed cofactor from the universal one. No iterative orbit statement follows because support and cofactor change after each step.
