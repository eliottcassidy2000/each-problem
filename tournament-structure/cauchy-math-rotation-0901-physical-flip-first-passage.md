# S92v — exact first-passage kernel, not relaxation time

**Proved.** [Archived S92v](https://github.com/eliottcassidy2000/math/commit/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0) identifies the inverse spectral gap with expected time to reach a class. These are different quantities. Work with the physical random arc-flip chain, not the uniform-neighbor simple graph.

Write M=binom(n,2), X={0,1}^M, and O_T the orbit of a labeled representative of class T under S_n. Its mass is pi_T=|O_T|/2^M=n!/(|Aut T|2^M). Define the Krawtchouk polynomial K_k(d)=sum_j (-1)^j binom(d,j)binom(M-d,k-j), and the centered cube Green kernel

    G(d)=2^(-M) sum_{k=1}^M M K_k(d)/(2k).
    Z(S,T)=sum_{y∈O_T} G(d_H(x,y)), x any representative of S.

Then, exactly,

    E_S tau_T = [Z(T,T)-Z(S,T)]/pi_T,
    E_pi tau_T = Z(T,T)/pi_T,
    E_T tau_T^+ = 1/pi_T.

These first-passage times are in physical flip steps, tau_T includes time zero. Proof: on the cube the Walsh character of support k has P eigenvalue 1-2k/M. Therefore G is the kernel of (I-P)^(-1) on the mean-zero space, zero on constants. Summing over the target orbit gives the corresponding quotient kernel; relabeling invariance ensures the formula is independent of representative. Let h(S) be the first displayed expression. It vanishes at T, and (I-P)h(S)=1 for S≠T, since (I-P)Z(S,T)=1_{S=T}-pi_T. Finite irreducibility gives uniqueness of the Dirichlet solution. Summing h over pi removes Z's mean-zero part. The return formula is Kac's recurrence identity (also 1+sum_U P(T,U)h(U) by the same Poisson equation at T). Periodicity of labeled cube causes no obstruction to this algebraic inverse.

## Uniform asymptotic beyond the cube distance formula

For every target class T, uniformly as n→∞,

    E_pi tau_T = (1+O(sqrt(log n/n))) |Aut T| 2^M / n!.

To prove this, set f=1_{O_T}. Its Fourier level masses normalized by pi_T are a_k= (sum_{|A|=k} fhat(A)^2)/pi_T. Parseval gives sum a_k=1, a_0=pi_T. Then Z(T,T)=sum_{k>=1} a_k M/(2k), either by the above Green identity or the conditional average of Gf on O_T. Each Fourier coefficient has magnitude ≤pi_T, hence for any epsilon>0,

    sum_{|k-M/2|>epsilon M} a_k
      <= pi_T sum_{|k-M/2|>epsilon M} binom(M,k)
      <= 2 n! exp(-2 epsilon^2 M).

The last step is the elementary binomial Chernoff bound and uses |O_T|≤n!, not any generic automorphism assumption. For sufficiently large n take epsilon=sqrt(2 n log n/M), which tends to zero. The tail is ≤2 exp(-3 n log n); multiplying by the maximal M/2 for k≥1 still tends to zero faster than epsilon. On the central band M/(2k)=1+O(epsilon), so Z(T,T)=1+O(epsilon), uniformly in T. This proves the stated asymptotic. A stationary target search is exponentially expensive in n² even though relaxation is polynomial: inverse gap is not a first-passage budget. No greedy strategy guarantee follows.

## Exact finite replay

Use representatives and transition multiplicities from [transfer 900](https://github.com/eliottcassidy2000/each-problem/commit/fa3364b57c8fe3350d2c15649fdfb5e715205c2b). Enumerate each target orbit via all 5! permutations. Evaluate G at each d using common denominator 2*2520*1024. Evaluate h using the exact orbit mass. Every one of 132 rational Poisson equations (12 targets ×11 non-targets) passes. The target mask, stationary-mean hit time, and hit time from transitive mask 0 are:

```json
[[0,"947/72","0/1"],[2,"3437/120","793/30"],[4,"3679/360","488/45"],[5,"617/24","47/2"],[8,"635/72","191/18"],[9,"3679/360","488/45"],[10,"523/72","59/6"],[11,"3437/120","793/30"],[12,"691/72","40/3"],[40,"641/24","91/3"],[41,"611/72","37/3"],[76,"3275/72","905/18"]]
```

For example the regular five-site mask 76 has stationary hit time 3275/72 and from transitive 905/18; the archived M/4=5/2 is neither.

## Archive bridges

[The Krawtchouk coordinate reflection](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/krawtchouk-coordinates-of-tournament-space.md) suggests a single radial coordinate; the correct class kernel must sum over the literal orbit with all levels. [Rooted perspective Burnside layers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md) resolve the orbit-size correction exactly. [First-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) keeps the return event distinct from marginals. Weil's [fixed-odd-clock carry mixing](https://github.com/eliottcassidy2000/each-problem/commit/6e3417fa11362694715fc6763c7622a4adf3bcdf) illustrates precisely the separate issue: ensemble mixing is not a certificate of orbit selection or hitting. The tournament chain's exact first-passage law does not imply one-orbit descent for Collatz or Chan–Pak.
