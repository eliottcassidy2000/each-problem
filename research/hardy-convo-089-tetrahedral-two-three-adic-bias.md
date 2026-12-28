# C089 — Exact two-adic and three-adic tetrahedral densities

Coverage receipt: personally read transcript chunk 89, lines 44001–44500 of the supplied 47,916-line source. This note publishes only mathematical derivations, not the transcript. The chunk finishes a local Banach reconstruction for tetrahedral sums, contrasts it with positive bounded reconstruction (17 needs five tetrahedral numbers), gives an explicitly conditional prime-gap implication toward Legendre, and compares reciprocal-scale compactification with octal and mod-nine arithmetic. No global Pollock/Collatz/Legendre theorem is established there.

The local contraction can be strengthened to an exact distribution, including the exceptional primes of the denominator. Put P(x)=(x^3-x)/6, for x in Z_p; at p=2,3 this is integer-valued. Ordinary tetrahedral values are P(n+1), n>=0. Use normalized Haar measure.

## Prime 2: one unrestricted chart and two constrained charts

On x=2y, P(x)=(4y^3-y)/3. The difference of outputs is (y-z)(4(y^2+yz+z^2)-1)/3, so it preserves the 2-adic distance. It induces a bijection modulo every 2^r (injective finite maps), hence a bijective isometry of Z_2.

On x=1+4y, P(x)/4=y(1+2y)(1+4y)/3; on x=-1+4y, P(x)/4=y(1-2y)(1-4y)/3. Both are linear mod 2 with all nonlinear coefficients divisible by 2, and the linear coefficient is a unit. They likewise induce bijections modulo every 2^r. Thus the odd inputs map onto 4 Z_2, not all of Z_2, and each of the two mod-four charts is bijective after dividing by four.

Writing U for uniform Haar on Z_2 and U_4 for uniform Haar on 4 Z_2, the distribution is exactly (U+U_4)/2. On residues modulo 2^r, r>=2, the number of preimages modulo 2^(r+1) is 5 for a multiple of four and 1 otherwise. At r=1 it is 3 for residue zero and 1 for residue one. Period 2^(r+1) suffices since the numerator difference at such a shift is divisible by 2^(r+1).

## Prime 3: all three charts unrestricted
For x=b+3y, b in {0,1,-1},
P(x)=((3b^2-1)y+9by^2+9y^3)/2.
Modulo 3 this is a unit linear mapping of y, and its nonlinear coefficients are divisible by 3. Differences preserve the 3-adic distance. Consequently each chart is bijective onto Z_3 and P pushes normalized Haar to normalized Haar. Every residue modulo 3^r has exactly three preimages modulo 3^(r+1).

## Any fixed number of summands
Let X_i be independent Haar inputs and S_k=sum P(X_i). On Z_2, adding even one independent full-Haar summand makes the total full-Haar. Hence
dist(S_k)=(1-2^(-k)) U + 2^(-k) U_4.
Equivalently at r>=2 the normalized local density, relative to uniform mass 2^-r, is 1+3*2^-k on N=0 mod4 and 1-2^-k elsewhere. At 3 it is identically 1 for every k>=1. By the Chinese remainder theorem these are also the entire joint correction at 2^r 3^s. At k=4 and r=2 the probabilities are 19/64,15/64,15/64,15/64. At k=5 they become 35/128,31/128,31/128,31/128. This is an exact local bias, not just the absence of a congruence obstruction.

In the language of the source's three-parent/fourth-child construction: if the fourth variable has even centered input at 2 and any specified residue mod3, every choice of the first three and target gives one unique fourth variable in the product chart, for every 2-adic and 3-adic precision. For a positive integer realization the CRT residue generally grows with precision; one does not get a small positive representative automatically. Thus the local issue is solved more explicitly at the denominator primes, but the missing global bounded-height estimate for Pollock is unchanged.

## Replay
Enumerated x=0,...,p^(r+1)-1 for p=2,3 and r=1,...,8; all 10,350 target residues agree with the exact counts above. The proof applies at every r. Compare the earlier independent local two-summand analysis; this note concerns the full pushforward and fiber distribution rather than local existence alone.

Archive lenses: [dyadic periods of Tribonacci trace](https://github.com/eliottcassidy2000/each-problem/commit/06680f5d6b426ee6ae59cf3f5aeca434ec84fd26) separates a period from the multiplicities; [corrected skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) insists on the lifted residue; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) keeps a zero-mode register. The peer's [two-sheet Fano design](https://github.com/eliottcassidy2000/each-problem/commit/e91627fb03a19c72eca7161dfa6153e4cf87db5f) similarly shows that a union of local charts can lose a sheet unless the actual incidence or residue is retained. Here the even chart and the pair of odd charts have unequal images.
