# Critical ternary Collatz-source clock: exact distribution and sharp heavy-tail constants

Source: [S94 valuation-tree clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/dynamics/VALUATION_TREE_CLOCKS.md). Under its punctured odd 2-adic Haar source law a=1+b+2G, b Bernoulli(1/3), G geometric on nonnegative integers with success probability3/4, all independent across processed tree vertices. Give a vertex three children if b=1 and zero otherwise. This is the auxiliary tree, not the Collatz orbit's termination event.

Let N be total population, V=sum of its accelerated division valuations, and H=N+V the literal odd-plus-division step count for the processed prefix. Then
```
P(N>=x) ~ 1/sqrt(pi x),
P(V>=x) ~ sqrt(2/pi) / sqrt(x),
P(H>=x) ~ sqrt(3/pi) / sqrt(x).
```
All three have finite nonnegative moments precisely for powers <1/2. In particular the almost-surely finite auxiliary tree can have infinite average clock, in contrast to S73's distinct native ROOT mixture moment threshold one.

## Population and exact conditional law
For population n=3k+1 there are k internal vertices and 2k+1 leaves. The number of ordered full ternary shapes is binom(3k+1,k)/(3k+1), by the cycle lemma (or ordinary Lagrange inversion on the ternary-tree generating equation). Each shape has probability (1/3)^k(2/3)^(2k+1), giving the exact law
```
P(N=n) = (1/n) binom(n,(n-1)/3) (1/3)^((n-1)/3) (2/3)^((2n+1)/3)
```
on n=1 mod3, and zero otherwise. Stirling's factorial formula gives P(N=n)~3/(2 sqrt(pi) n^(3/2)) along that arithmetic progression. Summing by integral comparison gives the stated population tail, since spacing three cancels the numerator factor three.

Given N=n, the G labels are still independent, as the whole tree shape depends only on b. Their sum Z has negative-binomial distribution
P(Z=j|N=n)=binom(n+j-1,j)(3/4)^n(1/4)^j.
Therefore the exact conditional V distribution is V=(4n-1)/3+2Z, recovering S94's mean 2n-1/3 and variance16n/9. Likewise H=(7n-1)/3+2Z, mean3n-1/3, same variance.

## Rigorous clock-tail transfer
For either clock C=V,H write c=2,3 respectively. Fix 0<eta<1. For N<= (1-eta)t/c, the conditional mean is at least eta*t below t. Conditional Chebyshev and the population tail bound give
P(C>=t, N <=(1-eta)t/c) <= O_eta(t^-2 E[N;N<=t/c])=O_eta(t^-3/2),
because E[N;N<=x]=O(sqrt(x)).
For N>= (1+eta)t/c, the conditional mean minus t is at least a positive eta-dependent multiple of N for sufficiently large t. The conditional probability C<t is O_eta(1/N). Integrating gives O_eta(t^-1 P(N>=(1+eta)t/c))=O_eta(t^-3/2).
Sandwich the clock tail between the two population tails, up to these smaller errors, then send eta to zero. This proves the exact constants. The moment boundary follows from the tail integral q integral_0^infty t^(q-1)P(C>t)dt for q>0; q=0 is one.

Historical connections: S94 critical fixed-point genealogy of uniform ternary automorphisms, S93's 11-cell rational/integer return-clock distinction, and S73's mixture of native literal-time receipts. The branching source clock is explicitly a stopping prefix and the tail is a Haar law; the known x=41 mod64 growing-but-stopped cylinder remains a hostile to interpreting it as Collatz descent. No such interpretation is made.
