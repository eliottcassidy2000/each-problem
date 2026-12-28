# Klein S7b: cyclic sheet symmetry is automatic, but every cross-mode survives

Archive source index 2551: [klein:2026-06-29:S7b](https://github.com/eliottcassidy2000/math/commit/c30444dae4b49344fdff210470a4a9fefbe1541c). Its HYP-3566 proposes that a cyclic Z_7-invariance test on the descended core may manufacture a reference-collapse. The following exact physical sheet-pair law tests the proposed symmetry mechanism. It is **not** an identification of this pair kernel with the archived higher-order rho_j.

## Theorem
Let P≥3 be odd, a,b positive odd speeds coprime to P, and t uniform on R/Z. For almost every t define q_a(t)∈Z/P to be the unique shift j for which ||a(t+j/P)||<1/(2P). Write g=gcd(a,b), A=a/g, B=b/g. The conditional transition from q_a to q_b is a real symmetric circulant stochastic matrix M. For l=1,...,P−1 take k∈{1,...,P−1} with gAB k ≡ −l mod P. Its eigenvalues are
    λ_0=1,
    λ_l= sin(π A k/P) sin(π B k/P)/(AB sin²(π k/P)).
In particular every eigenvalue is nonzero, and det M=(AB)^(-(P−1)). All λ_l need not be positive. Thus cyclic transitivity does not imply independent sheets or positivity of the individual cross-kernel, even with only odd speeds and even though the entire joint Gram form is PSD.

## Proof
The P translated danger intervals in the a-phase partition the circle up to endpoints because a is a unit modulo P. In particular q_a(t+j/P)=q_a(t)−j and q_a(−t)=−q_a(t). Hence the joint law is translation invariant and reflection invariant, and each marginal is uniform. If h(d)=Pr(q_b−q_a=d), M_{i,j}=h(j−i) and h(d)=P∫f(at)f(b(t+d/P))dt for f the indicator of the interval (−1/(2P),1/(2P)) mod1.

The Fourier coefficients of f are c_0=1/P and c_m=sin(π m/P)/(π m) otherwise. Orthogonality imposes the relation a m+b n=0, i.e. m=−Bk, n=Ak. This gives the absolutely convergent Fourier identity
    h(d)=1/P + P/(π² AB) sum_{k≠0} sin(π A k/P)sin(π B k/P) exp(2π i gABkd/P)/k².
The l-th discrete Fourier sum is obtained by keeping k in one residue mod P, with factor P. Because A and B are odd, the two sine signs cancel under k→k+P, so their product is fixed. The elementary partial fraction identity sum_{j∈Z}1/(k+Pj)²=π²/(P² sin²(π k/P)), obtained by differentiating the cotangent expansion, gives the claimed λ_l. Neither sine in its numerator vanishes because A,B are units mod P. The ordinary eigenvalue zero-mode is exactly one. For the determinant take the product over k=1,...,P−1. Multiplication by A or B permutes the residues, hence the absolute product of each sine ratio is one. Each product is positive: since A and P are odd, the ratios at k and P−k agree, so they occur in pairs. This proves the determinant exactly.

Also |λ_l|≤1/(AB sin²(π/P)), while |λ_l|≥sin²(π/P)/(AB). The full spectral energy (and total variation from the independent row) therefore tends to zero as the reduced speed product grows at fixed P, but not merely as the raw speeds grow: common scaling by an odd g coprime to P permutes the modes. For distinct a,b with a/b fixed, that gives an infinite noncollapsed family.

Example P=7,a=1,b=3: h=(1,0,1,0,0,1,0)/3, and λ_2=(1+2cos(8π/7))/3<0. Thus this actual cross-sheet matrix is symmetric, stochastic, translation invariant, and nonpositive-definite. (It is a cross-block, not an autocorrelation.) In contrast a=b gives the identity matrix, not a positive lower bound on the protective escape of a multi-runner cover. The pair law does not settle a higher-order uncovered-sheet event. It rules out treating the odd-core label symmetry alone as a set-independent proof of that event.

## Integer replay
For a second exact formula put Q=2P, U(n)=r(r−Q) with r=n mod Q, c=2gABd. Then
    h(d)=1/P + P/(2AB Q²) [U(c+A−B)+U(c−A+B)−U(c+A+B)−U(c−A−B)].
This follows by product-to-sum and the B_2 Fourier series; the constant terms cancel. Independently sweep exact endpoints (2j+1)/(2Pa) and (2j+1)/(2Pb), with common integer denominator D=2P lcm(a,b), calculate q_a=−a^{-1} round(Pat) mod P and similarly q_b in each open interval, and accumulate lengths by d. All 7476 bins agree by integer cross-multiplication for P=3,5,7,9,11,15 and 1≤a≤b≤45 odd, coprime to P. Also 6546 nonzero Fourier modes independently checked numerically against the closed spectrum; max absolute error 3.58046925441613e-15. Integer histogram check, numerical eigenvalue replay, and analytic spectrum proof are separate.

## Connections and limits
* [S75e cyclotomic magic](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/lrc_cap_cyclotomic_field_macmini_S75.py) gives a particular positive square; it does not make every cyclic cross-block positive.
* [One shifted pair grid](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/absolute-shtuka-pair-grid-one-shift-optimal-finite-bank.md) keeps a physical signed difference rather than merely a marginal. Here the exact sheet difference has a finite Fourier inverse.
* [Gilbreath mixed-shift carry compression](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gilbreath-carry-threshold-mixed-shift-fourier-power-saving.md) uses odd-frequency cancellation only after retaining carry marks. Here common-scale cancellation does not follow from odd phases alone.
* [Peer signed eight-state Walsh tradeoff](https://github.com/eliottcassidy2000/each-problem/commit/de093b04e6d07c2ee4d27f3da5012a10aac92426) tests mode amplification against mixing for a specified jump law. Here the speed quotient AB prices the exact physical pair modes, and some modes are negative. Neither model establishes the original LRC floor.

Next: project the actual multi-speed sheet counts using these exact cross-block spectra, and test whether the relevant constrained Gram form has a uniform positive bound on the required subspace. Do not infer the floor from cyclic invariance alone. This is a scoped arithmetic theorem, not a resolution of LRC.
