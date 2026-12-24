# S6005 — Two scalar Fourier probes remove every Bernstein growth gap

Source: [exact Bernstein growth invariant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overnight_bernstein_and_nonabelian_prime_20261209/README.md). The source establishes limsup V_N^(1/N)=R, by rational rays and Vandermonde poles. We prove a genuine limit, an eventual two-sided exponential estimate with no sparse exceptional degrees, and an exact two-read coherent observer at the maximizing direction. This does not prove the necessary subexponential estimate for the actual primes.

## 1. The marked row and its coherent observer

Retain the source definitions, with t_lambda=a/(a-lambda), w_lambda=1/(a-lambda), a>1/4, and H_(j,k)=sum w t^j(1-t)^k. Merge multiplicities at coincident t; weights remain nonzero. The t's accumulate only at 0, and sum |w| is finite. Let
    R=max_t (|t|+|1-t|) if it exceeds 1, otherwise R=1,
    G_N(z)=sum_(j=0)^N binom(N,j) H_(j,N-j) z^j
          =sum_t w (1-t+zt)^N.
For |z|=1, both G_N(z) and J_N(z)=z G_N'(z)/N have magnitude <=V_N by their literal row coefficient bounds (0<=j/N<=1). The row mass satisfies V_N<=R^N sum|w|. On RH, V_N=m_0 (all row entries nonnegative).

Assume R>1, so R is attained by finitely many t. Choose one maximizer t*, and omega on the unit circle aligning omega t* with 1-t*. Then L(t)=1-t+omega t obeys |L(t)|<=R, equality at t*. It remains to prevent cancellation by any other aligned maximizer.

## 2. Exactly at most two aliases on the maximizing circle

If |L(t)|=R, equality in the triangle inequality requires t/(1-t)=r exp(i phi) with r>0 and the same phi=-arg omega for every aligned t. Since R>1, neither t=0 nor t=1 occurs. Substituting t=r exp(i phi)/(1+r exp(i phi)) gives
    R²=(1+r)²/(1+2r cos(phi)+r²).
Equivalently r/(1+r)² is fixed at this R,phi, so there are at most two positive solutions, reciprocal to each other. (The formula also covers phi=pi away from the inadmissible r=1). The other t if present is exactly 1-conj(t*). Their normalized marked proportions
    p(t)=omega t/L(t)=|t|/R
are distinct, except when they are actually the same t.

This is a geometric two-circle intersection, not a generic Vandermonde requirement; even infinitely many candidate zero atoms cannot create a third alias.

All unaligned atoms have |L(t)|<=R_0<R: only finitely many t away from 0, with L(t)->1 at the accumulation point. Hence their contributions to G_N are bounded by W R_0^N, and to J_N by W max|t| R_0^(N-1), where W=sum|w|. Increase R_0 to >1 if necessary.

## 3. Uniform growth, including every sufficiently large degree

If only t* aligns, |G_N(omega)|>=|w*|R^N-WR_0^N. If another b aligns, form the single marked difference
    J_N(omega)-p(b)G_N(omega).
The b contribution vanishes exactly. The t* contribution has magnitude |p(t*)-p(b)| |w*| R^N, and the remaining tail is O(R_0^N). Since the row coefficients of J-p(b)G are (j/N-p(b)) omega^j, they have absolute value <=1. Therefore that difference is bounded by V_N, with no extra norm penalty. For all sufficiently large N,
    c R^N <= V_N <= W R^N,
with c=|w*|/2 if there is no alias, or c=|p(t*)-p(b)| |w*|/2 if there is one. One can choose an explicit threshold by requiring the tail constant times (R_0/R)^N <= c. In particular
    **lim V_N^(1/N)=R, and lim (V_N-m_0)^(1/N)=R if R>1.**
The negative mass sum over negative entries is (V_N-m_0)/2; it has the same uniform exponential bounds. No choice of a sparse subsequence of derivative degrees can hide an off-line zero.

Even without knowing which alias is present, the TWO raw measurements G_N(omega), J_N(omega) guarantee max of their magnitudes >=c R^N/2 eventually. The physical first-moment read, not a second independent frequency, repairs the sole possible lost direction. Conversely subexponential growth along ANY unbounded subsequence of full rows is sufficient for RH. A fixed chosen direction need not detect all possible spectra; the maximizing direction in this theorem depends on the actual zero set. Finite Euler approximations must still pay their high-order error.

## 4. Synthetic geometry check and continuity

A simple alias t=1/4+i/2 and b=3/4+i/2 share R=(sqrt(5)+sqrt(13))/4 and the same coherent direction. Their p values sqrt(5)/(sqrt(5)+sqrt(13)) and sqrt(13)/(sqrt(5)+sqrt(13)) differ. In contrast a fixed scalar phase read without j/N has no such separating pair coordinate. The formula proves at most two aliases for every complex t. As an auxiliary floating geometry sanity check (not proof), checked all 360,000 ordered pairs of nonreal grid points x+i y, x in {-8,...,16}/8, y in {-12,...,-1,1,...,12}/8; among shared ellipse radius and direction, 576 ordered distinct aliases, each exactly reflected across Re t=1/2. The strict formula above avoids tolerance issues.

Connections: S5996 reciprocity cut code separates identical binary fibers; S5997 all-return observers show why a common coarse read loses a marked direction; S6002 cyclic phase Smith keeps the physical transport rather than just its character. Lagrange's two-lane Gaussian TV likewise needs width in one marked lane, a separate result, not a proof of this analytic bound. Euler's regular path-homology example uses forbidden-face equations to isolate a hidden class from a common word count.

## 5. A focused next analytical target

The archived uniform Euler-tail estimate gives a direct certification for the two complex probes as well: errors in either are bounded by 5^N epsilon, because coefficient magnitudes are at most one. The new lemma means a bound on their simultaneous response, across all directions, for even one unbounded sequence of sufficiently controlled degrees would settle the target. This is a stronger logical target than the earlier limsup certificate, not that required prime-side bound. In particular it does not reduce all derivative work to one fixed real moment or establish GRH.
