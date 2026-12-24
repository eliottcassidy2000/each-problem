# S316 transfer — odd-only seam closures have an independent Bernoulli spectrum

Source [SQUAREFREE_PORTS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md), all exterior seams available, fixed disjoint internal cover with p odd and q even paths, k=p+q. Consider outside permutations giving only odd total-length cycles, with each such closure weighted by 2^(number of cycles). Source proved total weight 2p(k−1)! when p>0. For p=0 there are no nonempty odd-only closures.

**Theorem.** The cycle count C has a weighted law depending only on p, completely independent of q. It is distributed as epsilon+2 times a sum of independent Bernoulli variables, with epsilon=1 for odd p and 2 for positive even p. Moreover E C=log p+O(1), Var C=log p+O(1); (C−log p)/sqrt(log p) tends standard normal as p grows, uniformly in q. These are statements about the stipulated all-seam weighted ensemble, not all Hamilton paths.

Proof part 1: delete every even site from the exterior permutation. Each cycle still contains a positive odd number of odd sites, so no cycle disappears. Reinsert the q distinguished even sites in a fixed order; at insertion j there are p+j−1 cyclic slots, with no creation of a cycle. Thus each odd-only permutation on p sites has exactly p(p+1)...(p+q−1) preimages, preserving count and weight. Equivalently the bivariate EGF in the source gives the same result after substituting x/(1−z). Let
a_p(y)=[w^p] ((1+w)/(1−w))^y.
Then the probability generating polynomial is a_p(y)/2 for p>=1 (a_p(1)=2).

Part 2: logarithmic derivative gives p a_p=2y a_(p−1)+(p−2)a_(p−2). Define monic B_p=p! a_p/2^p, B_0=1, B_1=y, B_2=y². Then B_p=y B_(p−1)+((p−1)(p−2)/4)B_(p−2). For p>=1 divide out y and put R_(p−1)(x)=i^(-(p−1))*B_p(ix)/(ix). Starting with R_0=1,R_1=x, the monic polynomials satisfy the real Jacobi recurrence with negative coefficient −j(j−1)/4 at step j=p−1. Thus R_j is characteristic polynomial of a real symmetric tridiagonal matrix with zero diagonal and nonzero off-diagonal entries sqrt(l(l+1))/2 for l=1..j−1. Its eigenvalues are all real and simple: an eigenvector is determined by its first coordinate from the tridiagonal equations, and the first coordinate cannot vanish. They occur in opposite pairs by alternating coordinate signs. Hence B_p has zeros only at ±i lambda and the initial zero, with exactly one zero for odd p, two for even p. Factoring and normalizing at y=1 gives
E[y^C]=y^epsilon product_{lambda>0} (lambda²+y²)/(lambda²+1).
This is literally the claimed independent Bernoulli spectrum (success probabilities 1/(1+lambda²)); not a claim of independence of physical cycles.

Part 3: for p>=3 the recurrence for a_p/2 is a mixture: with probability 2/p add one to the p−1 law, otherwise take the p−2 law. The base counts p=1,2 are deterministic. The derivative at y=1 of the series gives
mu_p=2 sum_{1<=j<p, j odd}1/j + [p odd]/p.
Thus mu_p=log p+O(1), and mu_(p−1)−mu_(p−2)=O(1/p). Variance V_p obeys
V_p=(2/p)V_(p−1)+(1−2/p)V_(p−2)+(2/p)(1−2/p)(1+mu_(p−1)−mu_(p−2))².
The final term is 2/p+O(1/p²). Subtract log p from both sides: because log p minus the convex combination of log(p−1),log(p−2) is also 2/p+O(1/p²), the error satisfies a convex-average recurrence with summable forcing. Its supremum stays bounded, proving V_p=log p+O(1). The independent bounded Bernoulli summands now satisfy the elementary bounded-array CLT: the characteristic function expansion after variance normalization has total third-order remainder O(V_p^(-1/2)), and the logarithm converges to −t²/2. This yields the normal limit, since mean and variance differ from log p only by bounded terms.

## Exact control
Initialize Z_0=1,Z_1=2y, and Z_p=2y Z_(p−1)+(p−1)(p−2) Z_(p−2). Z_p=p!a_p. For p=3,4,5,6 obtain 4y+8y³; 32y²+16y⁴; 48y+160y³+32y⁵; 736y²+640y⁴+64y⁶. Recurrence verified total weight 2p! and first two normalized moments through p15 using integer coefficients. At p15 mean 3.976934176934177 and variance 2.3474313271982266. Including q even sites multiplies all these polynomials by the same rising factorial p...(p+q−1).

## Connections
Squarefree support excludes interior reuse; the all-seam permutation supplies exterior cycle composition. The Jacobi tridiagonal is a new spectral dictionary for this odd-cycle channel, not the actual adjacency matrix of a tournament. Compare S314 seam conditional parabola, S315 half-cut reflection fold, and S316 sequential reentry preserving named probes. Fermat's fixed-flip slice quartic (https://github.com/eliottcassidy2000/each-problem/commit/86b228f0351fbfd52adf6ea77313a310ba78f962) similarly separates score energy and independent named choices. Here independent Bernoulli modes are distributional, not a way to erase literal seam constraints. No unrestricted Chan–Pak result.
