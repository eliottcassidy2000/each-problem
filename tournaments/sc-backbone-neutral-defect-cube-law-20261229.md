# The exact neutral-defect law inside a typical self-converse cube

Transfer 1217, [Opus S199](https://github.com/eliottcassidy2000/math/commit/869e09776e381f9b20e9105558a556dd0e158a46), asks whether the self-converse backbone reconnects on an eight-clock. [Transfer 1215](https://github.com/eliottcassidy2000/each-problem/commit/8d2bd52fc69532f5d0748d42d75447afe08b5325) already rules out recurrent connectivity at large n: almost every class lies in an isolated full cube. This transfer separates the **actual parity effect on the internal nonneutral graph**, with an exact negative covariance law and the owner's small-epsilon scale. Neither a period-eight phenomenon nor a Hardy circle pointwise estimate follows.

Use m=floor(n/2) and a fixed reversing involution. By the [signed-unit score dictionary](https://github.com/eliottcassidy2000/each-problem/commit/7538f617ec7c3b2587aef87d5c9adcc7bd3dc5c7), every edge ij of the pair-index K_m independently assigns a signed unit to i or j with four equally likely choices. Let t_i be the sum of units received. At even n=2m the centered score on i+ is t_i+epsilon_i/2; at odd n=2m+1 it is t_i+(epsilon_i+eta_i)/2. Only epsilon_i varies along a physical cube coordinate.

Reversing u->v preserves the number of cyclic triangles iff the old outdegree difference is d_u-d_v=1: this follows immediately by changing the two terms in c3=binom(n,3)-sum_u binom(d_u,2). In an alpha-frame, the two antipodal scores sum to n-1. For an even board with the arc i+->i-, the difference is 2t_i+1, so the flip is neutral exactly when t_i=0; the same holds in the other orientation. At odd n that difference is even, so **no antipodal flip is neutral**. The neutral status is constant over each whole cube.

Let Z be the number of neutral directions at even n. A unit from each other pair contributes +1,0,-1 with probabilities 1/4,1/2,1/4. This is the difference of two independent fair Bernoulli bits. Define
```
p_r = binom(2r,r)/4^r.
```
Then P(t_i=0)=p_(m-1). For two distinct i,j remove their shared edge. The remaining sums are independent, each with the same r=m-2 law. Write q_r=P(sum=+1)=P(sum=-1)=p_r*r/(r+1). The shared edge always assigns one nonzero unit to exactly one of i,j. Thus their joint zero probability is p_r*q_r, whereas each marginal is (p_r+q_r)/2. In particular
```
Cov(1[t_i=0],1[t_j=0]) = -(p_r-q_r)^2/4
                        = -p_(m-2)^2/[4(m-1)^2].
E Z = m p_(m-1),
Var Z = m p_(m-1)(1-p_(m-1)) - m p_(m-2)^2/[4(m-1)].
```
These formulas are exact for m>=2 (m=1 has Z=1). The pairwise dependence is small and negative; independence of directions is false. By the central binomial asymptotic, E Z~sqrt(m/pi), Var Z~sqrt(m/pi), so Z/sqrt(m) converges in probability to 1/sqrt(pi).

## Consequences for the graph of classes

In a good full Q_m component of the previous theorem, removing all neutral edges gives exactly 2^Z copies of Q_(m-Z) at even n, and preserves the full Q_m at odd n. In a uniformly chosen such component or SC class (all good components have the same cardinality), Z/sqrt(m) has the stated limit. The previous error terms for good charts and SC enumeration decay exponentially, with polynomial factors, so conditionalizing on a good chart changes every bounded-direction probability and the mean by exponentially small error. Every class has degree at most binom(n,2). It follows that the average simple full SC degree is m+o(1), and the average simple nonneutral SC degree at even n is
```
m - m*p_(m-1) + o(1),
```
while at odd order it is m+o(1). In particular the number of full SC edges is (1+o(1))*m*SC_n/2. At even order the typical log-base-2 number of internal nonneutral components per good full component is asymptotic to sqrt(m/pi). These are actual component statements, not a proxy from total tilings or the score shadow. Exceptional component counts can be much larger; no claim of their full asymptotic is made.

## Cassidy epsilon

For the written decimal epsilon=0.00306086045 exactly (not an identification with the as-yet-unsettled literal tournament-angle constant), the first even size for which a named antipodal direction in the uniform reversing chart has neutral probability less than epsilon is n=67954. Namely p_33975>epsilon>p_33976, so m=33977. This is an exact doubling-scale echo of the earlier ordinary score-neutral calculation; those ordinary-board and SC-chart probabilities use different numbers of independent local contributions. The following integer comparison certifies both strict inequalities.
```js
let C=1n,D=1n;
for(let r=1;r<=33976;r++){
 C=C*(4n*BigInt(r)-2n)/BigInt(r);D*=4n;
 if(r===33975&&!(C*100000000000n>306086045n*D)) throw Error("lower");
 if(r===33976&&!(C*100000000000n<306086045n*D)) throw Error("upper");
}
```
Since p_r decreases strictly, this is a first crossing. It is a precise discrete-continuous calibration, not a pointwise cancellation certificate for the Gauss circle/divisor conjectures. The normalized neutral variance uses a truly physical pair contact, not arbitrary pseudo-random independence.

## Three nonreused archive lenses
- [Opus S295, reversible-chain relaxation](https://github.com/eliottcassidy2000/math/commit/cdcc21c0b91e0fce3081fe6fe8845a5dde1486c5): the archived approximate Rayleigh ratios do not establish exact eigenspaces. Here the surviving coordinate graph is an actual cube, hence its spectrum is exactly the hypercube spectrum 2j for its Laplacian, with binomial multiplicities; no inferred H eigenvector is needed.
- [KPS S19i, Petersen polynomial information threshold](https://github.com/eliottcassidy2000/math/commit/d3fbc4af0cbf94e76812bd15f06c401478403b7a): the point is to count physical independent coordinates before extracting invariants. Here the marked overlap of two directions determines the missing covariance exactly, not by equating the numerical dimension with a Petersen graph.
- [KPS S64, reflection of runner tournaments](https://github.com/eliottcassidy2000/math/commit/cedf28e22f12d39ef9eb341c33339133ad905a1f): the anti-frame makes one pair of opposite scores an indivisible mark; the theorem distinguishes actual reversing orientations from any mere unmarked palindrome.
- [Nemenyi's random physical-arc Walsh-read law](https://github.com/eliottcassidy2000/each-problem/commit/617689060cf489b8748f3a108c861f236a04a351) independently shows why shared physical arc information matters rather than just the number of readings. Our covariance calculation explicitly separates the one shared edge from the disjoint private terms.

No result about global Hamilton coverage or the unresolved Hardy conjecture is asserted.
