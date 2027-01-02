# S98 transfer: exact conditional unit-atlas moments and concentration

Source: [archive S98](https://github.com/eliottcassidy2000/math/commit/573856801228cc1116ba8da9fa4ca3d607b0a50b) and complete [script](https://github.com/eliottcassidy2000/math/blob/573856801228cc1116ba8da9fa4ca3d607b0a50b/04-computation/lrc14_residue_basis_character_sum_codex_s98.py). The finite denominator killer remains correct. The source compares a deterministic unit count with a heuristic main term; here is an exact probability model and a rigorous variance bound, not a deterministic global atlas.

Let G=(Z/D)*, m=|G|, A={u in G:14 min(u,D-u)>=D}, a=|A|, C(g)=|A intersect gA|. Independently choose each of r speed residues uniformly from G, allowing repeats. Let N count safe unit numerators. Then

 E N=m(a/m)^r, E N²=m sum_g (C(g)/m)^r.
 
For one marked numerator, multiplication is a bijection of G. For two numerator values x,y, a speed is good at both exactly when it lies in the intersection, whose size is C(y/x). Each ratio occurs m times. In particular sum C=a², and Cauchy-Schwarz gives P(N>0)>=m a^(2r)/(m^r sum C(g)^r). These formulae work for composite D without cyclicity. For a speed of fixed gcd d with D, its reduction in (Z/(D/d))* replaces the single-speed factors by that quotient's A and C, respectively; reduction from G is surjective with equal fibers, and independent labelled speeds multiply their factors. A divisible speed gives zero.

## Prime-modulus concentration
For a prime p, write alpha=a/m, normalized multiplicative Fourier coefficient fhat(chi)=m^(-1)sum_{x in A} conjugate chi(x). The normalized correlation C(g)/m has Fourier coefficients |fhat(chi)|². Hence its variance over g is sum_{chi!=1}|fhat(chi)|^4. For every nontrivial chi, extend chi by zero at 0 and expand the indicator of the contiguous safe interval [ceil(p/14),floor(13p/14)] in additive characters. The nonzero character Gauss sums have modulus sqrt(p): squaring and changing variables u=tv gives p by orthogonality. The normalized interval Fourier coefficients satisfy |hat 1_A(h)|<=min(a/p,1/(2 min(h,p-h))) by the geometric sum and sin lower bound. Therefore |fhat(chi)|=O(log(p)/sqrt(p)), uniformly. Parseval gives sum |fhat(chi)|²=alpha. Thus var_g(C(g)/m)=O(log²(p)/p).

Taylor's theorem on [0,1] bounds x^r - alpha^(2r) - r alpha^(2r-2)(x-alpha²) above by r(r-1)(x-alpha²)²/2 for integral r>=2. Since E_g(C/m)=alpha², Var(N)/m²=O_r(log²(p)/p). Chebyshev and alpha->6/7 imply P(N=0)=O_r(log²(p)/p). This controls the random model at fixed r, not a fixed physical row.

## Exact CRT conditioning
Fix arbitrary speed residue data mod L=lcm(2,...,14), including a covering pattern. Sample each speed independently modulo L*prod p_j conditional on that marked pattern and nonzero residues modulo the distinct primes p_j>14. Then columns modulo the p_j are independent uniform unit vectors, by CRT. Hence the failure of every prime atlas member is the product of their separate failure probabilities; it is bounded by the product of the one-modulus second-moment bounds. This holds also for a mixture of fixed covering patterns; no independence claim for the archive's bounded-integer random algorithm or the overlapping D=21. Any CRT class admits distinct positive representatives.

## Replay
9784 exact exhaustive moment/first-correlation tests: D=2..100, all r=1..3 labelled unit rows for D<=17, compare exact integer totals sum N=m*a^r and sum N²=m*sum C^r against direct numerator loops. For r=13 exact Cauchy lower bounds evaluated from the same integer formula:
D=21, phi=12, a=10, probability >= 0.439872141
D=41, phi=40, a=36, probability >= 0.903279902
D=83, phi=82, a=72, probability >= 0.915823089
D=89, phi=88, a=76, probability >= 0.880097658
For independent 83/89 columns, the failure bound is at most 0.010093008722623363. These are lower bounds on random atlas success, not exact success rates. Fixed rows with a common multiple of arbitrarily many atlas denominators still kill them.

Archive parallels: [marked endpoint Fourier sums](https://github.com/eliottcassidy2000/math/commit/34f2c37518036b5d8e80434af9910a46085146e8), [named overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64).
