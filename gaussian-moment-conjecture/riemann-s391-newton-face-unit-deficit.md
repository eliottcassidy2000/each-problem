# S391 transfer (869/5047): a Newton-face Gamma threshold

Source: [Klein S391](https://github.com/eliottcassidy2000/math/commit/32976ff1179bb189596e9f3919f65f084b157fd6). The conditional NC2 -> GMC2 arrow is retained; neither a Gaussian nullcone to Lonely Runner implication nor a general top-degree domination argument is established here. Instead we prove an unbounded-degree, arbitrary-complex-coefficient stratum of the Gaussian nullcone assertion, by pricing the exact entropy cost of replacing a monomial.

## Theorem (two-point leading face, unit deficit)

Let Z be a normalized circular complex Gaussian, E[Z^a conjugate(Z)^b]=1[a=b]a!. Write P as a finite complex polynomial in Z, conjugate(Z), combining like terms. A monomial has charge w=a-b and radial degree d=(a+b)/2. Suppose two nonzero terms have charges p>0 and -q<0, coefficients A,B. Let h(w)=D+lambda*w be the line through their (w,d) points. For each other term j, let delta_j=h(w_j)-d_j. Assume delta_j>=1. If g=gcd(p,q) divides every charge w_j with delta_j=1, then some residue class of powers has E[P^n] nonzero for every sufficiently large n in that class. In particular this conclusion always holds for strict deficits >1 (with no divisibility restriction). The theorem allows arbitrarily many lower terms and does not require bounded ordinary degree. The locations of the lower terms may extend outside the horizontal interval [-q,p].

If a polynomial in this family has all positive power moments zero it cannot have the stated straddling leading face. This proves a scoped NC2 exclusion, not the full NC2 or GMC2.

### Proof

Put M=p+q, alpha=q/M, beta=p/M, alpha_j=(w_j+q)/M, beta_j=(p-w_j)/M. Thus alpha_j+beta_j=1, and alpha,beta>0. If t_j copies of lower term j occur in a balanced n-word, the two leading counts must be
u=alpha*n-sum(alpha_j*t_j), v=beta*n-sum(beta_j*t_j).
They must be nonnegative integers. The charge constraint is equivalent to
sum((w_j+q)*t_j) = q*n mod M.
The balanced radial degree is D*n-Delta, Delta=sum(delta_j*t_j), automatically an integer >=0 whenever the counts are legal. D>0 by the straddle.

Fix arbitrary logarithms of A,B to define complex real powers. Normalize by the nonzero quantity
G_n = Gamma(n+1) A^(alpha*n) B^(beta*n) Gamma(D*n+1) / (Gamma(alpha*n+1) Gamma(beta*n+1)).
For each admissible tuple its contribution to E[P^n]/G_n is exactly
[Gamma(alpha*n+1)Gamma(beta*n+1)/(u!v!)] *
[Gamma(D*n-Delta+1)/Gamma(D*n+1)] *
prod[(c_j A^(-alpha_j) B^(-beta_j))^t_j / t_j!].
For illegal tuples set the contribution zero.

For fixed t, the gamma ratio asymptotic gives
contribution = (1+o(1))*prod[(x_j n^(1-delta_j))^t_j/t_j!],
where x_j = c_j A^(-alpha_j) B^(-beta_j) alpha^alpha_j beta^beta_j D^(-delta_j).
This is valid even for negative alpha_j or beta_j. For uniform domination, convexity of log Gamma gives Gamma(x+1)/Gamma(y+1) <= exp((x-y) psi(x+1)) for x>0, y>=0. At x=alpha*n or beta*n use psi(x+1)=log x+O(1/x). Since x-y is a fixed linear combination of t_j, the product is bounded by n^sum(t_j) times C^sum(t_j). Convexity between 0 and D*n also gives Gamma(D*n-Delta+1)/Gamma(D*n+1) <= Gamma(D*n+1)^(-Delta/(D*n)) <= (C'/n)^Delta by Stirling. Hence an absolute summable majorant prod[K_j^t_j/t_j!] whenever delta_j>=1. Dominated convergence on each fixed residue of n modulo M/g is justified; this is the crucial nonuniform-degree guard.

If all deltas>1, only t=0 survives, and n=0 mod M/g gives normalized limit 1. Otherwise define m=M/g and let J be the indices with delta_j=1. By the divisibility assumption, b_j=(w_j+q)/g is an integer on J. Set
F_r = sum_{t in N^J: sum b_j*t_j=r mod m} prod x_j^t_j/t_j!.
For n=s mod m, q/g is a unit mod m and the normalized limit is F_{(q/g)s}. Since sum_r F_r=exp(sum_j x_j) !=0, at least one residue has nonzero limit. All fixed critical tuples in this residue eventually meet positivity u,v>=0. This proves the theorem, including critical deficits with possible cancellation in one residue.

### Quantitative strict case

For delta_* = min delta_j >1, at n divisible by m the same majorant, keeping n^(1-delta_*) for every introduced term, bounds the sum over t!=0 by exp(K n^(1-delta_*))-1. Thus the relative error is O(n^(1-delta_*)), with K depending on P. It is not uniform over arbitrary coefficients or a vanishing face margin and is not the rejected Gamma-bridge domination. The "1" in the deficit threshold is the multinomial entropy cost per new term, versus the factorial payoff per lost radial unit.

### A critical face needs the named residue

Take P=Z^3*conjugate(Z)+Z*conjugate(Z)^3+c*Z*conjugate(Z). Here p=q=2, D=2, delta=1, m=2, x=c/4. The even limit is cosh(c/4), the odd limit sinh(c/4), with G_n as above. For c=2*pi*i, the even normalized limit is zero while the odd one is i. Thus even at the unit threshold the old coprime-pair clock alone may miss the leading mass; the adjacent residue can restore it. This does not assert a finite moment is exactly zero. The proof does not extend to delta<1 or critical terms in charge cosets outside gZ, where additional work is needed.

## Transfer connections

* [Pochhammer bridge, S128c121](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d): the single rising factorial separating angular and radial moments becomes a literal penalty per lost radial unit.
* [Klein S381 detection-depth obstruction](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): our asymptotic detection bound is coefficient-dependent, not the refuted degree-uniform finite bank.
* [Mac-mini S151 coprime return ledger](https://github.com/eliottcassidy2000/math/commit/f46895106a3eeda32479847e3fff909d48a53872): retain the residue of every lower monomial, rather than replace the coupled count by a maximum of pair clocks. The result does not prove the conjectured general max bound or LRC14.
* Peer [golden pressure freezing](https://github.com/eliottcassidy2000/each-problem/commit/d10c7d35b06f41fa6ad047f576ccfc80f01d8416) likewise isolates a real threshold by balancing the multiplicity cost against a per-branch power penalty. Here the exact finite cyclic filter at the threshold is the extra observable.

Open next: remove g-divisibility at delta=1, or handle a complete leading upper face containing three or more straddling monomials. Merely asserting domination is insufficient. For LRC the analogue is still a shared return-time problem and not a logical reduction from NC2.
