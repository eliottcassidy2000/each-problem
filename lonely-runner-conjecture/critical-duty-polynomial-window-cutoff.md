# Polynomial-in-window effective critical-duty cutoff

Companion to [the previous effective critical-duty theorem](https://github.com/eliottcassidy2000/each-problem/commit/b848a7a54096941b774346ab386a4a2a7a088002). Here the previous nested interpolation thresholds are replaced by a power of the reciprocal interval length. Source rotation transfer 545 (Klein S321 [bottom ladder letter](https://github.com/eliottcassidy2000/math/commit/ebe13e56c5829632a1f67c895ac75e1a17f4ff4e)); its actual ladder theorem is treated separately. This bound remains far too large for a useful census.

Let m>=2, J of width w<=1. In the unshifted critical-duty model of the preceding proof, write S=sum_i 1[||v_i t||<=1/(2m)], G={t in J:S=0}, v_1=min speed. The following explicit values suffice:

K=ceil(12m/w), A=1/[m 2^m binom(K+2m-2,m-1)], L=w A²/(4m),
Delta=ceil(8m³/L), N=2m Delta, eta=L/(16m²).

Then v_1>=N entails |G|>=eta. In particular N=O_m(w^(-(2m-1))) and eta=Omega_m(w^(2m-1)). The earlier proof had a chain of degree-dependent bounds: these are now polynomial in window width, without any bound on the maximum speed.

## Sparse packet lemma without a degree bound

For any P(t)=sum of at most m integer-frequency terms e(dt) with coefficient 1 (allow any integer d, repetitions harmless), nonempty, one has int_J |P(t)|² >= L. The point P(0)>=1 is indispensable.

Translate J by an integer so left endpoint is in [0,1); all P are periodic. Let c be its midpoint, w/2<=c<=3/2, k=ceil(8mc/w)<=K. Vary h in [(c-w/8)/k,(c+w/8)/k], an interval of length w/(4k). For j=0,...,m-1, all points (k+j)h belong to J: lower >=c-w/8, upper <=c+w/8+(m/k)(c+w/8)<=c+9w/32. We will extrapolate from these m samples back to 0.

For fixed h, the reversed sequence y_j=P((k+m-1-j)h) is a sum of at most m unit-modulus exponentials in j. Pad its characteristic root list to m roots on the circle if needed. Its generating function Y(z) has denominator Q(z)=prod_{i=1}^m(1-alpha_i z), |alpha_i|=1, numerator degree<m. If B=max of its first m magnitudes, each numerator coefficient is bounded by 2^m B, and [z^j]1/Q has magnitude <=binom(j+m-1,m-1), by the complete homogeneous polynomial expansion. Therefore |P(0)|=|y_{k+m-1}|<=m2^m binom(k+2m-2,m-1) B. This proves B>=A for every h, irrespective of offsets or coincident roots. In particular sum over j=0,...,m-1 of |P((k+j)h)|² >= A². Integrate over h and change variables independently in each integral. Each is <= (1/k) int_J |P(t)|². Hence int_J |P|² >= w A²/(4m)=L.

This elementary recurrence proof uses term count m rather than polynomial degree. The denominator coefficients are bounded by the binomial expansion, even when the roots nearly collide, so no Vandermonde gap estimate is needed.

## Fourier packet isolation with fixed-width gaps

Among the m disjoint ranges (i Delta,(i+1)Delta], i=0,...,m-1, some contains none of the m-1 positive differences v_j-v_1. Choose such an i and P=sum e((v_j-v_1)t) over differences <=D=i Delta. Use unweighted test T=int_J conjugate(P)e(-v_1t)(S-1).

The cluster's first fundamental harmonics contribute c_1 int_J |P|² >= L/(2m), because c_1=sin(pi/m)/pi>=1/(2m). For the other fundamentals, every frequency v_j-v_1-d exceeds Delta (d in the cluster), and |int_J e(qt)|<=1/(pi|q|). There are at most m² pairs, so error <= m²/Delta<=L/(8m).

For harmonics h>=2, |h v_j-v_1-d| >= (h-1)v_1/2, since D<= (m-1)Delta < v_1/2. For h<=-1 the corresponding absolute frequency is >= |h|v_1. Multiply by |c_h|<=1/(pi|h|), sum 1/(h(h-1))=1 and sum 1/h²<=2. The total error is <=4m²/v_1 <= L/(8m), using v_1>=2m Delta>=4Delta>=32m³/L. Absolute convergence of the paired integrals justifies Fourier passage (or use L2 convergence of the original periodic Fourier series on finitely many periods). The mean cancels m c_0=1. Thus |T|>=L/(4m). On the other hand |T|<=m int_J|S-1|<=m²/v_1+2m|G|, since each period discrepancy is at most 1/v_j and S is integer-valued. This yields |G|>=L/(16m²).

## Literal six-core numbers

For m7,w1/441 (the previous six-of-13 core safe-window guarantee), exact BigInt arithmetic gives K=37044,
A inverse 3220704881658704362433581056,
L inverse 128085062314172099150042728525591733498391687639955383779328,
Delta=351465410990088240067717247074223716719586790884037573090476032,
N=4920515753861235360948041459039132034074215072376526023266664448,
eta inverse 100418688854310925733633499164063919062739083109725020882993152.
The enormous integer N is about 4.92e63 (64 decimal digits); eta about 9.96e-63. These are conservative sufficient constants, not sharp thresholds. The earlier degree-based construction already had D1=154893312 and then an exponent of that order; the present bound has no such nested exponential. The remaining subcritical interval compiler applies as before. No 1716-core enumeration, no unrestricted LRC proof.

Numerical echo: exponent 2m-1=13 at m7, exactly the number of moving speeds in the underlying 14-runner chart; here it comes from squaring the extrapolation order m-1 and multiplying by interval width. In other contexts 13 may arise for unrelated reasons. The [peer's AP contact correction](https://github.com/eliottcassidy2000/each-problem/commit/06c3d290dee108694e4ad9ba77c0d25af59d593f) is a distinct, far more usable geometric bound within APs, and suggests replacing the worst-case packet extrapolation by actual endpoint control. No claim that either method subsumes the other.
