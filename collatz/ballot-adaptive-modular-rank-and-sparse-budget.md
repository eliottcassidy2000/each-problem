# Rank-priced dense modular and sparse old queries in one ballot transcript

This strengthens [Lagrange's dense modular question theorem](https://github.com/eliottcassidy2000/each-problem/commit/892a1e12cdb1ad97fe6eeedc464f0329454c1c9c) and combines it with the [sparse learned-order budget](https://github.com/eliottcassidy2000/each-problem/commit/792b7c6d76f059e1f46ff3fb9ad73c129302beec). The resource for dense equations is their group-image size, not their number. Arbitrary redundancy is free, and sparse raw disclosures may be interleaved with dense constraints.

Fix a common modulus Q>=2 (different fixed moduli dividing Q are allowed). In the original Plasma profile setup let d_p be the number of hidden mixed orders in profile p, represented as a vector z of 0/1 values. The examiner can adaptively read (i) original fresh bits at total budget B=floor(b_Q m); (ii) exact old prefix counts or individual mixed orders; (iii) arbitrary dense linear modular equations c·z mod Q. For each completed branch collect the linear coefficient rows into a matrix C over Z/Q, and write I(C)=|im(C:(Z/Q)^{d_p}->(Z/Q)^s)|. This uses the full ambient residue group, not just the attained binary outcomes. Suppose on every genuine branch K newly unexposed mixed orders are read and the dense system satisfies
```
I(C) psi_Q^(-K) <= m^D
```
for fixed D, where psi_Q<1 is the uniform exchange contraction for modulus Q. Then the joint conditional profile and transcript law has TV O_(H,D,Q)(m^-H/Pr(A)) from the same truthful-old-word independent-fresh-stream hybrid. The statement allows any finite number of queries under this resource bound. For prime Q, I(C)=Q^rank(C), so dependent modular questions are free; for composite Q, I(C) is the product of the nonzero image invariant factors of C over Z/Q and may be computed by Smith form. More generally a branchwise uniform bound L on I(C)psi_Q^(-K) replaces the prefactor by L times a superpolynomial error. No new clock or unrestricted arbitrary Boolean queries are implied.

## Proof

Fix a profile p and examiner seed. For a leaf, write A_R for the original count event A intersected with the K revealed old-order restrictions. Let C z=y encode its dense responses (subtract any known affine term). For a genuine leaf this system is consistent over the ambient group. Put G=im C. Character orthogonality on G expresses the dense event as
```
1{Cz=y}=|G|^-1 sum_{chi in G^} overline(chi(y)) chi(Cz).
```
If y is not in G the event is empty. The absolute sum of character coefficients is exactly one. Since each chi∘C is a character on (Z/Q)^d_p, every resulting twist is product of individual factors exp(2 pi i u_s z_s/Q). No independence of the dense responses themselves is assumed.

As in [Lagrange's proof](https://github.com/eliottcassidy2000/each-problem/commit/892a1e12cdb1ad97fe6eeedc464f0329454c1c9c), any original useful phase at Qh remains separated from integers after an arbitrary character twist at h: ||Q mu_s(h)|| <= Q ||mu_s(h)+u_s/Q||. Thus the original safe mixed useful pairs at frequency Qh still contribute contraction at most psi_Q, except for the K orders which are individually exposed. Conditional on p and the individual restrictions A_R, those other orders retain their original independent product biases. For the refined old event A_R intersect {Cz=y}, its characteristic mass at nonzero h is therefore bounded by
```
Pr(A_R,p) psi_Q^(-K) psi_Q^M(p,Qh,ell).
```
The exponent M is the original safe/mixed/useful count measured relative to A, not the dense events, so the source frequency-sum proposition applies. The Fourier smoothing error is bounded by the same old-event mass Pr(A_R,p) (and can be multiplied by psi_Q^-K if convenient). The zero-frequency term, in contrast, is exactly the actual restrictive old-event mass.

It remains to sum over adaptive leaves of fresh fair mass w=2^(-ell-j). Use a third, fictitious experiment solely as an accounting device. Given p, sample the actual old word under A and independently sample a uniform dummy residue vector V in (Z/Q)^d_p. Answer all individual-order and prefix-count questions from the actual old word, dense questions from V, and fresh questions from independent fair streams. A fixed leaf now has full mass
```
w Pr(A_R,p)/I(C)
```
because the specified responses to the dense equations are satisfied by exactly 1/I(C) of V. The coefficient rows may be chosen adaptively: once a leaf is fixed they are fixed, so the formula is exact. Dense answers in this dummy experiment need not be logically consistent with the individually exposed real orders; such spurious paths only increase the total mass available for the upper bound. In particular summing the dummy masses of genuine leaves gives <=Pr(A,p), even if the dummy policy would make additional inconsistent choices. One may abort the dummy when necessary without affecting any genuine leaf.

Consequently
```
sum_genuine leaves w Pr(A_R,p) psi_Q^(-K)
 <= L Pr(A,p)
```
where L is the branchwise bound on I(C)psi_Q^-K. This retains both the true sparse-old-event mass and the dense image cost. As in the preceding papers the source rectangle Fourier reduction bounds each leaf error by w times its characteristic bound, times a profile factor depending only on the original A, original profile and allowed ell,h; choose b_Q small enough that Qh lies inside the source cutoff. Summing the profile factors and all ell costs a superpolynomial error by Plasma's frequency-sum proposition at contraction psi_Q. Thus the joint preconditioning error is at most L times a superpolynomial error. For L<=m^D absorb D into the chosen source exponent, and divide by Pr(A) for the stated conditional TV. Leaves whose old event is impossible have zero actual/hybrid mass and need not be included. Averaging a shared examiner seed preserves the proof.

An equivalent operational tariff: each new linear equation charges log of the ratio of new to old image cardinality (zero when redundant), and each newly exposed mixed orientation charges ln(1/psi_Q). Dense queries over any fixed family of moduli are folded into Q by multiplying rows and answers by Q/q. An arbitrary number of dependent equations may be asked, even if the choices depend on past fresh answers. The bound does not require an unqueried contiguous interval; the old total entropy may still be large. Arbitrary nonlinear Boolean answers remain excluded, since one could ask for a real future bit directly.

Archive lenses: [partial bit machine](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7) suggests charging new precision rather than repeated reads; [complement-even spectral handle](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c) separates visible linear modes from redundant ones; [additive signed Fourier cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2202-from-opus-2026-07-13-opus-s266-proving-the-additiv.md) motivates summing character contributions with their correct support. These are analogies, not claims for ordinary Collatz or proof inputs.
