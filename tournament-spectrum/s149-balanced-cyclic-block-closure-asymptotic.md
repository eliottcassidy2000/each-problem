# S149 — balanced cyclic tournament count asymptotic and closing-path fraction

Status: proved from an elementary lattice renewal estimate for the actual three-transitive-block tournament family. Not general Hamilton count spectrum completeness.

Source [S149 cyclic composition EGF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/compositions/COMPOSITION.md) gives H(a,b,c) for transitive blocks A->B->C->A. Let H_n=H(n,n,n), and C_n be the number of directed Hamilton cycles modulo cyclic rotation, with reversal not identified. Put rho=log 2 and sigma²=2rho(1-rho). Then
```
H_n ~ [9/(2 pi sqrt(3) sigma² n)] (n!)³ rho^(-3n),
3n C_n / H_n -> 2rho/3.
```
Thus the cyclic subclass has a nontrivial limiting fraction of nonclosable paths, exactly 1-2log(2)/3, rather than every Hamilton path closing. The earlier S142 active-port formula charges this mass directly. This connects S124 renewal scale profiles, S142 closure defects, and S145 named cyclic quotient, with the actual path/cycle weighting retained.

## Cycle generating function
Write u=e^x-1, v=e^y-1, w=e^z-1. Every cycle uses equal positive numbers k of runs from each block. Choose a start at the beginning of an A-run: ordered run partitions contribute (uvw)^k, and each unrooted cycle is counted k times. Hence its exponential generating function is -log(1-uvw), restricted to positive block orders. In particular
```
C(a,b,c)=sum_(k>=1) (k!)³/k * S(a,k)S(b,k)S(c,k).
```
Let D=x∂x+y∂y+z∂z. Then (a+b+c)C(a,b,c), the number of closable directed words, has EGF
(x e^x v w + y e^y u w + z e^z u v)/(1-uvw).
The source EGF for H has numerator e^(x+y+z)+uvw over the same denominator. At the positive symmetric singular point (rho,rho,rho), the two numerators are 6rho and 9 respectively.

## A direct renewal asymptotic
Define a positive-integer random variable X by P(X=j)=rho^j/j!, j>=1. This is normalized because e^rho-1=1. Its mean mu=2rho and variance sigma² above. Let p_k(a)=P(X_1+...+X_k=a), with p_0(0)=1. Independently for each coordinate,
```
U(a,b,c)=sum_(k>=0)p_k(a)p_k(b)p_k(c)
        =rho^(a+b+c) [x^a y^b z^c] 1/(1-uvw).
```
For every fixed integer offsets i,j,l,
```
U(n-i,n-j,n-l) ~ 1/(2 pi sqrt(3) sigma² n).
```

Details of the lattice estimate: characteristic function E exp(itX) is analytic, modulus strictly less than 1 on compact subsets of [-pi,pi] away from 0 (support includes all positive integers). Near zero, its logarithm is i mu t-sigma² t²/2+O(|t|³). Fourier inversion with t scaled by k^-1/2 gives the local normal estimate
p_k(a)=(2 pi sigma² k)^(-1/2) exp(-(a-mu k)²/(2sigma² k))+o(k^-1/2),
uniformly when (a-mu k)/sqrt(k) is bounded. To control the tails, for a/k near mu use the exponential tilt having mean a/k. Its variance is bounded above and below on this compact tilt range; the same Fourier modulus bound gives a uniform C/sqrt(k) for the tilted atom. Undoing the tilt yields p_k(a)<=C k^-1/2 exp(-c(a-mu k)²/k), by Taylor convexity of the log moment generating function. For a/k separated from mu, a fixed positive or negative tilt bounds the probability by exp(-c n) when a is in [n/2,n] and k is outside a fixed relative neighborhood of a/mu. This includes k very small, by the positive tilt, and k>n is impossible when a<=n. Hence in the diagonal sum, k outside O(sqrt(n)) of n/mu contributes at most a Gaussian tail of order 1/n, tending to zero relative to 1/n as the window constant grows. All these estimates follow from the displayed analytic moment generating function (exp(rho e^t)-1); no counting conjecture is used.

Inside the central window write k0=n/mu and t=(k-k0)/sqrt(k0). The product of the three local normal terms is
(2 pi sigma² k0)^(-3/2) exp(-3mu²t²/(2sigma²))(1+o(1)).
Fixed offsets do not change this limit. Its Riemann sum is
k0^-1 (2 pi sigma²)^(-3/2) sqrt(2 pi sigma²/(3mu²))
=1/(2 pi sqrt(3) sigma² n),
as claimed.

## Moving numerator justification
For any entire numerator F with nonnegative coefficients, such as the two numerators above, multiplying by F convolves U with weights rho^(i+j+l)[x^iy^jz^l]F. The sum of these weights is F(rho,rho,rho). The same one-coordinate tail estimate gives U(a,b,c)<=C/n uniformly when all a,b,c in [n/2,n]: use a to localize k and bound the other two atom probabilities by C/sqrt(k) via Fourier inversion; sum over k. For shifts exceeding n/2 the weights have an exponentially small total because F is entire and nonnegative, while U<=n+1 trivially. Dominated convergence on the remaining shifts now proves that the coefficient asymptotic is multiplied by F(rho,rho,rho). Restoring factorials gives both asserted limits.

## Thin-arm contrast
If b,c>=1 are fixed, m=min(b,c), the source's Stirling formula gives
H(a,b,c) ~ (m!)² S(b+1,m+1)S(c+1,m+1)(m+1)^a,
C(a,b,c) ~ (m!)²/m S(b,m)S(c,m)m^a,
as a->infty. This follows by the leading j^a term of the standard finite-difference Stirling sum; m=1 is allowed, with C constant. The closable path fraction (a+b+c)C/H therefore tends to zero exponentially in this unbalanced family. Balanced and fixed-arm limits are genuinely different observers; neither alone prices an arbitrary sequence of aspect ratios.

The limiting positive fraction in the balanced family may be useful for Chan–Pak homogeneous construction obstructions, but it does not create a missing prime-count witness or settle general tournament class parity.


Exact BigInt Stirling recurrence controls (ratios truncated to six decimals): n=5,10,20,40,80 give 0.559177,0.511644,0.487220,0.474739,0.468438, respectively, compared with the proved limit 0.4620981204… .