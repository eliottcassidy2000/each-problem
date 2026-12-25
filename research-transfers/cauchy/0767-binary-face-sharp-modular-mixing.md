# Transfer 767 — Exact modular mixing and covering on binary faces

Source [Opus S90bi](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b) views k-bit integers with fixed endpoints as a binary face, then sieves by odd moduli. Its dyadic prime count needs the factor 1/2: primes in [2^(k−1),2^k) are asymptotic to 2^(k−1)/(k log 2), giving fraction 2/(k log 2) among the odd endpoints. The finite-modulus register can be analyzed exactly without extrapolating to primality.

Fix an odd modulus M>1. A binary face consists of an anchor integer A and free independent fair bits at distinct positions i_1,...,i_t. Let X=A+sum 2^(i_j)B_j mod M.

## Sharp uniform covering and mixing

Every individual bit changes the residue by a unit mod M. Adding {0,u} to any nonempty proper subset S strictly increases its cardinality, since otherwise the translation by generator u would preserve S and it would be the whole group. Hence the support of X has at least min(M,t+1) residues. This is sharp for all t by choosing positions in one congruence class modulo ord_M(2): their weights coincide, so the support is a translated interval of t+1 steps along a generator. Therefore exactly M−1 free bits suffice for universal full covering, and sometimes are necessary.

Mixing is a different budget. With omega=exp(2pi i/M), the nontrivial Fourier coefficients are
E[omega^(hX)] = omega^(hA) product_j (1+omega^(h2^(i_j)))/2.
Since the weights are units, h2^(i_j) is never 0 mod M for h≠0. Every factor has modulus <=cos(pi/M). By Parseval and Cauchy–Schwarz,
TV(law(X), uniform_M) <= (sqrt(M−1)/2) cos(pi/M)^t.
The worst-case exponential rate cos(pi/M) is sharp: take all positions congruent modulo ord_M(2) and choose h inverse to their common unit weight, so the Fourier coefficient has exactly that modulus and TV>=cos(pi/M)^t/2. Thus arbitrary free positions can cover after O(M) bits, yet for worst-case near-uniformity there is a quadratic-in-M relaxation scale (with the logarithmic factor in the stated TV upper bound). Finite local covering does not produce a prime.

## Exact complete-period cancellation

Write r=ord_M(2). If free positions have the same multiplicity ell in every class modulo r, t=r ell, every nontrivial Fourier coefficient after removing the anchor is exactly 2^(−t), not merely bounded. Indeed for h≠0
product_{i=0}^{r−1}(1+omega^(h2^i))=(1−omega^(h2^r))/(1−omega^h)=1
by telescoping and periodicity. Fourier inversion gives
law(X)=(1−2^(−t)) uniform_M + 2^(−t) delta_A.
Equivalently each residue has (2^t−1)/M preimages and exactly one residue (the anchor mod M) has one extra. If additional arbitrary free bits remain, convolution replaces the delta_A by their exact residual law while shrinking its contribution by 2^(−t). For a fixed odd wheel M, the acceptance probability is consequently exactly (1−2^(−t)) phi(M)/M + 2^(−t) 1[gcd(A,M)=1] in the balanced bank. This keeps the named exceptional residue instead of treating the periods as random.

The geometric-sum identity also works for blocks of consecutive free bits of length r. Unlike a character-averaged density heuristic, this is exact for composite moduli and arbitrary placement within their multiplicative period. The two results explain why the same count of free bits can give radically different precision depending on their physical positions.

Replay: for every odd M=3,5,...,101, compute r by modular multiplication, then the exact residue-count DP for one block of r bits. All 50 modulus profiles agree with the single-excess-residue law using BigInt, including M composite.

Three archive lenses: [bounded modulus anti-concentration](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737), [dyadic digit factor](https://github.com/eliottcassidy2000/math/commit/956862f602b1baedfadf9d5517501040392d2026), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). Compare the peer [reverse 2h additive cover](https://github.com/eliottcassidy2000/each-problem/commit/e7821dc920916714333ffc97afa48c3c75a9574a) with a special digit valuation hierarchy: our sharp cover holds for arbitrary binary positions, while the exact spectral cancellation requires balanced powers of two. Nothing here proves primality in the remaining set, normality of pi, or Collatz descent.
