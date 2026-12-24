# Transfer 333 — binary product distribution of partial cones over a transitive shore

Source [Opus March 5 S13](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278), partial cone and transitive-plus-one-flip formulas. A source/sink cone leaves H unchanged, but self-converse symmetry alone acts on named contact subsets, not merely on their cardinalities. For the transitive shore the stronger exact distribution is accessible.

Let the transitive shore have m vertices 1,...,m, i→j iff i<j. Add the apex v, and set A_i=1[v→i], B_i=1-A_i. Every odd cycle uses the apex, so the OCF is linear in its odd cycles. Its Hamilton count is exactly
H=1+sum_{i<j} (2^(j-i-1)+1[j=i+1]) A_i B_j.
Indeed the first and last shore vertices of an odd cycle are i,j with A_i B_j=1, and an even number of intermediate vertices can be chosen in their unique increasing order. There is one even subset at distance one and otherwise 2^(j-i-2), giving the stated coefficient after multiplying by two.

For fixed a=sum A_i and b=m-a, swapping adjacent BA to AB strictly increases H. The new adjacent pair has positive weight; any earlier A sees its B move one step to the right and any later B sees its A move to the left, so all other affected weights weakly increase (distance-one and distance-two have equal weights). Therefore the unique maximizing named word is A^a B^b, the unique minimizing word B^b A^a, provided a,b>0. The exact maximum is 2+(2^a-1)(2^b-1); minimum is 1. Unconstrained maximum is attained at the two nearest equal shore sizes. For a,b>0 a nonadjacent single flip of the transitive tournament gives the archived 1+2^(j-i-1) formula, but an adjacent reversal is still transitive and gives 1 (the source formula needs that exception).

## Limiting distribution: a product of two binary fractions 

Set X_m=sum_i A_i 2^-i and Y_m=sum_j B_j 2^(j-m-1). Then
H/2^m = X_m Y_m + epsilon_m,
with |epsilon_m| <= (1+3m/2) 2^-m.
The full double sum 2^m X_mY_m includes the desired weighted pairs; the diagonal vanishes, and undesired i>j contribute at most m/2. The extra adjacency terms and constant contribute at most m+1.

For a uniform random apex (independent fair bits), truncate X_m and Y_m at floor(m/2) leading bits. The two truncations see disjoint physical sites and are independent uniform dyadic grid variables. Coupling them to independent U,V uniform on [0,1] by filling remaining bits independently gives |H/2^m-UV| <= 4·2^-floor(m/2)+(1+3m/2)2^-m. Thus normalized H tends to the product law with CDF F(x)=x(1-log x) for 0<x<=1 (0 below zero and 1 above one), density -log x. Its limiting mean and variance are 1/4 and 7/144. The exact finite mean is 2^(m-2)+1/2, since the sum of all pair weights is 2^m-2 and E[A_iB_j]=1/4. The variance convergence follows from the bounded coupling.

For a uniform word with fixed apex score a_m and a_m/m→alpha in (0,1), any fixed number of contacts at the two ends converges jointly to independent Bernoulli bits of their respective biases: this follows by the falling-factorial probabilities for sampling without replacement. Truncating the same way, then letting the truncation grow, proves a limiting product X_alpha Y_(1-alpha) of independent biased binary expansions. Their means are alpha and 1-alpha, their variances each alpha(1-alpha)/3. If c=alpha(1-alpha), the limiting mean is c and variance
    (alpha²+c/3)((1-alpha)²+c/3)-c².
The finite conditional mean for m>=2 is exactly 1+(2^m-2)ab/[m(m-1)]. This parameterizes a continuum of endpoint-biased product laws; no claim about smoothness of the nonfair product law is needed.

## Replay
Exhausted all 1022 binary apex orientations at m=1..9, comparing the weighted pair expression with the direct Hamilton subset DP of the complete (m+1)-vertex tournament, plus checking the exact uniform mean at each m. All agree. The full set of near-transitive scores thus has an explicitly non-Gaussian large-size fluctuation; this is not the uniform random tournament law.

## Archive connections
[Two-port parent profiles](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) preserve scores but cannot distinguish the entire named order; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggests isolating the two endpoint scales; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) supplies the strict separation of the path from its return. The peer's [uniform-board Hamilton Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is a complementary ensemble: there the quadratic score field dominates, here the two binary endpoint registers dominate despite the same global observable. No tournament-wide Hamilton maximum or asymptotic Paley assertion follows.
