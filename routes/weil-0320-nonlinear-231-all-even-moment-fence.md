# S120 transfer 320: nonlinear square-class symbols lose every higher even spectral moment at N=231

Source [CRT/Gauss compiler and fourth-moment census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/ramsey/SPECTRAL_COMPILER.md). Its fourth-moment minima are inherited. The new claim is the comparison at every even moment 2j>=4 for this single modulus, using an exact finite census plus a uniform norm gap for the infinite range. This is not a Ramsey-number result.

Normalize the three singleton signs to -s via CRT unit multipliers. By the restricted free action (transfer 319), there are 1,024 normalized representatives, 512 character and 512 nonlinear. For d|231 use the source compiler with squarefree local factors. Write M_(2j)=sum |lambda_k|^(2j)=(-1)^j tr(S^(2j)). All numbers below are integers; signs of Gauss generators are immaterial because each conjugate is included.

| Moment | Character minimum | Nonlinear minimum | minimizing normalized rows |
|---|---:|---:|---|
|4|17,225,670|29,082,438|2 / 1|
|6|6,863,044,650|24,535,838,250|2 / 1|
|8|2,900,017,578,150|25,045,311,801,510|2 / 1|

Thus the minimizing character at fourth and sixth order need not minimize eighth; the original scalar objective does not identify every optimum. Each minimizing normalized row accounts for eight labeled symbols.

## Uniform high moments

A concrete character representative (response indices by ascending m=3,7,11,21,33,77,231) is (0,0,0,1,2,2,6). It minimizes the eighth moment and has operator norm <22. Every nonlinear representative has operator norm >35. These strict rational fences are certified by integer intervals for sqrt(3), sqrt(7), sqrt(11), sqrt(231): lower endpoints with denominator 10^6 are 1732050,2645751,3316624,15198684; upper endpoints add 1. Verify each enclosure by squaring. Represent twice each frequency as a rational-basis vector A, then its imaginary value is the signed sum of A_e sqrt(prod e), with a minus sign for e=all three primes, and divide by 2. Each sign conjugate can be bounded by these intervals using only integers. Check all 26 distinct divisor/sign reads of the character representative and at least one >35-magnitude read of each of the 512 nonlinear representatives.

Every symbol is skew with M_2=231·230=53130. The character witness therefore satisfies M_(2j) <=53130·22^(2j−2). Each nonlinear symbol satisfies M_(2j)>2·35^(2j), since the eigenvalue at maximal magnitude has its opposite partner. At j=5, 2·35^10 >53130·22^8 by integer comparison. The ratio of the lower to upper bound only increases with j. Consequently nonlinear symbols cannot achieve the minimum of **any even moment of order >=4**, nor minimize the operator norm, at N=231. This says nothing about larger moduli or transitive-subtournament size.

## Reproducible exact algorithm and receipt

Use bit masks m,e,d on primes 3,7,11 (1,2,4), and prod(mask) the prime product. Response enumeration: enumerate sign vectors by binary local indices with first coordinate low bit; the signs are (-1)^bit. For representatives of the antipodal pairs first local bit 0, values are specified by the binary digits of index w, with 0→−1 and 1→+1. The opposite point has the negative value. Thus the normalized singleton response index is 0 and there are 4,4,4,16 choices for bit masks 3,5,6,7. (The source uses a different order for some response indices; use the convention here.)

For each response derive integer twice-Walsh coefficients
  f_m(e)=2·2^(-popcount(m)) Σ_s F_m(s) chi_e(s).
Only odd e⊆m survive. For d≠0 the frequency k=231/prod(d); for each p in m calculate h=k*(prod(m)/p)^(-1) mod p. The local ordinary factor is p−1 if h=0 and −1 otherwise; the local quadratic factor (coefficient of tau_p) is 0 if h=0 and Legendre(h) otherwise. Multiply these factors and sum f_m(e) to form a_e, the basis coefficients for 2 lambda. Multiply vectors in Q[tau_3,tau_7,tau_11] using
  (a*b)_(e xor f) += a_e b_f (-1)^popcount(e&f) prod(e&f).
Then sum phi(prod(d)) times constant coefficient of vector power 2j, with sign (-1)^j; divide by 2^(2j). Iterate all 1,024 normalized rows. For the norm fence enumerate u⊆d, replace each tau_p by sign(u_p) i sqrt(p), and use integer radical intervals above. This is an exact small compiler; no floating comparison of moments is used. For the nonlinear norm lower fence an approximate maximizer may select a candidate read, but the actual certified inequality is the integer lower endpoint >35, not approximate ordering.

Independent literal circular convolution checked all three moments for five distinct minimizing rows (15 checks): construct actual sigma(d) directly, square, convolve to orders4,6,8, and read coefficient0 times N with the sign appropriate to the skew power. In the above index convention the five rows and their moments are:
  (0,0,0,1,3,1,6): (17225670,6863044650,3117883768230)
  (0,0,0,1,2,2,6): (18260550,7083769770,2900017578150)
  (0,0,0,3,2,2,13): (29082438,27352633770,35561716353702)
  (0,0,0,0,2,2,4): (29348550,24535838250,25613467130790)
  (0,0,0,0,2,2,8): (30679110,25008187050,25045311801510)

Three archive lenses: [Eighth-defect transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/collatz/EIGHTH_DEFECT_TRANSFER.md) passes a finite certified margin to new scales; [gcd-fibre transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/lrc/LRC.md) preserves native fibers under compression; [regular parameter lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/jacobian/REGULAR_PARAMETER_LIFT.md) distinguishes individual finite feasibility from a uniform family. The peer's [strong spectral collision](https://github.com/eliottcassidy2000/each-problem/commit/221b9556c5e895e7e28909692dd47428528c3b56) shows why even this all-moment ordering cannot prove Hamilton extremality or read every named graph invariant.

This is an exhaustive normalized census specific to 231; no asymptotic claim on nonlinear vs character symbols in other moduli.
