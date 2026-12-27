# A common binary suffix gives exact dyadic secants of the apex stock

The single-apex slope stock has affine rays \(A2^r-B(A)\), where \(B(2A)=B(A)\), \(B(2A+1)=B(A)+\lceil A/2\rceil\). This is the same binary observer used in the [single-apex coefficient work](https://github.com/eliottcassidy2000/each-problem/commit/39d8deb97fd2f2fb4d7393562d8341de492703ab); here we retain the integer intercept rather than its residues. For two distinct prefixes \(A,C\) the secant intercept
\[
 q=\frac{CB(A)-AB(C)}{C-A}
\]
gives an OCF collision at \(x=1/q>0\): swap two ray exponents between the two prefixes. The polynomial difference is \((A-C)(2^r-2^s)x(1-qx)\), so the polynomials are distinct, and their Hamilton counts differ if \(q\ne1\). Ordinal join realizes the two factors by actual tournaments; singleton padding equalizes the two orders.

## Common suffix formula

For a binary suffix \(L\) of length \(n\), let \(R_n(L)\) be its integer bit reversal, and \(\rho(L)=R_n(L)/2^{n-1}\). Put at least one zero separator between \(L\) and the high prefix \(H\). Then
\[
 B(2^\ell H+L)=B(H)+B(L)+2^{\ell-2}H\rho(L),
 \qquad \ell\ge n+1.
\]
To prove it, \(B\) is the weighted sum over pairs of one-bits separated by \(d>0\), with weights \(1\) for \(d=1\), \(2^{d-2}\) for \(d\ge2\), directly from its append-one recursion. All cross-suffix pairs are separated by at least two places, so their powers factor into the two displayed registers. Thus \(A=2^\ell H+L\) and \(C=2^{\ell+1}H+L\) have common line slope \(\rho(L)/4\) and secant intercept
\[
 q=B(H)+B(L)-\frac{L R_n(L)}{2^{n+1}}.
\]

For each \(n\ge2\) choose one \(H\) with \(B(H)\) a power of two greater than \(n\); the two-one prefix \(H=2^{j+2}+1\) has \(B(H)=2^j\). For a positive \(n\)-bit suffix ending in one, the displayed \(q\) is positive and its reduced denominator is **exactly** \(2^{n+1}\), since \(L R_n(L)\) is odd. To see positivity uniformly, \(L\rho(L)-4B(L)\le 2n\): the diagonal terms in the product are at most \(n\), the lower powers on the reversed inter-bit directions total at most \(n\), and the adjacent-pair adjustment is nonpositive. (Its sign is not needed for the argument.)

Fix the top \(n-m\) bits of the suffix with leading bit 1, where \(m=\lfloor n/2\rfloor\). Vary the low \(m\) bits through the odd integers. The integer numerator of \(q\) modulo \(2^m\) is \(-L R_n(L)\bmod 2^m\). The factor \(R_n(L)\bmod2^m\) is fixed and odd, so this numerator visits each odd class **exactly once**. Therefore every width gives at least \(2^{\lfloor n/2\rfloor-1}\) distinct positive exceptional fugacities whose reduced numerator is \(2^{n+1}\), and the odd denominators exhaust all odd classes modulo \(2^m\) within the constructed bank. This is an exact affine-intersection result, not a consequence of modular surjectivity of the individual slope stock.

For the contiguous suffix \(L=2^n-1\) one has \(B(L)=2^{n-1}-1\); the exceptional \(q\) simplifies to \(B(H)-2^{-n-1}\). For example \(B(H)=1\) gives fugacities \(2^{n+1}/(2^{n+1}-1)\) for every \(n\ge1\), so this mechanism realizes a nonunit numerator at every dyadic level. The general common-suffix formula was independently checked on all 2,047 odd \(n\)-bit suffixes for \(2\le n\le12\), using \(H=9\) for the identity check.

Archive comparisons: [the four-substitution horizon](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2991-L2998) distinguishes the exact covered family from all rational readings; [resolvent imaginary defect versus scalar correlation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42055-L42062) motivates preserving the phase before projecting; [deletion-contraction versus arithmetic reductions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68142-L68149) separates the exact integer binomial identity from congruence witnesses. No all-rational exception or Chan–Pak proof is claimed.
