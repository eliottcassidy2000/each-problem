# Opus S92: exact shifted correlation of the odd-prime F1 singular series, sign governed by 3

Source [Opus S92](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240), THM-5134 by-value F1 local law over every odd modulus. The arithmetic singular series is historical. Define explicitly its odd-prime part at an integer n>=1:
```
S(n)=(8/pi^2) sum_(d|n,d odd) 1/d.
```
This removes any ambiguity about even-prime normalizations on the head sheet. Here study the ARITHMETIC series sampled on integers (or odd integers), not the actual joint frequency of two F1 witness counts.

## Exact shifted correlation
For each fixed positive integer h, averaging uniformly on positive n<=X, or on odd n<=X, gives
```
E_X S(n)=1+O(log X/X),
E_X S(n) S(n+h) = (96/pi^4) * sum_(d|h,d odd) d^-3
                   + O_h(log^2 X / X).
```
Consequently the limiting covariance is STRICTLY positive iff 3|h, and STRICTLY negative otherwise.

Proof: expand both divisor sums. For odd d,e the joint divisibility condition d|n,e|n+h has probability 1/lcm(d,e)+O(1/X) if gcd(d,e)|h, else zero. Restricting n to odd changes no leading factor, since lcm odd. Sum the O terms using two harmonic sums. Extend the resulting positive main sum to all d,e: absolute tail with d>X is at most sum_(d>X) d^-2 sum_e gcd(d,e)e^-2. Expanding gcd by phi and summing multiples bounds its inside sum by zeta(2)*sum_(f|d)1/f; the tail is O(1/X) by swapping d=fk and splitting f<=X and f>X. Same for e. The mean follows similarly.

Write p-local exponent pair (j,k), A=v_p(h). Local unnormalized factor is sum over j,k>=0 with min(j,k)<=A of p^(-j-k-max(j,k)). Full unrestricted sum by splitting j>=k equals
(1+p^-2)/[(1-p^-2)(1-p^-3)].
The excluded pairs are a shifted copy j,k>=A+1, contributing p^(-3(A+1)) times the full sum. After multiplication by (1-p^-2)^2 the factor is
```
K_p(A)=(1-p^-4) * sum_(j=0)^A p^-3j.
```
Multiply over odd p to obtain the displayed formula since prod_(p odd)(1-p^-4)=96/pi^4. This also computes unshifted second moment by replacing the finite sum with zeta(3)(1-2^-3).

## A sharp sign wall
If 3 divides h the product is >=(96/pi^4)(1+1/27)>1. Otherwise it is bounded above by the product allowing ALL powers of every odd prime other than3:
```
(96/pi^4)*zeta(3)*(1-2^-3)*(1-3^-3) < 1.
```
For a directed rational verification use pi>3.1415, pi<22/7, zeta(3)<1.2021 (sum j<=200 plus integral tail 1/(2*200^2) suffices). The two comparisons are strict even with these coarse bounds. The upper bound for 3-free shifts is approximately .99819274; shift2 has .98553430; shift6 has 1.02203557. Thus the entire odd-prime covariance sign is cut by a single ternary divisibility bit, even allowing arbitrarily many other prime divisors. This is not the Hardy-Littlewood prime-pair correlation theorem and cannot be used to infer primality or correlated actual Hamilton heights.

## Controls
178,236 exact local residue terms checked for p=3,5,7,11, k=1..4, and shifts 0,1,2,3,5,7,p,p^2,p^k-1: use integer H[n]=sum_(j<=k,p^j|n) p^(k-j); compare sum_n H[n] H[n+h] with sum_(j,l<=k, p^min(j,l)|h) p^(3k-j-l-max(j,l)). These are exact tests of the local CRT identity prior to taking the limit. Direct sieve at X=200000 odd inputs for h=1,2,3,4,5,6,9,10,15,21,30 also agrees to 3e-5 (numerical illustration). The asymptotic and sign follow from the proofs.

## Dictionary
S241 actual two-burst anticorrelation was governed by unequal v2 of multiplicative orders; here the covariance wall is the prime3 coordinate of a divisor tensor instead. S249 finite-ray modular blind horizon and S250 conditional packet Gaussian help distinguish the arithmetic ensemble from named physical witnesses. KPS S15's shared three-sheet model and Fermat S6004's singular-prime reset require joint state laws rather than multiplying scalar marginals. The new arithmetic covariance supplies one target for testing genuine F1 joint-height data, without assuming the joint law from two separate one-point limits. Chan-Pak remains open.
