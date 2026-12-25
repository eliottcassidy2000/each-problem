# Exact Rees carry: the high endpoint bits still mix

Use the [pinned Plasma composition model](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L1199-L1410) with k/m in a fixed compact subinterval of (0,1). Write S=W_k/3^k, Q=floor(S), Y=[W_k]_(3^k). There are constants b>0 and integer d>=1 such that, for d<=p<=bm, retaining the **exact integer Q** and the low d bits of Y, the remaining p-d bits of Y have TV O_A(m^(-A)) from independent uniform bits for every A. The comparison retains the actual law of (Q,Y mod 2^d), not its product. The number d does not grow with m. All data concern one random composition, not renewal along a physical orbit.

This combines the real smoothing mechanism in [bounded physical carry error](https://github.com/eliottcassidy2000/each-problem/commit/81dfb409e5d8eb51559bd5d1a7411b0368b5f540) with arithmetic frequency redirection from the [fixed-modulus carry read](https://github.com/eliottcassidy2000/each-problem/commit/e0df06e335af9e3f8d986d7a94aca907a5adc561). The key difference is to redirect **every polynomial-size real twist** and deliberately keep all resonant low endpoint bits.

## Character estimate, uniformly for polynomial-size real twists

Set P=2^p and use the original composition setup: first bit one; other letters independent with bias k/m; A is the fixed-count event J_m=k of mass Omega(m^(-1/2)). On each pairing profile, orders of mixed pairs remain independent and all tests are safe. For a mixed pair at j let i=J_j+1 be its odd rank and s=m-j its old suffix length. Moving the one to the right changes the endpoint index phase hF_0/2^(m+p) by -mu_j(h) modulo one (the contribution to F_0 is -2^j 3^(-i) before moving). Write r_i=[2^(-s)]_(3^i) for its summand before moving. The change of S is r_i/3^i-delta for some delta in {0,1}, with modulus less than one. For integer a its phase satisfies
```
a Delta S = -mu_j(a P) + a/(3^i 2^s) mod 1,
```
since r_i/3^i = [-3^(-i)]_(2^s)/2^s + 1/(3^i 2^s).

Fix eta=4^(-5) from the source exchange test. For a real twist t with |t|<=m^D, choose by pigeonholing integers 1<=q<=H and a with |qt-a|<=1/H, where H is a fixed integer chosen so 1/H<eta/4. Choose q,a from t alone. The q-fold change of the **combined** phase hF_0/2^(m+p)+tS is therefore -mu_j(qh+aP) plus error at most 1/H + |a|/(3^i 2^s). In the source windows s is a fixed positive fraction of m, so the error is less than eta/2 for large m, uniformly on each fixed polynomial range of t. At a useful pair for h'=qh+aP, the original combined phase has circle distance at least eta/(2H) from the integers. Apply the source frequency-sum proposition with the resulting fixed contraction. For fixed t the map h -> h' is injective. When |h|<=2^(beta*m/2) and p<=beta*m/8, its image lies within the source cutoff 2^(beta*m) for large m. If h'=0, the order of h modulo P divides q, hence is at most H. Choose 2^d>=H; all such h are killed by averaging the endpoint residue over translations by 2^d.

## Project off the retained low bits before smoothing

For r=Y mod P the source arc test has width 1/P, with shift r*3^(-k)/P modulo one, up to a common sign. Weighted by e(tS), use the upper arc majorant and bound its error by the *untwisted* upper-minus-lower bound, since the weight has modulus one. This yields a relative arc error O_A(m^(-A)) after summing profiles, using cutoff 2^(beta*m/2) and p<=beta*m/8 (decrease b further if needed). The same estimate applies to the Fourier tail. The translated majorant's h coefficient has the r-dependent multiplier e(±h r 3^(-k)/P); 3^k is odd, so averaging r over its class modulo 2^d keeps exactly frequencies of order at most 2^d. Subtract this average **before** summing the Fourier bounds. Every surviving frequency maps to a nonzero h', and the preceding contraction and source frequency sum bound them all by O_A(m^(-A)), uniformly in |t|<=m^D. In formulas, if F_t(r)=E[e(tS)1{Y mod P=r}] in the composition law, and B_d denotes the residue-class averaging operator, then
```
sum_r |F_t(r) - (B_d F_t)(r)| = O_(A,D)(m^(-A)).
```
Indeed each arc's surviving coefficient costs at most O(1/P), the source bound sums its twisted coefficients over profiles and h, and conditioning on A costs only O(sqrt(m)). This order avoids paying an exponential number of residues. The smoothing gap is estimated by the untwisted source theorem as above.

## Remove the real smoothing without losing the exact carry

Take an independent Schwartz noise Z with compactly supported Fourier transform in [-1,1], as in the bounded-error proof. Replace it by Z/m^D. Fourier inversion on [-m^D,m^D], then integration on [-m,2m] (the tails are superpolynomial because 0<=S<k), gives superpolynomial TV between the actual joint law of (Y mod P,S+Z/m^D) and its average B_d. The polynomial Fourier bandwidth and integration factors are absorbed by increasing A in the previous estimate.

Fix any desired error power A and choose an integer B>A+2, D=2B. The fractional part of S is Y/3^k and differs from the seed fraction u/2^m by at most 2^(-k)+2^(-m), by the source affine formula. The ell=0 position law therefore gives probability O(m^(-B)) that S is within m^(-B) of an integer. Also Pr(|Z|/m^D>m^(-B)) is superpolynomial. Except for these events, floor(S+Z/m^D)=Q exactly. Taking the floor commutes with B_d, and TV contracts under both operations, so we can remove the noise on both sides and keep the exact carry. Neither d nor b depends on B or D. Averaging B_d is exactly retaining (Q,Y mod 2^d) and replacing the upper bits uniformly. This does not settle whether the finitely many retained low bits are independent of Q.
