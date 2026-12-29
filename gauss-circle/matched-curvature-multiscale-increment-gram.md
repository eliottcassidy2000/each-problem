# Matched-curvature Hardy increments: logarithmic covariance floor

**Result.** On a physical interval X in [Y,2Y], write U=sqrt(Y), and fix delta>0. For 1<=H<=U^(1-delta), put Delta²_HE(X)=E(X+H)+E(X-H)-2E(X). For the ordinary divisor error E_0 and three character divisor errors E_3,E_4,E_12 from the [moving-cutoff four-register theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5b31b5b81a8490be0bd11786e60f29a619ae80c), for all real coefficients A,
 (1/Y) integral |sum A_q Delta²_H E_q|² dX
   >= c_delta H {log³(U/H) A_0² + log(U/H)(A_3²+A_4²+A_12²)}.
The same lower bound holds for the matched-curvature endpoints X R_-(t), X R_+(t) of [Euler's construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798508453322709), where t²=12H/X and R_+(t)=2(1-cos t)/t², R_-(t)=2(cosh t-1)/t². In particular it holds at the Cassidy width H comparable to C_80 sqrt(U). This improves the prior single-numerator test floor by one log in each channel. It remains an averaged lower bound far below the conjectured Hardy point-error scale, not a proof or disproof of Hardy.

## 1. Physical interval, moving cutoff

Use a nonnegative smooth weight w supported in [Y,2Y], integral 1, sup and variation O(U^-2). At the shared cutoff floor sqrt(X) use the same step-sawtooth rows
 F_q(X)=sum_{n<=sqrt(X)} (S_chi(X/n)-mu_chi-chi(n) psi(X/n)),
 F_0(X)=-2 sum_{n<=sqrt(X)} psi(X/n).
The common-cutoff second difference differs in normalized L² from Delta²_H E by O(1), because H<=U and changing the endpoint cutoff costs O(1) bounded rows, besides the O(1) hyperbola errors. Write J(A) for the common-cutoff combination.

Let V_max=U^(1-delta/2). For disjoint dyadic denominator blocks V<=v<2V<=V_max starting at V>=H log² U, select all reduced frequencies lambda=a/v with v coprime to 12, a/v in [1/(4H),1/(3H)]. The second-difference multiplier 2cos(2pi H lambda)-2 is bounded in modulus above and below by positive constants. Divide the paired Fourier read by this multiplier.

All step rows' diagonal coefficients vanish at these frequencies: for conductor q|12 and gcd(v,12)=1, any matching h/(qn)=a/v implies n=vd and h=qad, a multiple of q. A primitive character step Fourier coefficient is zero there. By the usual sawtooth coefficient -1/(2pi i h), the remaining exact diagonal read, after multiplication by 2pi i a, is
 2 A_0 T(v) + sum_{q=3,4,12} A_q chi_q(v) [L(1,chi_q)+O(v/U)],
where T(v)=sum_{d>=1} W_vd/d=log(U/v)+O(1) and W_n=integral w(X) 1[X>=n²] dX. The character tail estimate uses bounded partial sums and monotone Abel summation. This is Euler's unit-character separation, now at every reduced numerator.

## 2. Uniform leakage at many denominators

The original moving-cutoff leakage proof applies to every frequency a/v in our range. Each row's Fourier transform at an off-diagonal frequency difference Delta is O(1/(U² |Delta|)), by bounded variation even after cutting off at X=n². Summing its absolute off-diagonal contributions gives
 C/U² sum_{n<=sqrt(2)U} n sum_{h≠0,h≠b_n} 1/(|h| |h-b_n|), b_n=q n a/v.
As previously, the inner sum is O(1) for b_n<=1/2, otherwise O((log(2+b_n)+1/dist*(b_n,Z))/(1+b_n)). Here b_n is comparable to n/H; its rational progression has reduced denominator <=v<=V_max. In each period the inverse-distance sum is O(v log(2v)), and the last incomplete period costs no more than another full period. Since v<=U, the overall leakage is O(H log U/U) per test, times ||A||. After the scaling by a<=v/(3H) in the diagonal read, it is O(V_max log U/U)||A||=o(||A||).
Thus uniformly across each block,
 2pi i a (normalized test read) =
 2 A_0 log(U/V) + sum A_q chi_q(v)L(1,chi_q) + O(|A_0|) + o(||A||).
The O(|A_0|) is uniformly smaller by log(U/V)>= (delta/2)log U than the principal scale.

## 3. Every dyadic denominator block has enough unit-character tests

For each residue r in the four units of Z/12, the number of pairs (a,v) with V<=v<2V, v≡r mod12, lambda in the chosen frequency window, gcd(a,v)=1, is >=c V²/H uniformly over our blocks for large U. To see this, insert sum_{d|gcd(a,v)} mu(d). Since a<=2V/(3H), d is bounded by that same quantity and coprime to 12. In the d-term write a=d a', v=d v'; v' varies in one residue class modulo 12 through [V/d,2V/d), and a' traverses an interval of length v'/(12H). For fixed v', the integer count differs from interval length by O(1). Summing yields the main term (constant independent of r) V²/(H d²), plus O(V/d+1+V/(Hd)). Summation over d gives O(V log U+V/H), which is o(V²/H) since V>=H log² U. The main constant tends to a positive Euler product over primes not dividing 12, sum_{(d,12)=1} mu(d)/d². This proves the bound.

The four characters 1,chi3,chi4,chi12 restricted to the unit group mod12 are its distinct real characters. Orthogonality gives the sum of squares of the four target readings equal to four times
 4 log²(U/V) A_0² + sum_q L(1,chi_q)² A_q².
Their L-values are nonzero. The uniform error is negligible relative to this scale. Since a is comparable to V/H, and there are >=c V²/H test fractions of each residue type, the squared unscaled read mass in this block is
 >= c H [log²(U/V) A_0² + sum_q A_q²].
There are >=c_delta log(U/H) disjoint blocks, each with log(U/V)>=c_delta log(U/H). Summing proves a test-read mass >= c_delta H [log³(U/H) A_0²+log(U/H) sum A_q²].

## 4. Bessel on the physical window and curvature replacement

All test fractions are distinct and separated by >=1/V_max². The weighted Gram diagonal is 1, and off-diagonal row sums O(V_max² log U/U²)=o(1) by the w variation bound and ordered spacing; the test count is at most O(V_max²). Hence Bessel bounds the test read mass by O(integral w |J(A)|²). Since w<=C/Y, the same lower estimate holds in unweighted normalized L². The O(||A||) physical error in replacing J(A) by actual second differences is negligible against sqrt(H log(U/H))||A||. This proves the literal symmetric-shift claim.

Euler's exact curvature expansion gives X R_±(t)=X∓H+(2/5)H²/X+O(H³/X²) with the upper sign corresponding to curvature +. Both endpoints differ from X±H by O(H²/U²)=o(1). A crossing of an integer is possible only on a total fraction O(H²/U²+U^-2) of the interval. Each crossing costs at most one arithmetic jump, of size O_epsilon(Y^epsilon), since the divisor and character-divisor coefficients are bounded by d(n). With epsilon small relative to delta the normalized L² replacement error is o(1)||A||; the smooth main terms have negligible change too (even the ordinary log derivative is O(log Y)). The curvature pair therefore satisfies the same lower bound.

This is the exact sense in which the paired geometry cancels its smooth bias but leaves a multi-scale arithmetic residual. At H~C_80 sqrt(U), the lower RMS has order at least sqrt(H log U) in nonprincipal directions and sqrt(H log³ U) in the ordinary divisor direction. Those scales are still below sqrt(U)=Y^(1/4). No exceptional center has been eliminated.
