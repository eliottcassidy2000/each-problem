# Cyclotomic geometric zeta: level-m modular unit and Fricke reciprocity

Source [Kaczynski's actual Phi3 geometric-zeta proof](https://github.com/eliottcassidy2000/each-problem/commit/c96c9adf04981fc560e733c206f6fc31a34dccb9). Standard eta product and eta transformation: [NIST DLMF 23.18](https://dlmf.nist.gov/23.18) and [27.14](https://dlmf.nist.gov/27.14).

Let m>1 be squarefree, L>0, q=e^L, tau=iL/(2pi), d=phi(m). Define Z_m(s;L)=sum_{k>=0} Phi_m(e^(kL))^(-s). Positive real arguments have positive values. Expanding Phi_m(x)=x^d Phi_m(1/x) and the analytic reciprocal polynomial at x=0 gives the same locally normally convergent geometric continuation as in the source. Near zero,
 Z_m = 1/(d L s)+1/2+C_m(L)s+O(s²),
 C_m(L)=dL/12-log Phi_m(1)-sum_{k>=1} log Phi_m(e^(-kL)).
This follows by extracting the k=0 term, subtracting the pure geometric progression for k>=1, differentiating the normally convergent remainder. No full pole noncancellation claimed for general m.

By the cyclotomic product with Möbius exponents,
 R_m(tau)=product_{a|m} eta(a tau)^{mu(m/a)},
 P_m(L)=product_{k>=1} Phi_m(e^(-kL))=exp(dL/24) R_m(tau).
Thus C_m(L)=dL/24-log Phi_m(1)-log R_m(tau).
The 24th power R_m^24 is a literal weight-zero modular unit on Gamma_0(m), not a numerical analogy: write it as the product of discriminants Delta(a tau) with exponents mu(m/a). For a|m a matrix in Gamma_0(m) induces the integral determinant-one matrix [A,aB; C/a,D] on a tau, so every factor acquires the same automorphy multiplier (C tau+D)^12; exponents sum to zero. Delta is nonzero in the upper half-plane and has finite cusp orders.

## Fricke pairing
Put L'=4pi²/(mL), so tau'=-1/(m tau). Eta inversion gives
 R_m(tau')=c_m R_m(tau)^{mu(m)},
 c_m=product_{e|m} e^{mu(e)/2}.
Indeed eta(a tau')=sqrt(-i (m/a)tau) eta((m/a)tau); weights sum zero. Squarefree m with at least two prime factors has c_m=1, since the exponent of each prime is -(1-1)^(omega(m)-1)/2=0. For a prime p, c_p=p^(-1/2).
Write B_m=C_m-dL/24+log Phi_m(1)=-log R_m(tau). Then
 B_m(L')=mu(m) B_m(L)-log c_m.
In particular for all primes p,
 C_p(L)+C_p(L')=(p-1)(L+L')/24 - (3/2) log p.
At the Fricke-fixed L=2pi/sqrt(p), this evaluates
 C_p=(p-1)pi/(12 sqrt(p)) - (3/4) log p.
For p=3 this is pi/(6sqrt(3))-(3/4)log3, and p=11 gives 5pi/(6sqrt(11))-(3/4)log11. For squarefree m with an odd number >=3 of prime factors, B_m at the fixed point is exactly zero, and C_m=d pi/(12 sqrt(m)); for an even number of primes the relation is symmetric and gives no fixed-point evaluation.

At p=3, R_3^24 has cusp-infinity zero order 2; at p=11, R_11^24 has order 10. This follows from the leading q-Fourier exponents. These are genuine level-three and level-eleven modular functions; the level-eleven unit is not itself the weight-two newform. No inference about tournament Hamilton counts, RH, or rationality of Z_m(1) follows.
