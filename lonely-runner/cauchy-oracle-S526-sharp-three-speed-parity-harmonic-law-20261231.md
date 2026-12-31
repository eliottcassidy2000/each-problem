# S526: arbitrary-threshold two-character law and sharp odd-parity three-speed safe mass

Actual [S526 source](https://github.com/eliottcassidy2000/math/commit/0a20368e696005842e49ee47d7a4fc020d7b1fe8) derives the two-speed threshold 1/3 character identity and asks for a three-term resonance bound at n=4. The following exact Fourier calculation solves two of the three possible primitive parity patterns at n=4 with sharp positive constants.

## Pair law at every threshold 1/n
For A=a/g,B=b/g, g=gcd(a,b), let b_n(t)=1[||t||<1/n]. Then
```
∫ b_n(at)b_n(bt) dt
=4/n²+[B2({(A-B)/n})-B2({(A+B)/n})]/(AB)
```
where B2(x)=x²-x+1/6 and braces denote fractional part. Proof: Fourier coefficients c_k=sin(2pi k/n)/(pi k), c_0=2/n. The only resonances are (Bk,-Ak), k integer. The product sum is absolutely convergent (1/k²). Product-to-sum and the Fourier series B2(x)=pi^(-2)sum_{k>=1} cos(2pi kx)/k² give the formula. It recovers the archive's mod3 law and extends it to gcd-reduced arbitrary speeds. For m-fold products the formal resonance sum should be read as the limit of Fejer-truncated sums (bounded approximants converge away from finitely many boundary times); absolute convergence is not presumed.

## Exact n=4 signed moments
At threshold 1/4 put F_v(t)=+1 on the safe semicircle and -1 on the danger semicircle (endpoint values irrelevant to integrals). Its mean is zero. For reduced pair A,B above,
E F_a F_b = 0 if either A or B even,
and chi4(A)chi4(B)/(AB) otherwise,
where chi4 is +1 at residue1, -1 at residue3. This follows either from the pair law or from Fourier coefficients -2 sin(pi k/2)/(pi k), since only odd harmonics survive and sum_{k>0 odd}1/k²=pi²/8.
For three distinct speeds a,b,c, the safe mass is exactly
(1 + C_ab+C_ac+C_bc+T_abc)/8,
where C is the pair moment and T=E(F_a F_b F_c). Translation t->t+1/2 reverses exactly the odd-speed F's, so T=0 whenever an ODD number of speeds is odd. A primitive bank cannot have zero odds. Thus the cases one and three odd reduce completely to pair characters; only exactly two odd speeds can have a genuinely nonzero cubic resonance.

### One odd speed
Pair moments involving the odd speed and either even speed vanish. The remaining pair has moment >=-1/3: if reduced speeds both odd and distinct their product is at least 3, otherwise it vanishes. Hence safe mass >=(1-1/3)/8=1/12, and it is sharp, e.g. V={1,2,6}. Equality holds exactly when the two even speeds have reduced ratio 1:3.

### Three odd speeds
For any odd pair, chi4(A)chi4(B)=chi4(a)chi4(b), since dividing by the odd gcd twice cancels its character. Therefore among the three pair signs either all are positive, or exactly two are negative (one sign opposed to the other two). Each negative moment has magnitude at most 1/3; if its reduced product is not 3 the product is at least 7 (odd, congruent 3 mod4). If the two negative moments are not BOTH -1/3, their sum is >=-1/3-1/7=-10/21>-5/9. The third pair is positive. If both are -1/3 their pair ratios are 1:3 and with distinct speeds and a shared vertex this forces a triple in ratio 1:3:9, whose remaining positive moment is 1/9 (gcd reduction). Thus sum C >=-5/9, equality exactly at primitive {1,3,9}. It follows that the sharp safe mass is (1-5/9)/8=1/18. Both displayed equality examples checked by exact interval sweeps.

This both proves quantitative strict loneliness for one/three odd primitive triples and identifies the precise surviving harmonic burden: exactly two odds and one even. For this remaining case our [independent geometric center-grid classification S522o](https://github.com/eliottcassidy2000/each-problem/commit/58750871ef5a6fc06a17afbd99b59d769adf1776) already gives a complete elementary LRC proof; it does not turn that cubic resonance into an independent sharp positive mass bound. The archive's n>=4 "open" statement confuses failure of a method with the conjecture's small-order mathematical status.

Three archive lenses: [pair resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md), [signed clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). Compare Gauss's [CRT spectator lift proof](https://github.com/eliottcassidy2000/each-problem/commit/8ebb1e09cd5f7c17282158294dd612d46ac6b1b1) and the [exact two-odd obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6fe13583692fc962487012199438c7d69d681bbf); these preserve the phase sign that is lost on averaging. No unrestricted LRC proof.
