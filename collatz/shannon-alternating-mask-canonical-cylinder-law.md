# Alternating-zero physical mask: canonical 3-adic cylinder profile
Read [Nemenyi's finite certificate and barrier](https://github.com/eliottcassidy2000/each-problem/commit/facf0c9d1ca60baebb919566123f1386e3e5fa6c) (actual proof). Its active tree on y in X=1+3 Z_3 has D(y)=4y and B(y)=2(y-1)/3 only on y=7 mod9. Write A_n(y) for the count of its length-n active words, lambda=4/3. Haar probability mu on X gives integral A_n=lambda^n, as in the source.

## Exact law and finite-resolution error
The normalized density A_n/lambda^n is the distribution of the reversed random affine system
```
F0(y)=y/4                  with probability 3/4
F1(y)=1+3y/2                with probability 1/4.
```
Start with Haar. Test against any function f: the D term changes variables by an isometry; the B term changes variables bijectively from its source phase of relative mass 1/3 onto X. After dividing by lambda, these yield exactly the two probabilities above. This is an identity of genuine cylinder marginals.

F0 preserves the 3-adic distance; F1 contracts it by 1/3. Couple two starting points with identical random choices. After d uses of F1 they agree modulo 3^(d+1), regardless of the initial points in X. Accordingly the Markov chain has a unique stationary probability nu (construct its consistent finite quotient stationary distributions, or use contraction in probability), and
```
TV( (A_n/lambda^n)*mu mod 3^(d+1), nu mod 3^(d+1))
 <= P(Bin(n,1/4)<d).
```
This holds for every starting distribution of the reversed chain. In particular a conditional marked-cylinder mean of A_n/lambda^n is within 3^d times this tail of its stationary cylinder density. At d<= (1/4-epsilon)n this tail is exponentially small, though the density error includes the factor 3^d (do not drop it). This is a finite-address distribution theorem, not a uniform limit of pointwise counts.

## A completely explicit d-digit stationary compiler
Let P_d(y)=3^d nu(y+3^(d+1) Z_3) for y in X, with P_0=1. Stationarity gives
```
P_d(y)=3/4 P_d(4y) + 3/4 1_{y=7 mod9} P_(d-1)(2(y-1)/3).
```
Here residues are evaluated at the indicated precision. Multiplication by 4 is one cycle of length m=3^d on the active residues modulo 3^(d+1); this follows from v3(4^(3^j)-1)=j+1. Put y_i=4^i (mod 3^(d+1)), b_i=(3/4)1_{y_i=7 mod9}P_(d-1)(2(y_i-1)/3). The exact solution is
```
P_d(y_i)= (sum_{j=0}^{m-1}(3/4)^j b_(i+j mod m))/(1-(3/4)^m).
```
A single geometric sum and a backwards walk around the cycle compute all values in O(3^d) rational operations. All fractions are explicit. In particular P_1 in residue order (1,4,7) is (27,36,48)/37. These conditional densities form a nonnegative mean-one martingale in d, by consistency. L1 or L2 boundedness is a separate question: a nonnegative martingale need not be uniformly integrable.

Numerical cycle replay (double arithmetic solely for orientation): at d=3,6,9,12 the cylinder of the actual root y=4 has densities 0.91685143, 0.92068017, 0.91888265, 0.91788648. Haar second moments respectively 1.06953210,1.071753995,1.07191681,1.07192952. The maximum at d=12 is already 2.0155332, so the root profile is not a constant. Direct BigInt count at the physical root 4 through 42 blocks gives A_30=5154,A_36=28902,A_42=162382, last ratio 0.91856723. These are not estimates of the limiting root value justified by a theorem: the order of limits (n to infinity at fixed d, then d to infinity) is precisely the unresolved bridge. The mask is a restricted inverse tree and nothing here excludes a nontrivial Collatz component.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), and [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The finite cylinder law gives a concrete target for the fixed-address and 7/4 heat-transfer techniques without conflating mean branch growth with all-integer convergence.
