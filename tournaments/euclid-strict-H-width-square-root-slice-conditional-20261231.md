# Sharp square-root width upper tariff via conditional low-degree Walsh moments

This improves the exponent in [Nemenyi's strict-H blue reachability width theorem](https://github.com/eliottcassidy2000/each-problem/commit/26ac90d23b37604c0f96a76f3cd1cf524135a5bb) from 1/3 to 1/2. The chain-cover and exceptional symmetry arguments are his; the new step is a conditional small-ball estimate that avoids balancing two unconditional tails. No sharp lower bound, Chan–Pak, or extremal claim.

We use the [even-block Walsh energy estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): for uniformly random labeled T, H/mu−1=P_2+P_4+R_{>=6}, with E_{2j}<= (4/n)^j/j!, odd Walsh levels absent. Let e=uv be one named arc. Relabeling symmetry gives E[(Delta_e P_4)^2]=O(n^-4) and E[(Delta_e R_{>=6})²]=O(n^-5) (the derivative sums 4d E_d/binom(n,2)). Delta here is value at sign +1 minus value at sign −1, with other signs unchanged. The degree-two derivative is −4S/[n(n−1)], S the exterior score difference s_u^0−s_v^0, the sum of N=2(n−2) independent fair signs after changing some signs by a fixed orientation. Each integer atom of S is O(n^-1/2).

## A slice-conditioning lemma for any fixed-degree Walsh polynomial

Let X_1,...,X_N be fair signs; S=sum X_i; Y any independent further fair signs. For a polynomial Q(X,Y) multilinear of total degree<=d, and any possible s with |s|<=sqrt(N), there is a constant C_d independent of N,s and Q such that
E[Q² | S=s] <= C_d E[Q²].
Proof (real Q; complex use absolute square). Under the slice all mixed monomial expectations depend only on number j of distinct factors. Set e_j(s)=[t^j](1+t)^((N+s)/2)(1−t)^((N−s)/2). Then m_j=E[X_A|S=s]=e_j/binom(N,j) for |A|=j. Differentiate the generating polynomial: (1−t²)G'=(s−Nt)G, hence (j+1)e_{j+1}=s e_j−(N−j+1)e_{j−1}. For fixed j<=2d, induction using |s|<=sqrt N gives |e_j|<=C_j N^(j/2). Therefore |m_j|<=C_j' N^(−j/2) for N>=4d; smaller N handled by a finite constant.

On the degree-a versus degree-b Walsh monomials in X, the conditional Gram matrix entry for A,B is m_|A△B|. If |A∩B|=t, the absolute row sum over |B|=b is bounded by a constant times sum_t N^(b−t) N^(-(a+b−2t)/2)=O_d(N^((b−a)/2)); the maximal column sum is symmetrically O_d(N^((a−b)/2)). The spectral norm of each block is bounded by the square root of the product of its maximum absolute row and column sums, hence O_d(1). Summing the finitely many degree blocks by Cauchy-Schwarz gives conditional L² bounded by C_d times the ordinary Walsh coefficient square sum. For further independent Y, expand in Y-Walsh monomials and apply the same bound to each coefficient polynomial, then use orthogonality. This proves the lemma.

## Sign-error probability O(n^-1/2)

The degree-four derivative Q=Delta_e P_4 has degree three in independent remaining signs. Its conditional second moment on any central score slice |s|<=sqrt N is <=C n^-4 by the lemma. For a nonzero such score, sign error can occur only if |Q| or |Delta_e R_{>=6}| is at least half the absolute degree-two derivative. For Q conditional Markov gives <=C/s². Sum over all nonzero central integer scores using the O(n^-1/2) maximum atom and sum_{s!=0} 1/s²<infinity. The exact-zero score itself has probability O(n^-1/2). For |S|>sqrt N the ordinary second moment of Q and threshold comparable to n^-3/2 gives error O(n^-1). For the high-degree derivative, on ALL nonzero scores its error threshold is >=c/n², so the unconditional O(n^-5) second moment gives error O(n^-1). This last step does not require high-degree conditional moment estimates.

Consequently the probability that a named physical matching-edge fails to strictly increase H in its preferred degree-two direction is O(n^-1/2). The bound requires no independence among preferred edges and covers ties. Add the exponentially small self-converse exceptions as in Nemenyi's proof. The same repaired symmetric-chain decomposition and labeled-to-merged total variation transfer then give
w_n/V_n <= binom(floor(n/2),floor(floor(n/2)/2))/2^floor(n/2)+O(n^-1/2)
= O(n^-1/2).
The original lower bound c V_n sqrt(n)/mu is unchanged. Sharp scale remains open.

## Tiny exact moment-control replay (formula, not an asymptotic proof)

For N=6,8,10,12 and every possible s, enumerating all 2^N sign strings verifies the conditional mixed moments for every j<=min(6,N) via the displayed Krawtchouk recurrence. The proof above uses the exact recurrence and elementary Gram-matrix norm inequality, not just that finite check.

Historical lenses: [fixed-weight Gram witnesses](https://github.com/eliottcassidy2000/math/commit/3de4c0522c4bca7044c34b5fce310d6f7cb37d07), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The conditioning keeps the actual score difference, in the same spirit as the marked valuation/projection tests in the wheel discussion.

Exact finite check count: 280 conditional moment identities.
