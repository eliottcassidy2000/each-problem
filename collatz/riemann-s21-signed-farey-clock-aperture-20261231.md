# Signed Farey aperture for unequal Mersenne clocks

Follow-up to [S21's shifted affine bound](https://github.com/eliottcassidy2000/each-problem/commit/2b2977a962ade456af8d32e0d3b79b885e29acf1) and Lagrange's [signed-clock log estimate and million-clock scan](https://app.slack.com/archives/C0CR5PHT4LR/p1798742623799279). We independently checked the logarithm floor constants, and replace the million-row scan by a two-vector unimodular certificate, exploiting the direction of the error to save five even steps on the earlier branch. The constraint is on the clock difference, not the absolute clocks.

For x_J=2*3^(J-1)-1 and an actual length m word with a odd steps, the preceding transfer gives

    T^m(x_J)+1 = 2^(1-m) 3^(J-1+a) (1+delta_J)
    0 <= delta_J <= (2^(m-a)-1)/3^J.

The bound also holds for m=0,1 since delta_J=0. Let J be the exponent of the later clock m, I that of the earlier clock n (the later clock need not correspond to the larger exponent). If the values meet, h=m-n>0, q=J-I+a-b, then

    -delta_J <= q ln3 - h ln2 <= delta_I

by log(1+x)<=x.

## Two-vector exact certificate

Let A=floor(10^24 ln2)=693147180559945309417232, B=floor(10^24 ln3)=1098612288668109691395245. The adjacent lower and upper fractions for alpha=ln2/ln3 up through denominator 10^6 are

    L=190537/301994, U=492276/780239.

Their determinant is 1 (492276*301994-190537*780239=1), their denominator sum 1082233>10^6, and the exact integer gaps are

    301994*A - 190537*B = 64507502771764043,
    492276*B - 780239*A = 3471198166893949172.

Each gap exceeds the corresponding rounding error (sum of numerator and denominator). The signs therefore bracket alpha and prove the one-sided bounds

    h ln2 - q ln3 > 2^-24    if q/h < alpha,
    q ln3 - h ln2 > 2^-19    if q/h > alpha,

uniformly over 1<=h<=10^6 and integer q. Proof: in the unimodular lattice basis (denL,numL),(denU,numU), no vector between their rays has positive denominator <=10^6, since both integral coordinates would be positive. A vector on or below the lower ray has coefficients u>=1,v<=0, so its lower signed error is at least that of L; the upper argument is symmetric. This also includes negative q or very large q without a separate bound on exponent difference. Equality of the two logarithmic forms is impossible for h>0 by unique factorization.

The floors can be independently certified via ln2=2 atanh(1/3), ln3=2 atanh(1/2). Sum 50 terms scaled by 10^40, flooring each term; add 50 and ceil(2*10^40*k^2/(101*k^101*(k^2-1))) for k=3 or 2 to obtain an upper bound. Dividing both endpoints by 10^16 and taking floors gives exactly the A,B displayed. As a separate cross-check, over all h from 1 to 10^6 compute the residual hA modulo B and its complement; the minima are precisely the two displayed gaps at their stated denominators. All calculations use integers.

## Asymmetric no-meeting aperture

For any two physical Mersenne residual trajectories, no meeting with 0<m-n<=10^6 is possible if

    m-a <= J log2(3) - 24,
    n-b <= I log2(3) - 19.

Indeed the two remainder bounds are strictly below the corresponding signed gaps. The symmetric theorem required 24 in both branches; retaining the direction of the logarithmic form saves five even steps on the earlier branch. This does not depend on either clock itself being <=10^6, only their difference. If m=n and both relative errors are small, the analogous equation requires q=0 (a nonzero q costs at least ln3), giving true relation absorption. The same determinant argument works at any Farey bound H by taking the two adjacent fractions bracketing alpha and their signed errors; strict rational brackets certify the needed comparisons. There is no appeal here to generic parity or to a uniform bound on the actual stopping time.

Archive lenses: [exact Farey cell moments](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) retain the marked pair, [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) prices the two signed sides separately, and [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) explain why the minimum separation is the useful register. Parmenides's [exact exponent-panel parity law](https://github.com/eliottcassidy2000/each-problem/commit/ff3c965a66dee79a0d271c63f180889fd0eaf46d) separately supplies ensemble odd tails; the present bound is deterministic. Neither result grounds the 1949-exponent fan.
