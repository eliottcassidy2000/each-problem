# Exact Rees carry independence at linear dyadic precision

This completes the low-register problem left in [the preceding high-bit carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/0c25e16f2c99817bb66b220011227716aa82fda5), answering [Lagrange's exact carry-slice question](https://github.com/eliottcassidy2000/each-problem/commit/0f9995092d4e89d9aa91edb1477d75a37966b748). An exact resonance of the joint endpoint/real-carry twist is itself a small-order character of the unreduced sum. The small-order part of Plasma's composition proof is robust to the tiny real perturbation left at the resonance. Thus the low-bit register can be removed **after summing profiles**.

Use the pinned [Plasma ballot-continuations and uniform-compositions proofs](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex). Uniform composition of m into k positive parts, κm<=k<=(1−κ)m, κ fixed. Write S=W_k/3^k, Q=floor(S), Y=[W_k]_(3^k). There exists b=b(κ)>0 such that for p<=bm and every fixed A,
```
TV((Y mod2^p,Q), U_p × Law(Q)) = O_(κ,A)(m^-A),
TV((W_k mod2^p,Q), U_p × Law(Q)) = O_(κ,A)(m^-A).
```
Here U_p is uniform on the dyadic residue bank and independent. Thus exact carry disclosure has o(1) mutual information with either residue at linear precision. This is average conditional TV over Q, not a uniform relative estimate for every exponentially rare carry slice. The W,Y joint law remains thin since W=Y+3^kQ.

## 1. Nonresonant joint twists

As in the preceding proof put P=2^p and use e(x)=exp(2pi i x). For every real t in a fixed polynomial range in m, approximate lt by integer a with 1<=l<=L and |lt-a|<=1/L, for a fixed L sufficiently large relative to the source usefulness threshold eta=4^-5. On any mixed pair the joint character e(h F_0/2^(m+p)+t S), after multiplying its right-swap phase by l, has phase congruent to
```
-mu_j(h')+(lt-a) Delta S+a/(3^i 2^s),   h'=lh+aP,
```
where Delta S is its change in S, |Delta S|<1. This identity and its sign convention were checked in the preceding high-bit proof. For h' nonzero the source useful pairs give a fixed contraction, because l<=L and the error is less than eta/4 in the source windows. The source frequency sum controls all such coefficients uniformly in polynomial t for p<=bm with b small enough, by injectivity h->h' within its cutoff. This estimate can be summed over profiles, then applied to the unconditional expectation at fixed k. We will do that, because the low-order W proof need not preserve the original pair profile.

## 2. Resonant twist equals a low-order W character plus a tiny real twist

At the exceptional mode h'=0, let H=h/P, delta=t+H=t-a/l. Then |delta|<=1/(lL) and H=-a/l. The source exact index relation for the least positive start x=u+1 and its actual endpoint Y is
```
F_0 = u - 2^m 3^(-k)Y mod 2^(m+p)
```
where the inverse of 3^k is read modulo the appropriate power of 2. Hence the full phase is congruent to
```
h F_0/2^(m+p)+tS
 = H u/2^m - h 3^(-k)Y/P + (-H+delta)S
 = -h 3^(-k)W_k/P + delta S + H(u/2^m-Y/3^k) mod1.
```
Here we used W_k=Y+3^k Q and S=Q+Y/3^k; the integer Q clears the modular inverse in the term h 3^(-k) 3^k Q/P. The last error is exponentially small uniformly in polynomial t: the normalized offset formula gives |u/2^m-Y/3^k|<=2^-m+2^-k. Thus the resonant coefficient differs by a superpolynomial error from
```
E e(b W_k/P + delta S),  b=-h 3^(-k) mod P.
```
The additive order q_0 of b modulo P divides l, since l h=-aP and 3 is a unit. If q_0=1, then h is a multiple of P; its endpoint-residue translation phase is constant on **all** residues, and cancels when comparing against a fully uniform residue. It need not be estimated. If q_0>=2, it is a bounded power of two, q_0<=l<=L. We now show the last expectation is superpolynomially small.

## 3. The source small-order W argument tolerates the residual real twist

Recall Plasma's small-order character proof for W_k: scan useful pair starts at h=-1, ell=1, reserve disjoint blocks of length 12, and within a reserved block use the first known change of the tested inverse digits to choose the pair after a short string of zeros. A successful block has a mixed order at this chosen pair, and exchanging it changes W_k by an odd integer. The source frequency-saving bound for h=-1 gives superpolynomial tails for having fewer than any fixed multiple of log m reserved blocks. The independent-letter success estimate (probability at least κ^12 before conditioning) then gives the same bound for having fewer than any fixed multiple of log m successful blocks. These facts and their conditional polynomial cost are proved in the small-order part of Plasma's uniform-compositions proof.

The successful-block swaps commute, preserve the scan and the total count and have equally likely orientations under the uniform composition law. Each changes just one ranked term of S by a real amount of magnitude <1, since the moved one changes precisely its own suffix length. For a W character of order q_0>=2 the odd integer change has phase distance at least 1/q_0 from an integer. The real twist delta S adds a phase of absolute magnitude <=|delta|<=1/(lL)<=1/(q_0 L). Thus every successful block still has phase distance at least 1/(2q_0), for L>=2. Averaging the two equiprobable orientations gives contraction at most cos(pi/(2q_0)) <= cos(pi/(2L))<1 even after the real twist. As in the source small-order proof, average over the successful-block count to obtain O_A(m^-A) for the twisted expectation, uniformly over q_0<=L and such delta. No original-pair-profile conditioning is necessary here: this argument uses the source's adaptive block-swap orbit and operates on the full fixed-count law.

Consequently every nonconstant endpoint-residue resonance is controlled. Only h with P|h survives as a potentially nondecaying mode, and those are removed by the uniform-residue projection.

## 4. Relative rectangle comparison and exact integer carry

For each residue r, employ the smooth arc of length 1/P for the source F_0 circle, translated by -3^-k r/P. All profiles with the given k have exactly the same translation (only J_m=k matters). We can therefore sum over profiles **before** estimating a resonant coefficient. This is the step that permits the adaptive small-order block swaps, which need not preserve the original profile.

As in the preceding theorem, smooth upper and lower arc indicators differ by expected O(P^-1 m^-A) from the original indicator after summing profiles, uniformly in translation, by the untwisted source estimate. A real complex twist has absolute value one, so replacing the true indicator by its upper smoothing incurs at most the same gap. Its Fourier coefficient is O(1/P); the relative tail is exponentially small for the smaller Fourier cutoff. For nonresonant h use the summed source bound from part 1. At each fixed t the resonance equation h'=0 has at most one solution h, and if P does not divide h use part 3. If P divides h its translation is constant across r, hence cancels upon subtracting the average over all r. Thus, after removing the constant and all exactly uniform modes,
```
sum_{r mod P} | E[1{Y mod P=r} e(tS)] - P^-1 E[e(tS)] |
       = O_A(m^-A)
```
uniformly in every fixed polynomial range of real t. The equality of phases across profiles is essential to this step; this does not assert the same conditional high precision jointly with the original full profile.

Finally use smooth approximations to the carry intervals S in [q,q+1) on a circle of period k+1, as in the preceding fixed-low-bit theorem. Since S mod1=Y/3^k and |Y/3^k-x/2^m|<=2^-k, the total actual mass within a polynomially shrinking distance of any integer is small by the source position theorem. The approximating test functions have polynomially many retained Fourier modes e(tS) with polynomial real t and polynomial l1 norms, and their sup-norm Fourier tail can be chosen superpolynomially small for the required fixed exponent. Sum the last displayed bound over these polynomially many modes and k<=m slices, increasing the source saving exponent. This proves joint TV to U_p times the actual carry law for Y. Given Q, adding 3^kQ mod P is a bijection, so it proves the corresponding result for W. Entropy continuity yields mutual information o(1) since the joint alphabet has log size O(m), and the TV is smaller than every inverse polynomial.

## Scope and relation to prior work

This exact-carry theorem is for the fixed-composition ensemble of the source. It does not make W,Y jointly independent: the carry determines their short integer difference, and their mutual information can still be large. It also does not prove a limiting carry distribution or a per-profile independence statement. The low-register bound is removed by a different source proof on the resonant modes, not by asserting no resonances.

Archive lenses: [endpoint protection](https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1) suggests analyzing the one exceptional phase rather than discarding it; [torus-band pairing](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f) motivates combining two characters before looking for cancellation; [clustering-frame failure of scalar invariants](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2816-from-klein-2026-07-24-klein-s423-re-reading-everyt.md) warns that the low-bit mode must be identified rather than bounded by the same formula as the nonresonant family. The mathematical inputs are the source's frequency-sum and successful-block estimates and elementary affine index arithmetic. No ordinary Collatz proof.
