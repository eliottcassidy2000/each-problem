# Adaptive Collatz affine-budget constant and exponential boundary profile

This sharpens Ramanujan's adaptive-word renewal bound (Slack message 1798528512.327299 and scope correction 1798528523.379869) alongside the fixed-depth [counting optimization](https://github.com/eliottcassidy2000/each-problem/commit/1f53b8047832f139bb27c4200b27c30627222096).

For A>0 put
```
W(A) = sum_{R>=1} 3^(-R) binom(floor(log_2(A 3^R)), R),
```
where the binomial vanishes when the top is below R. This counts residue cylinders with multiplicity, weighted by 3^(-R), for all positive exponent words of multiplier 2^K/3^R<=A.

**Theorem.** W(A)/A -> 1/log(4/3) as A->infinity. Thus the union bound necessary for full Haar residue-space coverage of one class modulo odd M yields the asymptotic necessary affine-multiplier cap
```
liminf_{M->infinity} A(M)/M >= (2/3) log(4/3) = 0.1917880483...
```
This is a necessary condition, not an existence or covering theorem.

Moreover, if a word is drawn with weight 3^(-R)/W(A) from the entire feasible word bank, its logarithmic deficit log(A)-log(2^K/3^R) converges in distribution to Exp(1). Equivalently its multiplier divided by A converges to uniform [0,1]. This is a counting distribution, not the distribution of a positive Collatz trajectory.

## Proof

Take independent geometric exponent increments k>=1 with probability 2^(-k). Write X=k log 2-log 3, S_R=sum X. Its mean is mu=log(4/3)>0. Its additive lattice span is zero: two successive possible values differ by log 2, and one is log 2-log 3, whose ratio to log 2 is irrational by unique factorization. The increments have exponential tails and finite moments.

With t=log A, each word's probability times exp(S_R) is exactly 3^(-R), so
```
e^(-t) W(e^t) = sum_{R>=1} E[g(t-S_R)],
g(u)=e^(-u) 1_(u>=0).
```
Apply the nonarithmetic key renewal theorem for real random walks with positive drift, in [Alsmeyer, Renewal Theory, Theorem 4.2.1](https://www.uni-muenster.de/Stochastik/alsmeyer/Skripten/rt_book.pdf#page=107). The function g is directly Riemann integrable on the real line: its one jump is harmless and its positive tail is geometric in grid cells. Including R=0 adds only exp(-t), hence the limit is integral(g)/mu=1/mu.

For the residue-space statement, a depth-R word maps an initial residue class to one particular 3-unit target residue modulo M3^R, by the affine carry formula. Its relative Haar measure among 3-unit targets is 3/(2M3^R). The union bound is therefore 3W(A)/(2M). Full coverage forces W(A)>=2M/3, so A tends to infinity as M does, and substituting the asymptotic proves the stated lower bound. Bounded-depth physical ancestor compilers also imply the necessary Haar covering by finitely many residue cylinders after converting the cap to the affine multiplier via the bounded carry argument. No implication from an unbounded-depth physical ancestor guarantee is claimed.

The deficit law follows for every fixed a>=0 by W(A exp(-a))/W(A)->exp(-a); equivalently P(multiplier/A<=u)->u for 0<u<=1.

## Reproducible numerical calibration

For powers A=2^j use exact integer floors B=(bitlength(2^j 3^R))-1; evaluate the binomials numerically via log factorials. The omitted normalized tail over R>N has explicit bound sqrt(A) q^(N+1)/(1-q), where q=sqrt(3)/(2sqrt(2)-1)<1. Indeed e^(S_R-t)1_(S_R<=t)<=e^((t-S_R)/2) and E exp(-X/2)=q.

At N=4000, j=5,10,20,40,80,160,320, the normalized sums are approximately 3.4643501,3.4861360,3.4869841,3.4838883,3.4712808,3.4824596,3.4808958. The last tail bound is below 2.3e-45; earlier ones smaller. These are floating-point calibrations, not an exact rounding certificate. The limit is 3.4760594968.

## Boundary interpretation

This gives a literal discrete-to-continuous transition: a multiplicative epsilon shell at the top of the word bank has limiting mass epsilon, and a log-width epsilon shell has mass 1-exp(-epsilon). It is valid for any fixed epsilon, including Cassidy's proposed small scale, but gives no privileged transcendence or Hardy circle discrepancy conclusion.

Archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354).

Scope: the union bound counts overlaps rather than removes them; neither actual adaptive optimality nor arbitrary unbounded-depth coverage of the countable positive integers nor ordinary Collatz convergence follows.