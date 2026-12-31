# Transfer 1749/5412 — S541: exact multiwindow frame repair and near-null spectral law

Actual [S541](https://github.com/eliottcassidy2000/math/commit/5834a739723f6e974e603c8aa99abd13767340ac) equates danger coverage with a Gabor frame bound and invokes Balian–Low. A literal infinite-dimensional frame model does exist, but the indicator frame detects positive-measure safety, not all closed safe witnesses. The appropriate soft-window frame has an exact low-spectrum endpoint law.

## 1. Exact diagonal analysis
For positive distinct integer speeds v_1,...,v_m and threshold h=1/(m+1), put b_i(t)=1[||v_i t||<h]. On L²(T) use the entire multiwindow modulation system {b_i(t)e^{2πikt}: i=1,...,m, k∈Z}. By Parseval,
    sum_(i,k) |<f,b_i e_k>|² = integral |f(t)|² K(t) dt,
where K=sum_i b_i. The analysis frame operator is literally multiplication by K, with best frame bounds ess inf K, ess sup K. Nullspace consists exactly of L² functions supported in the safe set. A finite bank of atoms alone cannot span L²; total shaded area is not Gabor lattice density, and ordinary Balian–Low hypotheses do not apply to this modulation model.

Thus indicator lower bound zero iff the safe set has positive measure (K is integer-valued). At the unit-fraction AP wall, the safe set is finite and the operator is bounded below by 1 despite genuine closed lonely witnesses. The source's own positive lower-frame observations are therefore not exceptions to LRC; they distinguish its strict and closed variants, correcting the broadcast's claim that A=0 for every tested bank.

## 2. Soft windows make the full conjecture a spectral edge
Instead use a_i(t)=(h−||v_i t||)_+, and the modulation system a_i e_k. Its exact frame operator multiplies by
    W(t)=sum_i (h−||v_i t||)_+².
This continuous nonnegative function vanishes exactly on the closed safe set. Its bottom spectral value (essential infimum equals minimum by continuity on the circle) is zero iff a closed witness exists. It can have spectral bottom zero but trivial kernel, as at an isolated wall witness. Thus ordinary LRC becomes a noninvertibility statement rather than a kernel statement. This does not prove the spectral edge is zero.

## 3. The exact small-energy distribution near any witness
Let Z={t:W(t)=0}. It is a finite union of closed intervals and isolated points, since the finitely many threshold breakpoints partition the cycle. On an adjacent open side of a boundary t0 of Z, define A_(t0,side) as the indices active at t0 (||v_i t0||=h) which enter their danger region on that side. Each such deficit is exactly v_i|t−t0| locally; all other deficits vanish. Therefore near that adjacent bad side
    W(t)=S_(t0,side)|t−t0|²,   S=sum_(i∈A) v_i²>0.
Count two sides for an isolated point, one bad side for an interval endpoint. Away from these small neighborhoods and the zero set compactness gives a positive minimum. Hence for ALL sufficiently small eps>0 the full Haar spectral distribution (of the multiplier symbol) is EXACTLY
    measure{W<=eps}=measure(Z) + sqrt(eps) sum_(bad-side incidences) 1/sqrt(S).
If Z is empty the distribution is identically zero near energy 0; if Z has positive measure there is an atom of this mass; isolated witnesses instead have a square-root tail with zero atom. This is an exact measurable low-energy signature, not a claim about discrete eigenvalue counts of an infinite-dimensional multiplication operator.

For the initial segment v_i=i, i=1,...,n−1 with h=1/n (n>=3), Z consists precisely of unit nths by the usual equal gap argument on the n points 0,t,...,(n−1)t. At t=a/n with gcd(a,n)=1 exactly two speeds are active: u and n−u with u a≡1 mod n. On the two sides one of these enters danger. Their contributions to the coefficient are 1/u+1/(n−u); summing over units gives the exact law
    measure{W<=eps}=2 sqrt(eps) sum_(1<=u<n, gcd(u,n)=1) 1/u
for sufficiently small eps. The spectral nullspace remains trivial, even though the bottom is zero. This computes the local wall aperture in the actual frame surrogate, not a heuristic uncertainty product.

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). Peer bridge: [Gauss's whole-chamber min-plus law](https://github.com/eliottcassidy2000/each-problem/commit/3c8777d0763be848da840cdef8c29880078aab0a) keeps the exact active endpoint identity; here it selects the square sum of entrance slopes for the low-energy aperture. No global frame-degeneracy theorem or new proof of unrestricted LRC follows.
