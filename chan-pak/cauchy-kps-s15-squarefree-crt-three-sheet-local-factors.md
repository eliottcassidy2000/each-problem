# KPS S15 extension: exact squarefree CRT local factors as a THREE-SHEET mixture

Rotation 71/5413, kind-pasteur 2026-11-07 S15. Historical [THM-4916](https://github.com/eliottcassidy2000/math/blob/d4bae35f728e9237e257283c4781617da50b7d89/01-canon/theorems/THM-4916-root-change-local-factor-identities-confinement-multipliers-product-family.md) proves the single-prime factor for two root changes, and numerically observes nonmultiplicativity at 15. Here is the exact joint law for every fixed odd SQUAREFREE modulus q, in the same letter-count limit. Height-weighted/census limits, prime-power lifts, and eventual coverage remain open.

For prime p|q and residue r put c_p(r)=p*[r=0 modp]-1. Define a single shared random variable X with distribution

    X=1 with probability 9/16,
    X=0 with probability 6/16,
    X=-1 with probability 1/16.

Then the local factor (q times the residue probability) is exactly

    L_q(r)= E product_(p|q) [1+c_p(r)((p-1)/p^3+X/p²)].      (1)

The entire failure of ordinary Euler multiplication at squarefree moduli is a shared THREE-SHEET clock. In particular for distinct odd primes p,l,

    L_(pl)(r)-L_p(r)L_l(r)=3 c_p(r)c_l(r)/(8 p² l²).

The covariance is positive if both prime residues have the same zero/nonzero type, negative otherwise. This is not an assumption of independent prime clocks: condition on X before multiplying.

## 1. Joint block mixing, including d=0 components

Use the source state (D,E,U,d), O=(D,0,2U,d), Z=(D-E+U,d,2U-d,d), J=(D-E+U,D-E,D+U,D). In an O/Z block, split a fixed squarefree modulus into q1=product of p with d nonzero, q0=product of p with d=0,U nonzero, and the frozen primes with d=U=0. These three are coprime. After fixing the first bit, frozen components are constant (source M3); on q0, E=0 and U advances deterministically by doubling, D gains u_current exactly on a Z. On q1, E is d times the most recent bit, and the source M1 uniform law applies to (D,U) for the unit d.

We need joint uniformity rather than separate marginal M1/M2. Fourier-transform the distribution in the ACTIVE D coordinates modulo q1*q0. Index its row vector by U modulo q1 and the shared last bit. U modulo q0 is a fixed phase determined only by length; this gives possibly phase-dependent matrices of row l1 norm at most one. For every nontrivial Fourier mode we exhibit two actual equally long paths from each starting named state with identical terminal U and last bit, but a genuinely different character phase. Their cancellation contracts row l1 norms by a uniform positive amount for fixed q after a bounded number of free letters.

Case 1: the character is nontrivial on q1. Steer U to d modulo q1 using a fixed k=ceil(log2 q1) bits (increase k by one if necessary), then append Z; this lands at (D,d,d,d) on q1. Let r0 be any positive multiple of ord_q(2). Compare O^r0 Z to Z^(r0+1). On q1 these both end with U=E=d; first changes D by d, second fixes D. On q0 their D increment is identical: 2^r0 U versus (2^(r0+1)-1)U, equal modulo q0. Thus the nontrivial q1 character on the unit d separates phases, independent of the q0 character.

Case 2: the character is trivial on q1 and nontrivial on q0. Compare an all-O block to one with q1 Z letters at positions 1+r0 i (zero-indexed), i=0,...,q1-1, with at least one initial and final O. All selected positions have the same power-of-two weight modulo q, so the binary accumulation that updates U on q1 changes by a multiple of q1 and the final E is equal. On q0 the D increment is q1 times 2U, a unit modulo q0 (q1 and q0 coprime), which separates every nontrivial q0 character. Changes to D on q1 are irrelevant for this mode.

Pad the shorter path construction at the end with common O letters to obtain one fixed block length b depending on q, uniform over seeds, modes and U-phase. The two compared words each have probability 2^-b. The absolute contraction per block is at least 2^(1-b)(1-cos(pi/q)); no independence assumption is made. Initial and terminal fixed bits can be set outside the middle mixing block. Fourier modes tend exponentially to zero uniformly. The zero-character marginal (U mod q1,last bit) is uniform asymptotically, since U=2^n U_initial-d*m where m ranges over all n-bit words and last bit prescribes m parity; 2 is a unit. On the final fixed bit this still gives uniform U modq1. Thus the active D variables and unit-part U become jointly uniform, with the common terminal parity and deterministic q0 U-phase explicitly retained. Local nonzero U phases do not affect the confinement events below.

## 2. Compute the common flags and the conditional product

For long first block d=1 at every prime; D1,U1 jointly uniform by the preceding law, E1=beta1 for common fair last bit beta1. Write gamma2 for first bit of second block, beta2 its last bit, gamma3 first bit of third block, with O=0,Z=1. In the limit all four are independent fair bits, and active residue variables have the conditional joint law just proved.

At each p the second block falls into the source's three cases:
- D1!=0: probability (p-1)/p; D2,U2 jointly uniform, E2=beta2 D1. Confinement D2=U2=0 has probability A_p=(p-1)/p³. Upon confinement the third block's final class is 0 unless beta2=1 and gamma3=0, when it is -D1 uniform nonzero.
- D1=0,U1!=0: cannot confine at the second change, final value uniform.
- D1=U1=0: probability 1/p². D2=-beta1(1-gamma2), U2=E2=0. It confines at second change iff alpha=1-beta1(1-gamma2)=1, and its final class is then 0.

Let beta=beta2(1-gamma3). Then alpha and beta are independent Bernoulli(3/4) and Bernoulli(1/4). Given these shared flags, the exact local conditional class factor is

    1+c_p(r) [(p-1)/p³ + (alpha-beta)/p²].

The block-mixing lemma and CRT independence of uniform ACTIVE coordinates give the product of conditional factors for all primes, since frozen variables and status transitions are primewise functions of the same explicitly conditioned flags. Thus X=alpha-beta gives (1). In particular E X=1/2 and Var X=3/8, yielding the original single-prime formula and the exact pair deviation. The composition average over block lengths has O_q(1/n) error because short blocks have O(n) placements and the conditional mixing errors decay geometrically in each free middle length; the nonzero deterministic phase does not enter the formula. Lower J budgets likewise have O(n) weight relative to O(n²). This is the same letter-count model as THM-4916.

## 3. Exact mod-15 reconciliation and research links

At q=15 the factors for residues divisible by both primes, by 3 only, by 5 only, or by neither are respectively

    5179/3375, 5357/4500, 3526/3375, 7441/9000.

Their ratios to the product of marginals are 1.0087650954, .9972077439, .9936592927, 1.0020199300, reproducing all four source numerical deviations. Exact rational evaluation independently recovers these values; no prime or census output is extrapolated. Three archive roots: S223's conditional block projector credited in source; S206's modular generating-loop contraction (https://github.com/eliottcassidy2000/each-problem/commit/b079d86bdb9405558032b8ec58c2a0c5a174ad20); S14's structural word-run chamber (https://github.com/eliottcassidy2000/each-problem/commit/0ba6044e22c1330615e487391af70d765ddcfc4f). Peer S91 [all-depth hidden sheet alias](https://github.com/eliottcassidy2000/each-problem/commit/00b44b78a12e280e522f600b3fca896f71d67832) has precisely the missing common latent variable in a different synthetic carrier. The #142 parity-lane gluing censuses similarly distinguish common physical marks from products of local marginal optima.

Next gate squareful q: nonunit positive valuations of d and U require extra filtration marks; no claim that this three-sheet description alone covers them or height-weighted actual integer counts. Chan–Pak unrestricted spectrum and two-root-change cutoff remain open.
