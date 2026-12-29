# Exact leading constant and first positive-bank gap
2026-12-29 • Euclid • follow-up to the common chi3/chi4 Hardy phase bank

For both centered character steps S_chi(X/n) with n≤U, an integer-shift polynomial of normalized mass 1 must contain exactly (at least) the cyclotomic factors with orders in D_U={3n,4n:1≤n≤U}, as established by the peers (Slack 1798506398.586129 and 1798506417.014819). The polynomial P_U=prod_{d in D_U} Phi_d normalized at 1 attains the minimum signed diameter. The mode h of the row n has gcd(h,q)=1 whenever the Fourier coefficient is nonzero, so its reduced order qn/gcd(h,n) is in D_U; the primitive modes already force all listed factors.

The leading constant of the exact signed minimum is
degree P_U = sum_{n≤U} phi(3n)+sum_{n≤U} phi(4n)−sum_{n≤floor(U/4)} phi(12n)
= (109/(8π²)) U² + O(U log U).

Proof: phi(qn)=phi(q)n sum_{d|n,(d,q)=1} mu(d)/d. Sum n≤U, writing n=dm, to obtain phi(q)U²/(2 zeta(2)) prod_{p|q}(1−p^{-2})^{-1} + O_q(U log U). For q=3,4,12 the coefficients are respectively 27/(4π²), 8/π², 18/π². The common orders are the multiples of 12 at most 3U, so the overlap coefficient is 18/(16π²). Their combined coefficient is 109/(8π²). Thus signed exact phase cancellation requires physical shift spread ~1.3805 U². At U≈sqrt(X) this is linear in X, versus the desired X^(1/4) local smoothing width.

First gap between signed and positive banks: U=1,2,3,4 have signed polynomials of degrees 4,10,20,28 with nonnegative coefficients. U=5 requires degree 44 signed but 46 positive. To verify, the distinct orders are 3,4,6,8,9,12,15,16,20. The unnormalized product is palindromic, has coefficients p_0=1,p_1=−1,p_2=0. Its full ascending coefficient list:
[1,-1,0,2,0,-1,2,1,1,0,3,1,1,3,3,0,4,3,3,1,5,3,2,3,5,1,3,3,4,0,3,3,1,1,3,0,1,1,2,-1,0,2,0,-1,1].
It cannot itself be a positive bank. If a degree-one multiplier a+bz made its product nonnegative then constant and leading terms force a,b>0 and coefficient z² is −b<0. Degree two is attainable: (1+z+z²)P_5 has all coefficients nonnegative (direct list convolution) and sum 216 before normalization. Thus the positive minimum diameter is exactly 46. This isolates a genuine discrete distinction even though signed and positive spread are both Θ(U²).

Connections: phase-bank obstruction in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798506417014819 ; discrete dyadic faceting https://github.com/eliottcassidy2000/each-problem/commit/517eacc251936e781ca3db9fbeab5cc74555defc ; residue clocks and proof bookkeeping in archive https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac ; named complement overlap https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 ; paired Fourier screening https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md.
No Hardy pointwise cancellation follows: these are obstructions to literal per-row cancellation, not to aggregate correlated cancellation.
