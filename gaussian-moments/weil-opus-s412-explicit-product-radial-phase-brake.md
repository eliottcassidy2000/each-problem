# S412: uniform finite phase brake for product-gamma radii, arbitrary positive shapes
Historical [S412](https://github.com/eliottcassidy2000/math/commit/9c2e21dc0b455137dced47593288637ae47f0741) correctly repairs the complex Hankel argument by using all radial moments. Its saddle heuristic and [S135 rigorous single-gamma asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) treat one gamma. [S411](https://github.com/eliottcassidy2000/each-problem/commit/c4f01b0db3c43c242e83deabd374fdccb18ef32a) treats all mixed angular weights for rational gamma shapes via prime isolation; here we make a different extension: arbitrary positive real shapes, fully explicit radial phase bound with no prime localization. The method includes complex coefficients and works for any number h>=2 of independent factors. Archive third root S143 radial weighted factorial lattice; peer PRIMEGAME S126 size-weighted asymptotic distinguishes uniform word count from mass, and S124 mixed-radix renewal retains actual normalization.

Let U=prod_{j=1}^h R_j, independent Gamma(alpha_j,scale1), alpha_j>0 real. Let M_N=E U^N=prod_j (alpha_j)_N. For g(s)=a s^D+sum_{k=1}^D c_k s^(D−k), a≠0,D>=1, choose C>=0 such that |c_k/a|<=binom(D,k) C^k for all k. Let beta=prod_j min(1,alpha_j), T=C/beta. Then for N=Dm>=2,
   | E[g(U)^m]/(a^m M_N) −1 | <= exp(T(2/N)^(h−1))−1
                                      +exp(T)(2/N)^((h−1)floor(N/2)).
In particular it is <1/2 whenever N>=8 max(T,1). Thus every sufficiently large marked radial moment is nonzero, with an explicit coefficient-size threshold, not merely an asymptotic. No rationality assumption on alpha_j.

Proof: coefficientwise absolute majorant of g(s)^m normalized by a^m is (s+C)^N. The error from the top term is bounded by
   sum_{k=1}^N binom(N,k) C^k M_(N−k)/M_N.
For each shape alpha, every descending factor alpha+i (integer i from N−k to N−1) is >=min(1,alpha)*(i+1), so
  M_(N−k)/M_N <= beta^(−k) ((N−k)!/N!)^h.
The sum is therefore at most sum_{k>=1} T^k/k! [(N−k)!/N!]^(h−1). For k<=N/2 the descending factorial ratio <=(2/N)^k; for larger k the first floor(N/2) factors supply (2/N)^floor(N/2). This gives the two displayed terms. Under N>=8max(T,1), h>=2, first term <=e^(1/4)−1<0.285; second <=exp(N/8)*(1/4)^floor(N/2) <0.024 for N>=8 (decreases separately on even and odd N, check N=8,9). Hence total <1/2. For g constant nonzero all moments trivially nonzero. For C=0 the normalization is identically1.

The radial response asymptotic is stronger than mere nonvanishing:
   E[g(U)^m]/(a^m M_(Dm)) = 1+O_(g,alpha,h)(m^(1−h)).
The phase correction exp(b1/D) of the one-gamma model disappears entirely when two or more independent radial factors multiply. This directly follows from the estimate; the rare small-radius tail cannot hide a complex cancellation. No claim about arbitrary mixed angular support when gamma shapes irrational.

Consequently for a one-angle variable with radius-squared U, if all support charges of P are weakly nonnegative (or weakly nonpositive) and moments vanish, the charge-zero polynomial g must vanish, since angular averaging of P^m equals g(U)^m. Strict separation gives the same marked threshold as Wilson, m>deg Q; no all-complex Hankel shortcut. This is the arbitrary-irrational-shape sign-coherent extension which S411's p-adic argument did not cover.

Exact checks: Gaussian-integer coefficient polynomials D=1..4 with lower coefficients alternating signs ±c, imaginary parts 0/1, c=1..4, h=2,3 exponential factors, powers m<=32 satisfying N>=8(c+1): all 600 exact coefficient contractions verified 4|E[g^m]−M_N|²<M_N². Only the bound, not the arithmetic grid, proves the general claim.
