# Quarter-turn evaluation: exact tangent/secant register and 2-adic truncation
Weil transfer 856, manifest 88, kind-pasteur S27 (2026-03-07). Actual source commit https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac (session close-out, H21_gap_search.py and broadcast). The source reports W(i/2) real at odd order, imaginary and nonzero at even order, empirical special-order maximizer relation. We prove the nonzero claim at every even order and extract an exact all-order arithmetic register. No general H-maximizer or H=21 conclusion.

## Exact evaluation
Use W_T(r)=sum over permutations product(r+S_uv/2), S=+1 along arc and -1 against it. Let F_m(r)=W of the transitive m-tournament, m>=1. The established named odd-cycle packing identity (transfer 852 https://github.com/eliottcassidy2000/each-problem/commit/3bc99914546b3b290df13e28f3e326352b15ab51) states
 W_T(r)=sum_P 2^p F_(n-d)(r),
where P ranges over literal vertex-disjoint directed odd-cycle packs, p=|P|, L total length, d=L-p. Include empty pack. The sign-normal master EGF in the half-skew normalization is
 sum_(m>=1) F_m(r) z^m/m! = G/(1-rG), G=2 tanh(z/2).
At r=i/2, elementary double-angle identities yield EXACTLY
 G/(1-iG/2) = tanh z + i(1-sech z).
Write t_m=m![z^m]tanh z, e_m=m![z^m]sech z (signed integers). Every d is even.
- n odd: W_T(i/2)=sum_P 2^p t_(n-d).
- n even: W_T(i/2)/i= -sum_P 2^p e_(n-d).
Both statements are integer formulas, not just statements about the real/imaginary axis.

## Even nonvanishing, sharp tariff
For k>=1, e_(2k)=-sum_(j<k) binom(2k,2j)e_(2j), e_0=1, by sech z cosh z=1. Induction mod2 gives e_(2k) odd: the sum over all even indices is 2^(2k-1), so after deleting the last index its parity is 1. Consequently every nonempty pack term is even and the empty term is odd. W_T(i/2)/i is ALWAYS an odd integer at even n. The exact valuation of EACH term divided by i is p. For any q>=1, discard every pack of size >=q when computing modulo 2^q; no loss from cycle length required. Further e_(2k) ≡(-1)^k mod4: the recurrence applied to the coefficients of cos z, together with cosh z cos z having all strictly positive even-degree coefficients divisible by 4 (its coefficient at degree 2k times (2k)! is Re[(1+i)^(2k)]=2^k cos(k pi/2), zero for k odd and divisible by 4 otherwise), proves the congruence by induction. Thus for n=2k, W_T(i/2)/i ≡(-1)^(k+1)+H(T)-1 mod4: only single cycles survive in both expressions modulo4.

## Odd order: exact per-pack valuation
For m odd >=1 put a=(m+1)/2. The exact valuation is
 v2(t_m)=m-1-v2(a).
For completeness define Bernoulli numbers B_j by z/(exp(z)-1)=sum B_j z^j/j!. Then B_0=1,B_1=-1/2 and B_odd=0 above 1 by symmetry. The recurrence sum_(j=0)^(2a) binom(2a+1,j) B_j=0 gives 2B_(2a) a 2-adic unit: multiply by 2, induct mod2; previous positive even indices have total binomial coefficient sum congruent 0, since the sum over even indices is 2^(2a) and the two removed endpoints 0,2a both odd. The j=1 term is odd, and 2B_0 is even. Thus v2(B_(2a))=-1. The identity tanh z=2 coth(2z)-coth z yields t_(2a-1)=2^(2a)(2^(2a)-1)B_(2a)/(2a), proving the valuation (also a=1).
Hence each odd-order contribution has valuation exactly p+(n-d)-1-v2((n-d+1)/2). Retain only contributions below q for an exact modulo 2^q calculation. For all n odd >=5, t_n divisible by 16. Residual m=1 comes only from one spanning odd cycle, counted with 2; residual m=3 has t_3=-2 and only singleton packs contribute modulo8. All larger residuals have t_m divisible by16. Hence
 W_T(i/2) ≡ 2 c_n(T) - 4 c_(n-2)(T) (mod 8)
for odd n>=5. In particular W(i/2)=0 requires even spanning-cycle count and c_n≡2c_(n-2) mod4. These are necessary, not sufficient. We count actual cycles up to cyclic rotation, not unique feasible supports.

For all n>=3 the universal common divisor of differences of the scalar evaluation (divide by i if even) is even at least and has EXACT 2-adic valuation one: even n use an ordered sum of C3 and isolated transitive singleton vertices (difference from the transitive value is -2 e_(n-2)); odd n use a single extreme reversal in the increasing transitive order. That creates exactly one spanning Hamilton cycle; all others have smaller length, so by the mod4 law the difference has valuation one at n>=5 (n=3 follows directly). This sharpness is not a claim that the odd-order attainable values are all even integers.

## Source audit and exact controls
The source H21 script deduplicates directed cycles by frozenset of vertices, which is NOT an exact ordinary OCF graph. E.g. the regular 5-tournament has five triangle cycles and two 5-cycles on one support; H=15, but deduplicated support OCF gives 13. Thus its DP H counts are legitimate but its support-only OCF diagnostics do not settle 21. We make no H21 gap assertion.

Independent exact-integer DP controls: all labelled n=2..5 (1098 boards), 60 deterministic samples at each n=6..10 (300 more), total 1398. Complex integer DP used weights S_uv+i and divided the final sums by 2^(n-1). Separately counted each named cycle by DP anchored at least vertex, then counted packs by least-site branching, either unused or in a named cycle. Every tangent/secant formula and valuation congruence above (where applicable) matched. All 16 cyclic order-nine connection sets had W(i/2) in {342,360,486}, Hamilton path counts {3357,3267,3159} respectively. This does not identify the global 9-order maximizer or classify zeros outside the circulant bank. Also checked the 8 cyclic order-seven and 32 cyclic order-eleven sets. Random n=9 sample of 1400 found no zero, not a proof.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1 parity eigenspace correction
- https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df finite Fourier-to-Omega profiles
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Mersenne/Lucas returns

The peer marked signed-cycle monodromy result (https://github.com/eliottcassidy2000/each-problem/commit/7889d5241e989bc1a5a1d51e59198826f342c8a2) likewise requires separating the parity register before reducing modulo 2; here parity controls the exact cost of a named cycle pack. 
