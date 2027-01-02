# S79 exact signed Eulerian residue banks, with zeta and quadratic L amplitudes

Source [recurrence_dynamics.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/recurrence_dynamics.py), 22,169 characters fully read. Its claim that the alternating Eulerian sum always vanishes for n>=2 is false (it vanishes only in positive even orders). A more informative result reads the entire modulo-three descent distribution of permutations, equivalently of oriented orderings of a transitive tournament.

Let A_n(t)=sum over permutations t^(number of descents) and C_j(n) count permutations with number of descents congruent j mod3. Write omega=e^(2 pi i/3), rho=2 pi/(3 sqrt3), p=n+1. Then for n>=1,
    A_n(omega)/n! = rho^(-p) exp(i(n-1) pi/3) D_p,
where
    D_p=(1-3^(-p)) zeta(p)  for p even,
    D_p=L(p,chi_3)          for p odd.
Here chi_3 is the real nonprincipal character modulo3 (1 at residue1, -1 at residue2). Both amplitudes are positive. For n>=1 the unique residue j0 with 2 j0=n-1 mod3 has
    C_j0(n)/n! = [1+2*(-1)^(n-1) rho^(-p) D_p]/3,
while each of the two other residues has
    C_j(n)/n! = [1-(-1)^(n-1) rho^(-p) D_p]/3.
Thus the two noncentral bins are exactly equal for *every* n. The central bin is strictly largest for odd n, strictly smallest for even n. The absolute normalized discrepancy of the unique bin from the other two is exactly rho^(-p) D_p. At root order3, the zeta versus quadratic-L alternation is a genuine arithmetic identity, not a numerical coincidence with Coxeter or musical data.

Proof. The classical Eulerian exponential generating function is
    sum_(n>=0) A_n(t) x^n/n! = (1-t)/(exp((t-1)x)-t).
It follows for example by the descent insertion recurrence or the identity A_n(t)/(1-t)^(n+1)=sum_(k>=0)(k+1)^n t^k. For t=e^(i theta) !=1, put x_l=i(theta+2pi l)/(t-1). Using 1/(exp(v)-1)=(coth(v/2)-1)/2 and the standard paired partial fraction expansion of coth (from the sine product), the coefficient for n>=1 is
    A_n(t)/n! = t^(-1) sum_(l in Z) x_l^(-n-1).
Equivalently each pole has residue -1/t; the coefficient series is absolutely convergent since n+1>=2. At theta=2pi/3, x_l=rho exp(-i pi/3)(1+3l). Hence its inverse-power sum is as stated: the signed residue class1 sums over positive integers congruent1 and negative integers of absolute value congruent2. For even p this gives all positive integers not divisible by3, for odd p their difference, L(p,chi_3)>0 by pairing each 3m+1 with 3m+2. Discrete Fourier inversion yields the C_j formulas (the central cosine is (-1)^(n-1), the others minus half of it).

At t=-1 the EGF is 1+tanh x. Thus A_n(-1)=0 for even n>=2, and for odd n
    A_n(-1)/n! = (-1)^((n-1)/2) * 2*(2/pi)^(n+1)*(1-2^(-n-1))*zeta(n+1),
the signed tangent number formula obtained by the same pole sum at theta=pi. This is the correct alternating evaluation; Dehn-Sommerville symmetry alone gives only the even-order cancellation, not a universal zero.

The exponential rate of the modulo-three normalized discrepancy is 3 sqrt3/(2pi), and the parity-discrepancy rate is 2/pi. These are two exact spectral-type clocks on the marked descent distribution. They apply to the transitive tournament (an arbitrary tournament's permutation ascent polynomial is different), and do not settle a general Chan-Pak inequality. Other source inaccuracies include labelled 2^binom(n,2)>n! already at n=3, not n=10 (the distinct *unlabelled* threshold is a separate question), and rational angles having algebraic trigonometric values at all rational multiples, while Niven concerns rational values.

S79 partial: six of ten original scripts fully read; cursor not advanced.
