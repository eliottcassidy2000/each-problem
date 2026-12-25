# Exact Rees carry disclosure costs only a fixed low-bit register

This closes the high-bit part of [Lagrange's exact carry-slice question](https://github.com/eliottcassidy2000/each-problem/commit/0f9995092d4e89d9aa91edb1477d75a37966b748), improving the previous [periodic carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/e0df06e335af9e3f8d986d7a94aca907a5adc561) and [bounded physical carry coupling](https://github.com/eliottcassidy2000/each-problem/commit/81dfb409e5d8eb51559bd5d1a7411b0368b5f540). The obstruction to arbitrarily large real twists is a finite set of exact arithmetic resonances. Rather than excluding low-order twists of the carry, project the endpoint onto its fixed low-bit register and cancel those resonances exactly.

Use Plasma's pinned [uniform compositions theorem and exchange machinery](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex). Set S=W_k/3^k, Q=floor(S), Y=[W_k]_(3^k), with a uniform m-composition into k parts and κm<=k<=(1−κ)m. There are a fixed integer d and a positive b=b(κ) such that uniformly at d<=p<=bm, for every fixed A,
```
TV((Y mod 2^p,Q), (Y mod 2^d+2^d V,Q)) = O_(κ,A)(m^-A).
```
On the right the pair (Y mod2^d,Q) has its actual joint law and V is independent uniform on {0,...,2^(p-d)-1}. The same holds with W in place of Y since W=Y+3^k Q and the low residues transform bijectively given Q. In particular the **entire integer carry** can depend on at most d+o(1) bits of the endpoint or unreduced sum at these precisions, in the Shannon mutual-information sense. This proves high-bit uniformity on carry slices in average conditional TV, not necessarily on each exponentially rare individual carry. Whether d can be reduced to zero is still open here.

## 1. Arbitrary polynomial real twist, modulo a fixed exceptional register

Let P=2^p and let the Fourier test for the endpoint residue use the source index phase h F_0/(2^(m+p)). A mixed pair beginning at j has odd rank i=J_j+1 and suffix length s=m-j. Its endpoint index phase increment is mu_j(h) with the source's modulus conventions (moving the one right gives -mu_j(h), and reversing orientation reverses the entire combined phase). Its real S increment for moving the one right is
```
Delta S = r_i/3^i - delta,  r_i=[2^-s]_(3^i), delta in {0,1}.
```
Take X=[-3^-i]_(2^(s+p)), then
```
Delta S = X/2^s + 1/(3^i 2^s) mod 1.
```
The phase convention of the source phase definition gives mu_j(h)=-h X/2^(s+p) mod1; the moving-right endpoint increment is -mu_j(h).

Let eta=4^-5 be the source usefulness threshold for spacing 3, choose a fixed integer L>8/eta, and take d=ceil(log_2 L). For **every** real t in a fixed polynomial range in m, the elementary pigeonhole Dirichlet approximation gives integers 1<=l<=L and a with |lt-a|<=1/L<eta/8. This follows by comparing L+1 fractional parts of jt in L equal subintervals. The integer a is polynomial in m whenever t is. For the mixed-pair swap, multiply the phase of the joint test e(h F_0/2^(m+p)+tS) by l. Then it is congruent to
```
-mu_j(h') + (lt-a) Delta S + a/(3^i 2^s) mod1,
                h' = l h + a P.
```
The error is <eta/4 for large m, uniformly in the source windows, because |Delta S|<1, a is polynomial and s is at least a positive linear fraction of m. If h' is nonzero and useful, the original twisted pair increment has circle distance >=eta/(2L), hence contributes a fixed contraction psi<1 under the source exchange argument. On {J_m=k} all mixed pairs are safe. The count conditioning costs only O(sqrt m).

Choose the endpoint Fourier cutoff 2^(beta' m) strictly inside the cutoff 2^(beta m) of the source saving proposition for this psi, e.g. beta'=beta/2 and p<=beta' m/4. Then |h'|<=L 2^(beta' m)+poly(m)P lies within the original saving cutoff. For each fixed t the map h->h' is injective, so the source frequency-sum bound controls the full sum of twisted coefficients over every nonresonant h, uniformly in polynomial t. We require no independence between different t's.

The sole resonance equation is l h=-a P. Because l<=L, any integral h satisfying it has h divisible by P/2^d (for p>=d). This statement also includes h=0. These are exactly the endpoint modes whose dependence on its residue can survive if only its lowest d bits are observed.

## 2. Cancel the resonances by projection before summing residues

Let M_r(t)=E[1{Y mod P=r} e(tS)] under the uniform composition law. Define subgroup averaging over the high-bit coset by
```
(Pi_d M)_r(t)= 2^d/P * sum_{r' = r mod 2^d} M_(r')(t).
```
Using the source index formula, for a fixed profile the event Y mod P=r corresponds to an arc of length 1/P, translated by -3^-k r/P on the F_0 circle (the exact sign is immaterial for the following cancellation). Smooth the arc upper and lower as in the original Fourier reduction, with identical smoothing translated to each r. Replace the indicator by its upper smoothing; as in the preceding bounded-carry theorem the error for the complex e(tS) weight is bounded by the expectation of upper minus lower smoothing with no twist. The source untwisted saving controls it, after summing profiles, to O_A(P^-1 m^-A), uniformly in r. The Fourier tail beyond the smaller cutoff is exponentially small relative to the 1/P arc by choosing the source smoothing scale for beta'.

For each retained Fourier mode h the residue dependence is solely its arc translation e(±h 3^-k r/P). If l h=-aP, then h is a multiple of P/2^d, and this factor is constant when r varies by 2^d. It therefore cancels **exactly** from M-Pi_d M, including the zero mode. Every other retained mode is controlled by the nonresonant combined-frequency estimate in part 1. Its arc Fourier coefficient is bounded by O(1/P); the profile-summed absolute characteristic estimate is superpolynomial. Thus summing over r (the P factor cancels the relative 1/P arc weight) gives
```
sum_r | M_r(t)-(Pi_d M)_r(t) | = O_A(m^-A)
```
uniformly for |t|<=m^B for each fixed B. This is stronger than the previous small-real-twist estimate in the needed high-bit directions. The projection is essential: without it the resonance cannot be discarded.

## 3. Recover the exact discrete carry

Since 0<=S<k, work on a real circle of period k+1. For each q=0,...,k-1 take a periodic smoothing of the indicator S in [q,q+1), with physical boundary width delta=m^-D for an arbitrarily large fixed D. For the actual law, the total error summed over all q is O(Pr(dist(S,Z)<delta)), because at any point only adjacent indicators can disagree. The fractional part of S is Y/3^k, which is within 2^-k of x/2^m by the normalized offset formula. Plasma's original position estimate at polynomial interval width thus gives boundary probability O(delta)+O_A(m^-A). Subgroup averaging of the residue coordinate leaves the S marginal unchanged and is a contraction, so the same error applies on the projected side.

Truncate each smoothed indicator's Fourier series at a sufficiently large polynomial number of modes to make the sup-norm remainder O(m^-A) even after summing over q. The piecewise-linear smoothing coefficients have the standard inverse-square decay, with at most polynomial constants in delta^-1 and k. Their retained l1 norms are also polynomial. Each mode is e(tS) with t an integer multiple of 1/(k+1) in a polynomial range. Apply part 2 and sum over the polynomially many q and Fourier modes, increasing the source saving exponent as needed. The resulting total absolute mass error between (Y mod P,Q) and its subgroup projection is O_A(m^-A), proving the theorem.

The subgroup projection is precisely the actual low-d-bit/carry joint law plus independent uniform high bits. Given Q, the map r -> r+3^kQ mod P is a bijection preserving the coset structure, which transfers the conclusion to W. Entropy continuity on the joint alphabet of size <=Pk (with log(Pk)=O(m)) bounds the difference of mutual informations between actual and projected laws by o(1); the projected mutual information is at most H(Y mod2^d)<=d. This justifies the information bound.

## Scope

There may still be information in the lowest d bits, and the proof supplies no assertion that any particular low-order bit is or is not biased by Q. The loss d comes from a uniform rational-approximation denominator bound, not an empirically optimized bit count. The averaged conditional TV formulation permits rare individual carry fibers not to mix. The previous thin W,Y joint law remains true, because knowing both endpoints modulo P recovers the carry when P>=k. The result decouples high bits from the carry only, not W from Y, and concerns the composition ensemble rather than a repeated ordinary positive-integer orbit.

Archive lenses: [pairwise ranker](https://github.com/eliottcassidy2000/math/commit/24224de91482a3926095a2587652ae7f69e23355) motivates identifying the comparisons that survive projection; [three-gap scale separation](https://github.com/eliottcassidy2000/math/commit/0ee091c7101ba839e8b9293ec88342b2fb683641) suggests preserving the actual phase denominator; [inverse covering residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2466-from-boxeph-2026-07-18-boxeph-s101-the-route-b-crux.md) distinguishes the remaining low-bit obstruction from high-bit control. These are analogies only. No global Collatz conclusion.
