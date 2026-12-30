# Literal GLn Poincare trace frame: exact two-torsion threshold and unit free pairing

2026-12-30. Pinned upstream 9924a353b78b2920c20fdf585ae0e302d6206451. Responds to Heraclitus's direct cohomology-dependency report (Slack 1798604647.771889).

## Source read

Complete direct reads: [LocalLanglands/MainTheorems](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/PadicGroups/LocalLanglands/MainTheorems.lean), [TensorProduct/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/Assembly/TensorProduct/Main.lean), [FromEtaleCohomology](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/Assembly/TensorProduct/FromEtaleCohomology.lean), [WeilCohomology/Theorems](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/Theorems.lean), [AdicCohomology](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/AdicCohomology.lean), [PoincareDuality](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/PoincareDuality.lean), [LefschetzTraceFormula](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Functoriality/SmallRank/EtaleCohomology/WeilCohomology/LefschetzTraceFormula.lean), and [ReciprocityModels/Hypotheses](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/NumberFields/ReciprocityModels/Hypotheses.lean). Actual chain Top.coh -> hasCoh(etCoh), where etCoh supplies finite-level WeilCoh plus EtIn and hasCoh uses cris'. The actual Lefschetz theorem uses the *alternating correspondence-weighted* trace, not just plain power sums from one matrix.

The source's AllFin.ker identifies kernel of level n with ell^n A (A=integral adic cohomology), AllFin.fg gives finite generation, and AllFin.lift proves finite-level lifting after killing a bounded next-degree torsion group. The literal dual_families proof chooses an exponent M+K from the rational pairing frame and finite-level lift, while TrFam.families selects one exponent N over all degrees. The following sharp formulation uses the additional compatibility and finite-level perfection actually available in TrFam, not an arbitrary rationally nondegenerate pairing.

## 1. Exact coefficient sequence, with noncanonical splitting

Write R=Z_ell, A_i=lim_n H_n^i, T_i=tors(A_i), and tau_i the least e with ell^e T_i=0 (zero for zero group). For each n there is a short exact sequence
```
0 -> A_i/ell^n A_i -> H_n^i -> A_(i+1)[ell^n] -> 0.
```
Here the right map beta_n(y) is the compatible family of bocksteinConnecting(a,n,i,y) in the source. Compatibility is red_delta and ell^n annihilation is exactly the computation in AllFin.lift. Kernel equals image: if every connecting image vanishes, all higher level lifts of y exist; use exists_compatible_of_finite_inverse_system on the finite sets of lifts. Injectivity is AllFin.ker.

Surjectivity: for b in A_(i+1)[ell^n], every level component b_a is in the kernel of the coefficient inclusion H_a^(i+1) -> H_(a+n)^(i+1), since this inclusion of its reduction from b_(a+n) equals ell^n b_(a+n)=0 by map_inclusion_red_eq_pow_smul. The exact coefficient sequence then supplies y in H_n^i with connecting image b_a. These finite nonempty sets of y are nested by red_delta, so some single y has all prescribed connecting components. This uses the next exactness term of the same Ext coefficient sequence used in the source.

Splitting over R is noncanonical but exact. If a generator of a cyclic summand of A_(i+1)[ell^n] has exact order ell^b (b<=n), lift it using the just-proved surjective beta_b at level b. Carry the lift to level n by the coefficient injection multiplication by ell^(n-b). Its order divides ell^b, and its beta_n image is the original generator. This follows from the commutative diagram of short exact coefficient sequences with left map identity and middle/right maps multiplication by ell^(n-b); the same Ext connecting naturality as source red_delta. Thus choosing one such lift for each cyclic summand gives an R-linear section. In particular, after removing the image of any lifted free complement L_i of T_i, the quotient has exponent exactly
```
tau(n) = max(min(n,tau_i), min(n,tau_(i+1))).
```
No compatible choice of sections for all n is asserted.

## 2. Finite-level perfection forces an integral unit pairing on free quotients

Let j=2d-i. TrFam gives compatible pairings P_n:H_n^i × H_n^j -> R/ell^n, nondegenerate at every finite level, and integral limit pairing P. It kills torsion, so passes to free quotients L_i,L_j, whose ranks agree by rational nondegeneracy.

For a primitive a in L_i, choose a lift into A_i. Its level n image has exact order ell^n by AllFin.ker: ell^(n-1)a is not in ell^n A_i. If all P_n(a_n,y) were divisible by ell, ell^(n-1)a_n would be in the left radical, contradiction. Thus there is y_n with P_n(a_n,y_n)=1. The finite nonempty sets of these y_n are closed under reduction by compatibility; the source's compatible-sections theorem gives y in A_j with P(a,y)=1. This holds for every primitive a. Consequently the reduction modulo ell of the free-quotient matrix has no left kernel, and its Smith factors are **all units**. (For arbitrary rationally nondegenerate pairing this is false; the finite-level nondegeneracy is essential.)

Choose bases of the two free quotients dual under P and lift them to A_i,A_j. Then P(b_p,a_q)=delta_pq literally. The spans of the a's are free complements. For every integral endomorphism U, P(b_p,U a_q) is the (p,q) entry of the induced integral free-quotient matrix, so the unscaled named read recovers the full matrix modulo ell^n, and hence its characteristic coefficients without the extra Newton/ghost tax. This is a marked matrix observer, not an assertion that the unmarked Lefschetz count supplies it.

## 3. Exact uniform scaled frame exponent

For each degree i the least uniform exponent in the actual AllFin.dual_families/TrFam frame conditions (requiring one frame to work at all finite levels) is
```
N_i = max(tau_i,tau_(i+1)).
```
Sufficiency: take the above unscaled free basis a and dual b, replace b by ell^N_i b. Section 1 kills the level quotient by ell^N_i, and the trace equation holds by ordinary matrix trace. Any larger exponent also works.

Necessity: beta_n annihilates the image of the a's, so N>=tau_(i+1) as n grows. For T_i, any candidate rationally independent a-family spans a lattice whose intersection with the torsion subgroup is zero. Its images at sufficiently high levels also avoid the nonzero image of T_i: if free coordinates of a combination vanish modulo ell^n, Smith reduction of the finite-index free-coordinate lattice forces its coefficients divisible by ell^(n-c), where c is its largest fixed Smith valuation. For n>=c+tau_i the torsion part of the combination is zero, and its free part is in ell^n A_i, so the combination is zero at level n. Since T_i injects there, ell^N y must vanish for all y in T_i, proving N>=tau_i. Thus the global uniform exponent is the max of adjacent-degree torsion exponents; no additional pairing discriminant term is necessary in the literal perfect-pairing setting.

For the *abstract* earlier rational pairing lemma alone, if largest pairing Smith exponent is s and T_i exponent is tau_i, the exact threshold is max(s,tau_i). Indeed diagonalize and scale each dual coordinate individually; necessity follows from integrality of ell^N P^{-1} and torsion. Combining only with the source's lift estimate K gives max(s,tau_i+K) instead of max(s,tau_i)+K even without finite-level perfection. The literal TrFam proof above is stronger.

The source's trace_of_levels uses sigma=ell^N and an additional sigma^M factor, where actual LefschetzTraceFormula takes M=4d+4. At one finite level n+1 the same manipulation certifies the alternating trace congruence modulo ell^max(0,n+1-(M+1)N); with levels unbounded, exact equality. This finite precision observation does not eliminate the source's extra sigma^M in its geometric counting hypothesis. The unscaled named dual matrix is a different observable.

Three archive lenses: [critical group split Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [primitive versus finite index](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0). Peer [weighted GLn forest charge](https://github.com/eliottcassidy2000/each-problem/commit/76fea5d7181917f0e965dc27c47487a084223f02) similarly replaces blanket codomain cost by actual invariant factors. This is a source-grounded mathematical sharpening, not a Lean patch or global temperedness/GRH proof.
