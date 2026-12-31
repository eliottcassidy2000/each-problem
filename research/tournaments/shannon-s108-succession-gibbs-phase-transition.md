# S108: the anti-succession Gibbs polynomial has a sharp linear-fugacity crossover

Source [actual S108 broadcast](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) proposes an incorrect grand formula for D_n(2), and asks for a combinatorial interpretation. Here D_n(q) sums q^(number of ascending successions i,i+1) over permutations of [n] with no descending succession i+1,i. Instead of rechecking the already corrected q=2 formula, let q grow with n. A literal marked-block interpretation gives a phase transition and the correct anti-succession price.

## Exact decomposition

For q>=1, expand each ascending succession's weight as 1+(q−1). A term marks a subset of r ascending adjacencies, collapsing [n] into t=n−r contiguous increasing blocks. No descending succession is possible within a block. Between blocks it is possible only if two adjacent numeric labels are *both singleton blocks*: only then can the upper block's terminal label equal the lower block's initial label plus one. Let A be the number of such adjacent singleton pairs. The forbidden directed block adjacencies are a subset of a single decreasing chain, so requiring any j of them collapses j edges without conflict. Precisely
```
D_n(q) = sum_{r=0}^{n−1} (q−1)^r binom(n−1,r) (n−r)! M_{n,r},
M_{n,r} = E_P sum_{j=0}^A (−1)^j binom(A,j)/(t)_j,
```
where P is a uniform r-subset of the n−1 marked gaps; t=n−r and (t)_j is a falling factorial. If t=1 use M=1. The term in the expectation is the exact probability that a random ordering of the t blocks avoids the forbidden descending adjacencies. All the weights before the signed inclusion-exclusion are nonnegative. The corresponding all-permutation polynomial allowing descending successions sets M=1.

**Lemma.** Whenever t/n->beta in [0,1], M_{n,n−t}->exp(−beta²).
For 0<beta<=1, A/t->beta² in probability. Interior adjacent singleton pairs require three consecutive unmarked gaps; endpoints need two. The exact expectation is (n−3)(t−1)_3/(n−1)_3 + 2(t−1)_2/(n−1)_2. The variance is O(n) for beta bounded away from zero: O(n) overlapping triple pairs contribute O(1) each; disjoint triples have covariance O(1/n) from the ratio of falling factorials of order six. Thus A/t->beta². Given A,t, the r-th factorial moment of the number of descending successions in the collapsed random order is (A)_r/(t)_r, tending to beta^(2r). The finite Bonferroni truncations squeeze the probability of zero to exp(−beta²). For beta=0 the expectation of A/t tends to zero directly by the same expectation formula; union bound gives M->1 even if t stays bounded. The lemma is uniform along any sequence with the specified limit, not an independence assumption for neighboring marks.

## Linear-fugacity theorem

Fix lambda>0 and q=lambda n (eventually q>=1). As n tends to infinity:
```
0<lambda<1:
 D_n(q)/(n! exp(q−1)) -> (1−lambda) exp(−(1−lambda)^2).

lambda=1:
 D_n(n)/(n! exp(n−1)) ~ 1/sqrt(2 pi n).

lambda>1:
 D_n(q)/(q−1)^(n−1) -> (1−1/lambda)^(-2).
```
For lambda<1 the actual number of ascents of successive integers divided by n converges in probability to lambda, and after centering by q−1 and dividing by sqrt(q−1) converges to N(0,1). At lambda=1 the deficit from n−1 ascending successions divided by sqrt(n) converges to Rayleigh (density x exp(−x²/2), x>0). At lambda>1 the unscaled nonnegative deficit J=n−1−#successions converges to an integer law with PGF
```
E z^J -> exp((1−z)/lambda) * ((1−1/lambda)/(1−z/lambda))²
```
for 0<=z<lambda (at z=0 the identity follows by continuity or from the single identity permutation). This is a phase theorem for a weighted permutations model, not an independent-edge tournament distribution.

Proof. Simplify binom(n−1,r)(n−r)!/n! = (1−r/n)/r!. With P~Poisson(q−1), the normalized D_n(q)/(n! exp(q−1)) equals E[(1−P/n) 1_{P<=n−1} M_{n,P}]. For lambda<1, P/n->lambda and the lemma proves the first limit; weighting the Poisson CLT by this bounded factor converging to a positive constant preserves the standardized normal law. At lambda=1, write t=n−P: positive t/√n tends in law to the positive part of a standard normal, with uniformly bounded second moment, and M->1 on the relevant range. Thus the normalized partition function is asymptotically n^-1/2 E[(-G)_+] =1/sqrt(2 pi n). Weighting by that positive part gives the Rayleigh deficit law.

For lambda>1 index terms by t instead. Divide the r=n−t term by (q−1)^(n−1):
```
t (n−1)_(t−1)/(q−1)^(t−1) * M_{n,n−t}.
```
For fixed t this tends to t lambda^(−(t−1)); all terms dominated by t rho^(t−1) for fixed rho in (1/lambda,1) once n is large. Dominated convergence gives (1−1/lambda)^(-2). In the joint marked expansion conditional on a permutation with s actual successions, every one is marked independently with probability (q−1)/q. The number not marked has conditional mean s/q<=1/lambda. Hence actual s differs from r by O_P(1), validating the subcritical and critical laws. In the supercritical case the exact PGF for J is z^(n−1) D_n(q/z)/D_n(q) for z>0. Apply the third limit with lambda/z>1 and use ((q−z)/(q−1))^(n−1)->exp((1−z)/lambda). The limit is a probability generating function: the marked-block identity or expansion gives nonnegative coefficients (the finite alternating sum of coefficients), and the PGF is continuous at z=1. At z=0 the identity permutation has weight q^(n−1) and yields exp(1/lambda)(1−1/lambda)^2, agreeing with the limit.

This is a new asymptotic lane of the source's succession generating function. In particular the price of excluding descending successions is exp(−(1−lambda)_+²), not a fixed e^-1 penalty independent of the growth of q. It uses actual singleton-block marks and cannot be inferred from the ordinary fixed-q moment formula. No new OEIS priority, Hamilton realization, or Chán–Pak conclusion.
