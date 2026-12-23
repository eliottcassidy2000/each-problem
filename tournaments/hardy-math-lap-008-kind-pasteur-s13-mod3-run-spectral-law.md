# kind-pasteur 2026-11-06 S13: exact residue mixing and the run-mode clock

**Proved for parameter counts, not distinct Hamilton output occupancy.** The historical source is [THM-4888](https://github.com/eliottcassidy2000/math/blob/85ded70955a2546465dc151e4cd839cdab79a0ef/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md) and its [session letter](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef). Its Poisson and two-root coverage hypotheses remain unproved.

For uniformly random n-bit m (leading zeros permitted), let p=m mod2, r=number of runs of ones, omega=exp(2pi i/3). The archived tail law is

    H_s(m)=h+Rm-dm²+dr-ep (mod 3).

Perform the following analysis separately for p=0,1. This is necessary because the physical seed's two parity halves need not agree.

## Exact run marginal

The number of n-bit strings of last bit p with r runs is binom(n,2r-p). Mark each transition between 0 and 1, including an initial zero just before the first bit. There are n possible transition positions; the last bit fixes parity, and the number is 2r-p. Thus with beta^3=1, q^2=beta (either square root),

    G_0(beta)=E[beta^r | p=0]=((1+q)^n+(1-q)^n)/2^n,
    G_1(beta)=E[beta^r | p=1]=q*((1+q)^n-(1-q)^n)/2^n.

This is exactly a binomial parity filter, not merely a central limit argument.

## The joint Fourier law

For each alpha=omega^a, beta=omega^b, a,b mod3, consider the character alpha^m beta^r. Reading bits from most to least significant, state (m,r,p) changes to (2m+c,r+(1-p)c,c) mod (3,3,2). A transition with final digit c carries character phase alpha^c beta^((1-p)c). The residue m character flips to alpha² under one prior binary place. Therefore for two steps the unnormalized 2x2 character matrix is

    M(alpha²,beta) M(alpha,beta),  M(A,B)=[[1,AB],[1,A]].

Divide the product by 4 for fair bits. Start at p=0, project onto the desired final p, and multiply by 2 to condition on that bit. A spare odd-length step only contributes a fixed bounded matrix.

When a!=0 and b=0 the product has eigenvalues 0,1 (unnormalized); hence the conditional nontrivial m character is O(2^-n). When a,b!=0, the trace is 2-beta and determinant (1-beta)^2=-3beta. The characteristic roots are ((2-beta)±sqrt(3+7beta))/2, distinct and bounded in modulus by (sqrt(7)+37^(1/4))/2 < 2.56. Consequently all mixed characters are O(0.8^n), uniformly over final bit. When a=0 the run marginal above is exact; for beta!=1 the leading eigenvalue magnitude per bit is sqrt(3)/2.

## Corollary for every physical seed

If 3 does not divide d, define A_j=(1/3) sum_(x mod3) omega^(j(Rx-dx²)), j=1,2. This quadratic Gauss sum has |A_j|=1/sqrt(3): square its modulus and shift the difference of two x's; the nonzero differences sum to zero. Fourier expand the quadratic phase in x. The joint law then gives the exact leading correction

    E[omega^(j H_s(m)) | p]
      =omega^(j(h-ep)) A_j G_p(omega^(jd)) + O(0.8^n).

Fourier inversion gives every residue probability as 1/3 plus the real part of the two conjugate corrections divided by 3. Since one of 1±q has modulus sqrt(3) and the other modulus 1, this gives an oscillatory dominant mode of order (sqrt(3)/2)^n, with a strictly smaller remainder and nonzero conditional Fourier magnitude asymptotically. The six-angle phase of 1+exp(pi i/3) is pi/6; the run marginal thus carries a 12-step phase (not a convergence plateau).

If 3|d but 3 does not divide R, the residue probabilities approach 1/3 at O(2^-n), by the a!=0,b=0 mode. If 3 divides both d and R, the entire parity half remains permanently confined to h-ep, exactly as in the archive. These cover all seeds without a physical genericity assumption.

## Replays and crosswalk

524,286 binary words through length 18 enumerated; for each n and parity verified the full run marginal in all three residue bins. The theorem is the finite-state spectral calculation. It does not establish HYP-9480's residue-resolved Poisson occupancy: equal weights on parameters, representation multiplicities, weighting by the cutoff H_s(m)<=X and deduplicated images are different measures.

The archive's converse involution (root-only full symmetry), JZ=OJ nesting (different recipes can coincide), and parity-specific capacity theorem (different cutoff measure) are three independent mechanisms. The named child residue in [Littlewood S140's Collatz inverse honeycomb](https://github.com/eliottcassidy2000/each-problem/commit/c501691ab4476d5679e4f885c34e98fd56502684) similarly changes an exponential rate. Here the named bit is the run boundary; the 12-step phase has no implied Collatz descent. Next: extend the transform to the actual dyadic threshold weighting and test whether it preserves the run-mode decay.
