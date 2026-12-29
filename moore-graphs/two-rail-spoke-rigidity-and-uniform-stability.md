# Weighted two-rail spoke law: inverse-Laplacian rigidity and dimension-free stability

**Status:** exact algebraic refinement of [Euler's two-spoke converse](https://app.slack.com/archives/C0CR5PHT4LR/p1798510926912929) and [Paley weighted rank-one law](https://github.com/eliottcassidy2000/each-problem/commit/619704119878a1eaad972fd2ae222ddfca3faa45). Applies to connected positively weighted undirected rails with matching spokes, not arbitrary Moore existence.

Let n>=3, rails L1,L2 with Moore-Penrose inverse on their zero-sum subspaces, and S=L1^++L2^+, positive definite on zero-sum. Put P=I-J/n. Euler's two-spoke test gives the correct additive distance criterion: R_ij=(e_i-e_j)^T S(e_i-e_j)=r_i+r_j iff S=P diag(r)P. Here r_i>=0 necessarily, because each effective resistance is a metric and their sum satisfies R_jk<=R_ji+R_ik, giving 0<=2r_i. At most one r_i can be zero because pair distances are positive.

**Important inverse convention:** when all r_i>0, it is S^+, NOT generally S itself, that is the Laplacian of a complete graph with rank-one conductances. Put D=diag(r), a=D^-1 1, A=sum a_i. Then
 S^+=D^-1-aa^T/A.
This operator kills constants and inverts P D P on zero-sum, as checked by multiplication. The off-diagonal conductances are a_i a_j/A, factoring as b_i b_j with b_i=a_i/sqrt(A). The distinction is genuine: for r=(1,1,100), P D P has positive off-diagonal entry 32/3 at (1,2), so is not a Laplacian, whereas its inverse is. This S is physically obtainable from two identical rails L1=L2=2S^+. If one r_i=0, the same limiting inverse is a weighted star centered at i with conductance 1/r_j on its edge to j. The root law has a zero ordinary Bernoulli probability at that center rather than a positive one.

## Exact probability law, activities, and root posterior

By the two-spoke coefficient and transfer-current argument, the tree coefficient for a specified nonempty spoke set E is tau_1 tau_2 det of S on the difference columns e_i-e_j (fix any one root j in E). For S=P D P it equals
 tau_1 tau_2 sum_{j in E} prod_{i in E\{j}}r_i.
With positive activities w_i, define p_i=w_i r_i/(1+w_i r_i), alpha_i=[w_i/(1+w_i r_i)]/sum_j[w_j/(1+w_j r_j)]. The weighted spoke set has the exact sampler: choose forced root i with probability alpha_i, then other coordinates independently with probabilities p_j. Its posterior root conditional on E is proportional to alpha_j/p_j=constant/r_j for j in E when all r_j>0. Thus the posterior is independent of activities, and uniform iff the relevant r_j are equal. In the single-zero case the root is necessarily the zero-r site whenever it is present. The distribution is determinantal with K=diag(p)+uu^T, u_i²=alpha_i(1-p_i); K<=I since sum alpha_i=1. This is the general form of the Paley rank-one sampler.

## Stability, uniformly in n at bounded expected spoke count

Consider another pair of connected rails with summed inverse S' satisfying the relative Loewner bound on zero-sum
 (1−epsilon) S <= S' <= (1+epsilon) S, 0<=epsilon<=1/2.
Compare their spoke-set measures at the same positive activities. Rail tree factors tau'_1 tau'_2 cancel in normalization. For a specified set E of k>=1 spokes, the transfer-current determinants are on a (k−1)-dimensional difference basis, so their ratio R(E) lies between (1−epsilon)^(k−1) and (1+epsilon)^(k−1). Thus the new law is exactly the reference law reweighted by R(E)/E R.

Write B=sum p_i. In the reference sampler, conditional on the root, k−1 is a sum of independent Bernoulli variables, with total mean <=B. Therefore E[(1−epsilon)^(k−1)]>=prod_i(1−epsilon p_i)>=exp(−2epsilon B), by log(1−x)>=−2x for x<=1/2. Also |R−1| <= epsilon (k−1)(1+epsilon)^(k−1), by the binomial theorem/mean value bound. Conditional differentiation of the Bernoulli generating function gives E[(k−1)(1+epsilon)^(k−1)] <=(1+epsilon) B exp(epsilon B). Consequently total variation is bounded by
 TV <= E|R−1| / E R <= (3/2) epsilon B exp(3 epsilon B),
capped at 1. (The first inequality follows by adding and subtracting the normalizing mean.)

At uniform complementary Paley rails r=1/h, unit activities p=1/(h+1) and B=n/(h+1)=4n/(n+3)<4. Hence this probability-law error is O(epsilon) with an absolute constant, independent of growing field size. The determinant comparison naively costs n*epsilon, but the expected spoke count is bounded.

A purely two-spoke sufficient test for closeness: if |R'_ij-(r_i+r_j)|<=delta for all distinct i,j, then S'−S=−(1/2)P E P where E is the pair-distance error matrix (diagonal zero). Thus ||S'−S||<=n delta/2, and when r_min>0 a sufficient relative tolerance is epsilon=n delta/(2 r_min), since S>=r_min I on zero-sum. This gives a concrete perturbative counterpart to the exact two-spoke rigidity. No claim is made that a given irregular graph automatically meets this tolerance.
