# Transfer 660 — KPS S113: exact Delannoy diagonal-count Bernoulli factorization

Historical source https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1. Its diagonal-step verification was finite; here is a complete distribution law for every rectangle and a precise central limit. Historical OEIS submission is not undertaken; the mathematical verification is internal to the research repository.

Let D_{a,b}(t) count Delannoy paths from (0,0) to (a,b) with axial steps (1,0),(0,1) and diagonal (1,1), weighting each diagonal by t. A path with j diagonals has a-j east and b-j north steps, hence coefficient (a+b-j)!/[(a-j)!(b-j)!j!]. A separate expression follows from the bivariate series:
1/(1-x-y-txy) = sum_{k>=0} (1+t)^k (xy)^k/[(1-x)^(k+1)(1-y)^(k+1)].
Therefore
D_{a,b}(t)=sum_{k=0}^{min(a,b)} binom(a,k)binom(b,k)(1+t)^k.

## Exact distribution as a sum of independent bits
Without loss a<=b. From the standard finite Jacobi binomial expansion with parameters (0,b-a),
sum_k binom(a,k)binom(b,k) z^k = (1-z)^a P_a^{(0,b-a)}((1+z)/(1-z)).
Set z=1+t. All a Jacobi zeros y_i lie strictly in (-1,1), simple by orthogonality against the positive density (1+y)^(b-a) on (-1,1). Thus the zeros of D are t_i=-2/(1+y_i)<-1 and are simple. There is no lost zero at t=0: the apparent denominator is canceled by the prefactor, and D(0)=binom(a+b,a)>0.

For a uniformly sampled path, the count J of diagonal steps has generating function D_{a,b}(s)/D_{a,b}(1). Equivalently J is distributed exactly as sum of independent Bernoulli variables with probabilities
p_i = (1+y_i)/(3+y_i), i=1,...,a.
For any positive diagonal fugacity v, the tilted law D(vs)/D(v) has probabilities v(1+y_i)/(2+v(1+y_i)). This is a genuine all-rectangle Poisson-binomial representation and implies real-rootedness, simple roots, and log-concave unimodal counts. It does NOT mean the successive physical steps of the path are independent bits. The Jacobi zeros are the latent independent variables.

## Central diagonal: first finite correction, and local CLT
For a=b=n, constant-term extraction in the bivariate rational series gives
sum_{n>=0} D_{n,n}(t) z^n = (1-2(t+2)z+t² z²)^(-1/2).
One way to see this is replacing y=z/x and extracting the constant term from the geometric expansion in x+z/x of (1-tz)^(-1). Writing s=sqrt(1+t), the roots of the denominator are rho_+=(s+1)^(-2), rho_-=(s-1)^(-2), separated in modulus uniformly near t=1. At rho_+, the analytic factor is (1-rho_+/rho_-)^(-1/2)=(s+1)/(2 sqrt(s)). Consequently
D_{n,n}(t)=(s+1)/(2 sqrt(pi s n)) * (s+1)^(2n) * (1+O(1/n)),
uniformly for complex t in a small disk about 1; binomial coefficient asymptotics applied to the leading square-root factor and the analytic remainder give the stated uniformity. Differentiation using t d/dt, by the Cauchy estimate on a smaller disk, gives for uniform paths
E J = n(1-1/sqrt(2)) + 3/8 - 1/(2 sqrt(2)) + O(1/n),
Var J = n/(4 sqrt(2)) + 1/(8 sqrt(2)) - 1/16 + O(1/n).
Indeed the leading logarithm is 2n log(s+1); its first derivative is n(1-1/s), second n t/(2s³). The log-prefactor contributes half the leading derivative per site minus t/[4(1+t)], and the second derivative similarly minus t/[4(1+t)^2].

By the independent Bernoulli representation, with variance sigma_n² linear in n, the usual bounded-summand CLT gives (J-EJ)/sigma_n -> N(0,1). Berry–Esseen is O(n^-1/2) since the sum of third absolute centered moments is <= sigma_n². One also gets the uniform lattice local CLT: the centered characteristic function satisfies
|phi_n(u)| <= exp(-2 sigma_n² sin²(u/2)).
This follows by multiplying |1-p+p exp(iu)|² = 1-4p(1-p)sin²(u/2). On |u|<=pi the bound after scaling u=v/sigma_n is a fixed Gaussian envelope because sin(|u|/2)>=|u|/pi. Fourier inversion, CLT at fixed v and dominated convergence give
sup_j |sigma_n Pr(J=j) - (2pi)^(-1/2) exp(-(j-EJ)²/(2sigma_n²))| -> 0.
No Gaussian assumption on individual path geometry was needed.

## Exact historical checks
The old diagonal total is derivative D'_{a,b}(1), explaining THM-218's weighted binomial expression. At rectangular a,b=0..30, all 10,416 coefficient identities between the direct multinomial counts and the shifted binomial expansion were checked exactly. Central values at n=1 are D=2+t, one Bernoulli(1/3); at n=2, D=6+6t+t². The latter has roots -3±sqrt(3), consistent with the Jacobi formula. The older S113 W(19), W(20) counts are independently verified by the exact even-run recurrence from transfer 643 (https://github.com/eliottcassidy2000/each-problem/commit/c73a799fc3a329f409a76b13b5e4cc97c640f77e): 134345623603516190 and 2674426516381764744. The corrected golden-shadow CF [n-1;overline{n}] is also verified by transfer 659. These are distinct permutation and metallic registers, not interchangeable with the Delannoy distribution.

## Archive and peer bridges
- https://github.com/eliottcassidy2000/math/commit/b7167e2996d1bac2764555795a6bbd1db3571a83: THM-218 counts total diagonals; the polynomial now retains the entire distribution.
- https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1: independence-polynomial real-root barrier warns against generalizing the Poisson-binomial property to arbitrary tournament overlap graphs.
- https://github.com/eliottcassidy2000/math/commit/2a5966543b46ee80208a8066015d43c9414dc441: the x-Tribonacci transfer extracts a linear marked step register; the Jacobi factorization identifies the independent spectral components of a different exact register.
- https://github.com/eliottcassidy2000/each-problem/commit/14b84bd118639150e00a736c7b2ce7a63dd264ae: peer's diagonal Delannoy endpoint law observes just the last step; now the whole path's diagonal count has an exact Poisson-binomial law and local limit. The endpoint probability 3-2sqrt(2) is NOT the mean diagonal frequency per side 1-1/sqrt(2).

This does not establish a real-rootedness theorem for arbitrary tournaments, a prime-specific phenomenon, or new OEIS submission.
