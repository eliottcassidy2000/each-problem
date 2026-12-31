# Logarithmic adaptive denominator from any fixed strict clearance
Gauss transfer 3355/5415, Klein 2026-07-05 S139.
Source https://github.com/eliottcassidy2000/math/commit/3dc8dd1cad3356181c9fa7e92669d5df07dbeaea rules out every FIXED denominator template. The marked divisor blockade https://github.com/eliottcassidy2000/each-problem/commit/e4f686859f188aa198fadacd4f2b46c6115d0b83 gives a sharp 12 log W obstruction even at near-half margin. The following theorem supplies a complementary logarithmic upper bound, over all denominator obstructions, provided there is a fixed positive margin of slack. It does not prove existence of the initial strict witness.

## Theorem
Fix n>=1, 0<=h<beta<=1/2, delta=beta-h>0. For every integer speed bank v=(v_1,...,v_n), max |v_i|=W>=1, with M(v)>=beta, there is a rational time a/q with margin STRICTLY greater than h and
 q <= 2 ceil(K log_2(nRW))+6
where
 m=ceil(2/delta), A=delta/(2m^n), R=ceil((5n/A)^2), K=((2R-1)^n-1)/2.
These deliberately large constants depend only on n and slack, not on speeds, their ratios, exact relations or gcd. In particular the denominator is O_(n,delta)(log(W+1)). The proof uses a finite Fourier window and elementary integer lcm estimate, not prime distribution.

### 1. Uniform physical safe mass at positive slack
Choose t0 witnessing beta. Partition the phase torus [0,1)^n into m^n half-open equal cubes of side 1/m. Let t,u be independent uniform times mod 1. With probability at least m^(-n), by Cauchy-Schwarz on the cube masses, the phase vectors v*t and v*u occupy the same cube. Their difference has every circular coordinate distance <=1/m<=delta/2. Since t-u is itself uniform mod1, the subset of times with all phase coordinates within delta/2 of zero has measure at least m^(-n). Translating by t0 yields actual physical margin >=h+delta/2 on at least this mass. This argument is on the image of the given one-dimensional trajectory, NOT a substitution of product Haar for its actual law. Exact rational relations are allowed.

Define F(x)=(min_i ||x_i||-h)_+ on the n-torus. It is nonnegative, at most 1/2, and 1-Lipschitz for the maximum circular metric. Thus integral_0^1 F(vt) dt >=A.

### 2. Finite signed trigonometric observer
Let K_R(x)=1/R * (sin(pi R x)/sin(pi x))^2 be the normalized Fejer kernel, Fourier support |k|<R, integral1. For 0<|x|<=1/2, K_R(x)<=1/(4R x^2) by sin(pi|x|)>=2|x|. Splitting at a=1/sqrt R shows E_K ||x|| <= a+1/(4Ra)<=5/(4sqrt R), using E||x||<=a+(1/2)Pr(||x||>a); this holds also for a>=1/2 by the trivial bound. Convolve F with the product of n kernels. The resulting real trig polynomial P has support |k_i|<R and uniform error <=5n/(4sqrt R)<=A/4 (since the max of coordinate distances is at most their sum).
Set Q(x)=P(x)-A/4. At every bad or merely h-tight x (F(x)=0), Q(x)<=0. On the actual time circle its integral is >=A/2>0. Thus positive Q is a certificate of strict physical margin. No assumption that the Fourier terms are independent is made.

### 3. Preserve every short relation exactly with one modulus
For all nonzero integer k with |k_i|<R and k dot v !=0, form P0 as the product of |k dot v|, using only one of each ± pair. Empty product is1. There are at most K factors, each <=nRW, so log2 P0 <=K log2(nRW). If q does not divide P0 it divides NONE of the individual nonzero dot products. For every Fourier term of Q, its average at a/q, a=0,...,q-1, is 1 when q divides k dot v and zero otherwise; the continuous-time average is 1 when k dot v=0 and zero otherwise. Hence these two averages coincide exactly whenever q does not divide P0. In particular they preserve even highly dependent physical clocks. Their common value is positive, so some a gives Q(v*a/q)>0. Reduction of a/q can only decrease its denominator.

For N=ceil(log2 P0)+3, the central binomial coefficient binom(2N,N) divides lcm(1,...,2N): at prime p each valuation summand floor(2N/p^j)-2floor(N/p^j) is 0 or1, and there are at most floor(log_p(2N)) terms. Since binom(2N,N)>=4^N/(2N+1)>2^N>P0 for N>=3, some 2<=q<=2N does not divide P0. This proves the displayed bound. No search through the full merge grid needed; factoring not necessary: enumerate q up to the bound and test residues of the finitely many short relations before evaluating the exact integer margin.

## Consequences and scope
* The S11 marked lower construction has margin tending to 1/2 while no denominator <=(12-o(1))log W works at all, so for fixed n=13 and fixed beta strictly below 1/2, logarithmic growth is genuinely necessary. This theorem shows that order is also sufficient at any fixed lower target h<beta, including nonzero near-danger obstructions; it does not determine the sharp leading constant.
* On the historical loose branch M>=2/25, there is an O(log W) certificate at lower target 1/14, since delta=3/350. It does NOT give a witness at the original threshold 2/25 if equality holds. Nor does it prove that branch is loose or a bounded height theorem. The source's fixed-Q refutation is correct, but the adaptive real-to-rational compiler gives a finite arithmetic replacement with a logarithmically growing denominator after uniform slack is known.
* A stronger purely algebraic implementation: instead of explicitly forming the possibly huge product, keep the nonzero short linear forms k dot v and scan a modulus that avoids dividing any. Every Fourier frequency is then exact. This is suitable for integer certifiers and for a future tighter sparse frequency bank.

Three archive lenses: [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [closed Bernoulli density moment](https://github.com/eliottcassidy2000/math/commit/ec53fa4cb08bd236cbc1adea97b052052b3e25bd). This complements Cauchy's new exact signed-resonance residue compiler, which likewise preserves the actual marked endpoints; our signed polynomial permits arbitrary short relations and exact aliases are the only ones excluded. No new Lean replay or unrestricted LRC proof.
