# Individual leading eigenvalues of the lonely-runner collar Gram matrix

For a fixed bank of distinct maximizing times t_i, use exact collars t_i+epsilon I_i, with I_i fixed intervals of lengths L_i>0, and scale Lebesgue measure to total mass one. Write W=sum L_i, d=N+1 and v(t)=(exp(2 pi i j t))_{j=0}^{N}. Define
```
V_s[:,i] = [ L_i^(2s+1) / (W (2s+1) binom(2s,s)^2) ]^(1/2) * v^(s)(t_i)/s!
P_s      = orthogonal projection off the span of columns of V_0,...,V_(s-1).
```
For each s with sm<d the eigenvalues numbered sm+1 through min((s+1)m,d), in decreasing order, divided by epsilon^(2s), tend to the positive eigenvalues of P_s V_s V_s* P_s. There are min(m,d-sm) such eigenvalues. Conventions for the sign of the Toeplitz exponent merely conjugate the matrix.

This determines every leading constant, not just the [jet exponent](https://github.com/eliottcassidy2000/each-problem/commit/821d94b752ae83eceec74758f4cdfdd930a7588a) or their product in the [balanced collar determinant](https://github.com/eliottcassidy2000/each-problem/commit/a0ebb27dd2a7354e933c06ce4d02b57080f1a083). Unlike atom masses and jet exponents alone, the projected Gram matrices retain the relative atom positions. The collar centers within the scaled intervals affect higher corrections, not these constants.

Proof. On each I_i use real orthonormal Legendre polynomials for du/W. Its degree-s vector Fourier coefficient is epsilon^s (V_s[:,i]+O(epsilon)), since the first Taylor degree it reads is s. The monic squared norm is exactly the factor under the square root. Projection of v onto degrees at most s on each collar leaves L2 error O(epsilon^(s+1)), hence a positive semidefinite Gram remainder of operator norm O(epsilon^(2s+2)). Weyl's bound permits discarding it for this block. Confluent Vandermonde interpolation gives full column rank of A=(V_0,...,V_(s-1)) and rank min(m,d-sm) of P_s V_s.

Let p=sm+r, 0<=r<=min(m,d-sm). By Cauchy–Binet for the pth elementary symmetric function of the truncated Gram spectrum, the leading power is attained by taking every column below s and r columns at s; any different grade choice has at least two additional powers. For a set J of r grade-s columns, its leading squared volume is
```
det(A* A) det(V_s[:,J]* P_s V_s[:,J]).
```
This is the ordinary Schur-complement volume identity. Summing over J, and dividing by the r=0 leading term, yields exactly the rth elementary symmetric function of the positive eigenvalues of P_s V_s V_s* P_s. The existing jet-order theorem (or the same volume estimate inductively) shows that on the eigenvalue side the same ratio reads the rth elementary symmetric function of the scaled block. Convergence of the ordered block follows from convergence of its monic polynomial coefficients. Empty A is allowed, with determinant one.

Check: take t_1=0,t_2=1/2,d=3. The constant vectors span (1,0,1) and (0,1,0), so the last block is the projection onto (1,0,-1)/sqrt(2). Both first derivatives have projected squared norm 2(2 pi)^2. The smallest eigenvalue divided by epsilon^2 consequently tends to (2 pi)^2 (L_1^3+L_2^3)/(6W). In the equal-width case the two zeroth-order eigenvalues tend to 2 and 1. The formula is fixed-bank and does not make a uniform Lonely Runner claim.