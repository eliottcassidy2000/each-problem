# Exact reflection-orbit metric and local minimax growth constants
2027-01-01. Extends Shannon's higher-rank fold compiler b4be542b907b89eaa8425d50797d87f586d81982 and Hardy/Nemenyi's exact graph-radius minimax law. This is an abstract reflection graph; no assertion that Paper XX's quartic supplies these exact noisy observations.

Take centers 0,1,alpha_1,...,alpha_q with alpha_i in (0,1), Q-linearly independent together with 1. Generic x is outside G=Z+sum Z alpha_i. Set n=q+1 and use integer group coordinates z=(z_0,...,z_q). Every orbit vertex is uniquely
    (epsilon,z) ↦ epsilon*x + 2(z_0+sum alpha_i z_i), epsilon=±1.
Let P(z)=sum max(z_i,0), N(z)=sum max(-z_i,0). The exact shortest reflection lengths from (+,0) are
    ell(+,z)=2 max(P(z),N(z)),
    ell(-,z)=2 max(P(z)-1,N(z),0)+1.

Proof: reflection about center 0 or e_i turns (epsilon,z) into (-epsilon,e_i-z), with e_0 here denoting the zero vector for the center 0 (the nonzero centers are the standard coordinate vectors). After 2k reflections, z is a sum of k chosen center vectors minus k chosen center vectors, zeros allowed; after 2k+1 it is k+1 positive minus k negative. The positive/negative coordinate sums are bounded by the respective budgets. Conversely assign each unit in the positive and negative parts of z to a separate slot and fill the unused slots with the center 0; the alternating word realizes z. This proves both formulas, including boundary cases.

## Exact global ball and leading constant
At even radius 2k, the plus sign count is
    A_n(k)=sum_{a,b>=0,a+b<=n} binom(n,a)binom(n-a,b)binom(k,a)binom(k,b),
by selecting positive and negative coordinate supports, and counting positive compositions of totals at most k. The minus sign count uses P<=k,N<=k-1 instead (k>=1), replacing the final binomial by binom(k-1,b). At radius 2k+1 the minus count uses P<=k+1,N<=k. The leading coefficient of each is binom(2n,n)/n!, since sum_{a=0}^n binom(n,a)/(a!(n-a)!)=binom(2n,n)/n!.
Therefore the full ball of radius R has
    2 binom(2n,n)/n! (R/2)^n + O_n(R^(n-1))
vertices. At global support cap M, the (2M+1)st vertex lies at radius asymptotic to 2(M*n!/binom(2n,n))^(1/n), so Hardy's real-weight minimax error is eta times that radius.

## Exact local leading constant (length-two interval)
Define the q-dimensional polytope
    Q_alpha={u∈R^q: P(-alpha·u,u)<=1, N(-alpha·u,u)<=1}
and its ordinary coordinate volume V_alpha. This volume is strictly positive and finite, since the defining continuous functions are homogeneous and the constraints imply |u_i|<=1. For each sign and each integer vector (z_1,...,z_q), exactly one z_0 gives a vertex in [x,x+2), because the remaining translation step is 2. This z_0 differs from -alpha·(z_1,...,z_q) by a bounded constant depending only on x and the sign. At radius 2k, the exact word inequalities thus sandwich the rescaled integer coordinate sets between (k-C) Q_alpha and (k+C) Q_alpha with fixed C. Since Q_alpha is a full-dimensional polytope, lattice-point Riemann sums give cardinality V_alpha k^q+O_alpha,x(k^(q-1)); the mesh cubes intersecting its finitely many facet boundary layers account for the error. Both signs contribute. Hence the local ball volume is
    2 V_alpha (R/2)^q + O_alpha,x(R^(q-1)).
The local minimax radius is asymptotic to 2 (M/V_alpha)^(1/q). This identifies the leading constant as an actual section volume, not just the rank exponent.

For q=1, V_alpha=2 (the balancing coordinate never increases the largest budget).
For q=2 sort 0<alpha<beta<1. In the two same-sign quadrants the condition is simply |u|+|v|<=1, total area 1. In a mixed quadrant write u>=0,w=-v>=0. Both budgets are <=1 exactly when
    u,w<=1, (1-alpha)u+beta w<=1, alpha u+(1-beta)w<=1.
The last inequality is automatic because alpha<beta. The first sloping inequality removes from the unit square a corner triangle with legs (beta-alpha)/(1-alpha) and (beta-alpha)/beta. The opposite mixed quadrant has the same area. Thus
    V_(alpha,beta)=3-(beta-alpha)^2/[beta(1-alpha)].
For a cap M the noise amplification is asymptotic to 2 sqrt(M/V) at q=2, with V between 2 and 3. The actual irrational offsets affect the sharp constant even though the power exponent is fixed.

Archive lenses: clopen addresses 99e248d4d6170348b7a75073f947f61f5ac64352, pinned cuts c7c1c0433a7fa4cde659a00aede71553e4388e10, finite value gaps 0d181b43d51f4d5f9031045961a41beca6bf8151.
