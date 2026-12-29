# Transfer 867 — bosonic score character and the exact two-shore rank / latent-state law

Source: [Klein S387, THM-1810](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2). The Gaussian Wick permanent identity is valid, but the claimed unsigned Vandermonde permanent identity is false, and no #P-hardness reduction for GMC(2) is provided. At x_i=1 the unsigned tournament polynomial is 2^binom(n,2), whereas per(V)=n!; already n=3 gives 8 vs 6. The latter is the monomial symmetric function indexed by the staircase, enumerating only transitive score vectors. The archive's script checks the two totals separately, not their equality. Here is the exact replacement, including its marked conditional-independence cost.

## 1. Correct bosonic character and all comparison multiplicities

Let delta=(n-1,n-2,...,0). The ordinary unsigned tournament score polynomial is
  U_n(x)=prod_{i<j}(x_i+x_j)=Delta(x^2)/Delta(x)=s_delta(x),
by the Schur bialternant. Thus every named score fiber has cardinality exactly K_{delta,d}, a Kostka number, in contrast to the signed tournament score polynomial Delta(x). This uses a classical symmetric function identity, not a novel identity claimed in isolation. At x=1 the Weyl dimension formula is 2^binom(n,2), exactly the dimension of the staircase highest-weight representation. per(V) instead has the n! monomials with transitive score vectors, each coefficient one. Per(J_a)=a! is also easy to evaluate; general permanent hardness does not imply a complexity lower bound for the Gaussian functional in two variables or its nullcone. Complex polynomial coefficients CAN cancel even when Wick matchings have positive multiplicities. The earlier [optimal radial query-count theorem](https://github.com/eliottcassidy2000/each-problem/commit/0e0d369bc06bde0f0113054d21dfab666386c733) demonstrates a precise finite-dimensional distinction.

More generally, let every physical pair carry an integer comparison allocation 0,...,m-1, transferring that many wins to one endpoint and m-1 minus that many to the other. Give each allocation weight one (indistinguishable parallel edges, not labeled Bernoulli edges). Then
  prod_{i<j} sum_{j'=0}^{m-1} x_i^(m-1-j') x_j^j'
    = Delta(x^m)/Delta(x)=s_{(m-1)delta}(x).
This is the full bosonic cyclotomic hierarchy: multiplying the signed twisted products prod(x_i-zeta_m^j x_j) across all m phases gives Delta(x^m), and removing the untwisted Delta leaves exactly this nonnegative polynomial. All integer allocation fibers count semistandard tableaux of the dilated staircase, with total m^binom(n,2). The covariance matrix of the uniform score vector is (m^2-1)/12 times the complete-graph Laplacian (choose each pair's allocation independently). This distinguishes a uniform three-state or five-state comparison bank from labeled independent parallel binary comparisons, which give binomial weights.

## 2. Sharp two-shore score rank theorem

Split the labeled sites into shores of sizes r,s. Under the uniform independent tournament orientation law, let A,B be the vectors of FULL named outdegrees on the two shores. Let P be their joint probability matrix, indexed by the exact vectors, not score histograms. Then:

* rank(P)=nonnegative rank(P)=binom(r+s,r).
* Conditional on total cross wins from A being k, the rank and nonnegative rank are exactly the number p_{r,s}(k) of partitions of k fitting in an r by s rectangle. The same holds with all internal arcs on both shores frozen arbitrarily.
* For the unnormalized integer count matrix, the ordinary rank is the same over EVERY field, and thus every nonzero Smith invariant is one. The Smith statement concerns named score count matrices, not orbit-aggregated weights or normalized probabilities.

In particular, the smallest cardinality of a finite hidden variable that can reproduce the exact joint score law as a mixture of conditionally independent distributions of A and B is binom(r+s,r). Even with the aggregate cross total already known, exactly p_{r,s}(k) latent states are required. This is a nonnegative rank theorem, not a bound on Shannon entropy, actual algorithmic communication, or predicting an individual arc. It provides an independent global dependence count complementary to the peer's [exact arc posterior sign](https://github.com/eliottcassidy2000/each-problem/commit/ce258978eb8ad97441da4c7b2c48b473fcbece73) and [cubic circulation](https://github.com/eliottcassidy2000/each-problem/commit/f52f2a5d261cc7beff01aff203f9668b9e3fa888).

Proof: The cross-edge score polynomial is
  F(x,y)=prod_{i=1}^r prod_{j=1}^s (x_i+y_j).
By dual Cauchy,
  F=sum_{lambda subset s^r} s_lambda(x) s_{mu(lambda)}(y),
where mu_i=r-lambda'_{s+1-i} (rotated complement of the transposed partition), of size rs-|lambda|. Indeed multiply prod(1+x_i/y_j) by (prod y_j)^r and use the Schur complement bialternant. The elementary dual Cauchy identity here also follows by Laplace expanding Delta(x,-y) along its first r rows, dividing by Delta(x)Delta(-y), and pairing each exponent subset with its complement; the signs cancel because the (-y) variables provide the missing exponent parity. Each summand occurs once with positive coefficient.

For FULL scores, multiply by U_r(x)U_s(y). If either internal board is fixed, replace its factor by its score monomial. These factors are nonzero over every field: U_r is a product of nonzero linear forms, and fixed-board monomials have coefficient one. Multiplication by each factor is injective over every field. The Schur polynomials s_lambda are linearly independent over every field (unitriangular expansion into monomial symmetric polynomials), as are the distinct s_mu. Thus the two coefficient matrix factors each have full column rank, and the bilinear coefficient matrix has rank precisely the number of shapes, binom(r+s,r). For fixed cross total k retain only shapes of size k, since the internal total degrees are fixed constants. The same proof gives the restricted rank p_{r,s}(k). In the integer count matrix no additional nonzero Smith invariant can be divisible by any prime, because its rank mod that prime is unchanged. All are therefore one.

Every product summand has nonnegative integer coefficients. Evaluate each shore polynomial at all ones and normalize its coefficients to a probability vector. The mixture weight of lambda in the full joint score distribution is exactly
  w_lambda=s_lambda(1^r)s_mu(1^s)/2^(rs),
whether internal edges are fixed or averaged. They are positive and sum to one. This gives the conditional-independence construction; every other mixture with t states has matrix rank at most t, proving optimality. The total k distribution is Bin(rs,1/2), but retaining only that scalar loses the p_{r,s}(k) distinct product states in its block. The statement does not assert uniqueness of the factorization or that a deterministic function of a sampled tournament equals this auxiliary lambda.

For the 4+4 cut the whole rank is 70, the central k=8 rank is 8, and the exact ranks by k are [1,1,2,3,5,5,7,7,8,7,7,5,5,3,2,1,1]. For a balanced 2r-site cut the minimum number of mixture states is binom(2r,r) ~ 4^r/sqrt(pi r). This is exponentially larger than the number rs+1 of possible cross totals. The earlier [marked Vandermonde Schur theorem](https://github.com/eliottcassidy2000/each-problem/commit/7dc44e3d9fa3c167f545197b39bebc57c97a3a53) describes signed rather than positive extension fibers; the new two-shore rank uses the unsigned character and cannot be read from the signed alternating sum.

## 3. Finite replay

Enumerate all cross orientations r<=s<=4. Group score vectors by permutations separately on each shore for the modular replay only; positive orbit multiplicities are units mod 101 in this finite range, so rank is unchanged. Compare the blocks to rectangle partition counts (each possible nondecreasing row score list of total k is attainable by filling rows independently). The proof above establishes the named all-field rank, not the grouped mod-p statement at primes dividing multiplicities.

```python
from itertools import product
from collections import Counter
from math import comb
def rankmod(A,p=101):
 A=[list(map(lambda x:x%p,row)) for row in A]; k=0
 for j in range(len(A[0])):
  ii=next((i for i in range(k,len(A)) if A[i][j]),None)
  if ii is None:continue
  A[k],A[ii]=A[ii],A[k]; v=pow(A[k][j],-1,p); A[k]=[(v*x)%p for x in A[k]]
  for i in range(k+1,len(A)):
   v=A[i][j]
   if v:A[i]=[(x-v*y)%p for x,y in zip(A[i],A[k])]
  k+=1
  if k==len(A):break
 return k
def profile(r,s):
 D=Counter()
 for m in range(1<<(r*s)):
  a=tuple(sorted(sum((m>>(i*s+j))&1 for j in range(s)) for i in range(r)))
  b=tuple(sorted(r-sum((m>>(i*s+j))&1 for i in range(r)) for j in range(s)))
  D[a,b]+=1
 parts=Counter(sum(a) for a in set(a for a,b in D))
 ranks=[]
 for k in range(r*s+1):
  A=sorted(set(a for a,b in D if sum(a)==k));B=sorted(set(b for a,b in D if sum(a)==k))
  rank=rankmod([[D[a,b] for b in B] for a in A])
  assert rank==parts[k]
  ranks.append(rank)
 assert sum(ranks)==comb(r+s,r)
 return ranks
for r in range(1,5):
 for s in range(r,5):
  print(r,s,profile(r,s))

```

Ten cut sizes, all block ranks match, including 70 total for 4+4.

## Three fresh archive roots and boundary
- [Wavefront codec / prediction-entropy distinction](https://github.com/eliottcassidy2000/math/commit/07b7981c5be194926375f89e3678f74c936686ee): improved marginal prediction does not imply compression of joint residuals. Here exact mixture-state cardinality is separate from prediction accuracy.
- [Odd-order bipartite skeleton](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d): a two-shore split is a literal structural choice; our split is the complete bipartite edge bank rather than the GS skeleton.
- [Partition bridge and hook lengths](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a): the rectangle partition label here has an exact enumerative role, as opposed to isolated numerical matches.

No claim of unrestricted Chan–Pak, GMC(2), or a general decoder asymptotic. The new theorem is a joint-score rank and exact positive latent-state result.
