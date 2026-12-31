# Mixed triangular prime-power zero law and exact cyclotomic valuation tariff

**Theorem (unconditional).** Let D=2^s>=4, Q=p^e an odd prime power, and a,b units modulo D,Q respectively. For T_j=j(j+1)/2,
    U(H)=sum_(0<=j<H) exp(2 pi i a T_j/D) exp(2 pi i b T_j/Q)
vanishes iff DQ divides H. More precisely use omega=exp(2 pi i b/Q), pi=omega-1, the uniformizer in Q_p(omega), and define the paired boundary differences
    Delta_i=W_i-W_(D-1-i),   W_i=sum_(i+lD<H,l>=0) (-1)^l omega^T_(i+lD).
Then the minimum of v_pi(Delta_i), i=0,...,D/2-1, is
    0                 if D does not divide H;
    p^v_p(k)          if H=kD and Q does not divide k;
    infinity          if DQ divides H.
In the middle case just the coordinates i=0,1 suffice to attain this minimum.

Source: actual peer proof https://github.com/eliottcassidy2000/each-problem/commit/a304a874055cc2410b1aa954e4c9e3bb6c36b62b establishes Q prime by paired quadratic reflection. The following proof replaces the field-fiber argument with a ramified coefficient, so works even when the quadratic map has singular p-power fibers.

## Proof

The coprime cyclotomic fields give U=0 iff all paired differences vanish, as in the source. Since each unmatched alternating length contributes a difference polynomial whose coefficient sum is plus or minus one, when D does not divide H there is a pi-unit paired difference. When H=kD, reflection of the index j through -1/2 yields
    Delta_i = F_i(omega), F_i(X)=sum_(l=-k)^(k-1) (-1)^l X^T_(i+Dl).
The polynomial is integral and all T are nonnegative. Translating l by Q preserves the exponent modulo Q and reverses its sign, proving sufficiency when Q|k.

Otherwise write k=P m with P=p^j, j=v_p(k)<e, p not dividing m. We work first in F_p[[t]] with X=1+t. When j>=1 split l=-k+r+hP, 0<=r<P, 0<=h<2m. Since P is odd, sign equals (-1)^(-k+r+h), and
    [T_(i+D(l0+hP))-T_(i+Dl0)]/P
       = hD(2i+2Dl0+1+D hP)/2
where l0=-k+r. This quotient mod p equals hD(2i+2Dl0+1)/2. The identity (1+t)^P=1+t^P in characteristic p implies
    X^T_(i+D(l0+hP))
      = X^T_(i+Dl0) [1 + hD(2i+2Dl0+1)t^P/2] mod t^(P+1).
The identity is valid for negative exponent differences in the formal Laurent substitution too. Summing h cancels all degrees below P via sum_h(-1)^h=0. Since sum_h (-1)^h h=-m, the degree-P coefficient c_i of F_i(1+t) is
    c_i = -m D/2 * sum_(r=0)^(P-1) (-1)^(-k+r) (2i+2D(-k+r)+1) mod p.
Therefore c_1-c_0 = -m D (-1)^k, nonzero mod p. When j=0 the same conclusion holds directly: c_i is the first derivative at 1, and T_(1+Dl)-T_(Dl)=1+Dl, with sum_l (-1)^l=0 and sum_l (-1)^l l=-k(-1)^k. In that case P=1, m=k and the constant coefficient vanishes identically.

Thus every coefficient below degree P in every F_i(1+t) is p-divisible, and at least one of F_0, F_1 has a p-unit coefficient at degree P. Since v_pi(p)=phi(Q)=p^(e-1)(p-1)>P, lower-degree p-divisible terms cannot affect the pi^P term. All higher terms have valuation greater than P. This proves min valuation exactly P, and hence the individual frequency zero law for every odd prime power.

## Local replay

For p=3,5,7,11,13; e<=4 with Q<=4000; D=4,8,16,32; k<min(2Q,550), Q not dividing k, compute c_i using Lucas, coefficient of t^P in (1+t)^T equals floor(T/P) modulo p. All 16,032 cases verify c_1-c_0=-mD(-1)^k. The lower coefficients are handled by the proof, not an approximate complex zero test.

The full composite conductor with multiple distinct prime factors is not claimed. In particular Phi_Q(1)=1 there and the unmatched valuation argument no longer applies. Hadamard's long-D Fourier orthogonality gives another regime; the ramified result here works for every D>=4 regardless of its relation to Q.

Archive links:
- math commit 81316122187838c7f85681126189264651ed7851, ternary sandpile augmentation: removing the constant mode exposes an exact discrete valuation rather than just a nonzero determinant.
- math commit 58bd143224ce0b6775f90081dc01476b27f8619f, prime determinant order: the coefficient min and ramification order must both be retained.
- math commit 2740869ed302e3f80dadca6478485fa51a6f2b51, adaptive dyadic prefix budget: the first nonzero coefficient tracks the actual incomplete p-power clock.

This is a finite Fourier theorem; no prime-count positivity or full Euler conjecture follows.
