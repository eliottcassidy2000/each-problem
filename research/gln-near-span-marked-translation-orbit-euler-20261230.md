# Marked translation symmetry excludes crossing in an invariant near-span

Let N=2^k. The physical coordinates are (a,b,c,d) in (Z/N)^4. Let C(a,b,c,d)=1[a=c,b=d]. Let B be a bank with m members, bounded integer entries H, exact rational rank r and rational ε-near-span V.

The following uses the dimension inflation estimate directly, not tensor amplification. Put D=N^4. If Dε<1, then
dim V ≤ r[1+ log(D(mH+ε))/log(1/(Dε))].
Proof: center coefficients modulo integers and keep original bank vectors. All reduced integer near-generators are bounded by mH+ε and within sup norm ε of W=span_R B. Their independent columns have singular-value product ≥1 by Cauchy–Binet, and each singular value beyond rank r is ≤Dε by projection onto W. The first r are ≤D(mH+ε). This proves the estimate.

Let G≤(Z/N)^2 act by shifting the third and fourth physical coordinates independently. Assume W is invariant under G (the bank itself need not be invariant). Each coordinate permutation is an isometry for sup norm and preserves integer arrays, hence Near and V are G-invariant. If C∈V then every translate C_{u,v}=1[c=a+u,d=b+v] for (u,v)∈G belongs to V. The translates are nonzero and pairwise disjoint, so they are linearly independent over every field. Necessarily
|G| ≤ r[1+ log(D(mH+ε))/log(1/(Dε))].
This is independent of cut choice. For fixed C_0>4, ε=N^{-C_0}, m≤N^δ, H≤N^{2+6δ}, the bracket is bounded by a constant depending only on δ,C_0. Thus an invariant bank of rank ≤N^δ cannot build crossing whenever |G| grows faster than N^δ. A single full cyclic coordinate shift suffices for δ<1; two independent full shifts suffice for δ<2.

The closure version does not require the original W to be invariant: take B'={gF:g∈G,F∈B}. Every translate is still a thin Boolean square with unchanged bond dimensions, by reindexing the relevant physical input. If crossing is in original V, it is also in nearSpan of B'. Write r' for the rank of the G-orbit bank. Then
|G| ≤ r'[1+ log(D(|G|mH+ε))/log(1/(Dε))].
For full G=(Z/N)^2 this forces r'=Ω(N²) at polynomial precision, ruling out banks whose translation-orbit spans are subquadratic. This is an exact Fourier-band requirement: over C the commuting translations diagonalize; the original orbit-bank rank is the sum of the ranks of the projections of original W into the character spaces. In particular a single character with zero projection excludes crossing at sufficiently small ε (indeed translation-average dual relations may give an even simpler certificate for suitable characters).

This is stronger than counting the number of translated tensors but not a universal lower bound, because nothing proved here forces r' to be small. It contrasts with tensor amplification, whose sufficient error tolerance loses polynomial exponents as the number of factors grows (https://github.com/eliottcassidy2000/each-problem/commit/512c7a377886a195a8ab7b481a95d52ad117c4d0).

Archive lenses: the marked vertex boundary line in the tournament critical group (https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9); the separable Lucas/Mersenne returns (https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac); the finite Fourier-to-Ω profiles (https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The dimension bound uses the actual rational nearSpan and the literal translates of the physical target, not an unmarked scalar invariant.