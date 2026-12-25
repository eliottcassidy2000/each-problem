# Opus S4c transfer: rank-r symmetric interface extension of Claim B

Source [S4c Claim B discovery](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122). The archived full proof chain from this identity to OCF had a gap, later fixed independently. We instead give a structural extension to noncomplementary weights, complementing the [S10 defect recurrence](https://github.com/eliottcassidy2000/each-problem/commit/d2b0dfde7966ec5a350c8db484556c75016056ac) and the peer's [named two-root resolvent](https://github.com/eliottcassidy2000/math/commit/360b7d3c080b10cc18e7c6e68918255e94cdde5b).

Use a commutative squarefree algebra x_i²=0 and X=diag(x_i). Let K(X)=(I-XA)^(-1)X, where A is any directed weight matrix. Its (i,j) entry sums weighted simple paths starting at i and ending at j, with each visited vertex marked once (including singleton paths). All inverses below exist because the nonidentity terms have positive degree. Suppose off the diagonal A+A^t equals a symmetric rank-r matrix B=UV^t; the diagonal can be filled arbitrarily since repeated visits vanish.

Then the signed reversed endpoint transfer is exactly
 K(-X)^t = -K(X)+K(X) U (I_r+V^t K(X) U)^(-1) V^t K(X).
Proof: transposition gives K(-X)^t=-(I+XA^t)^(-1)X. Replace A^t by B-A (diagonal terms irrelevant in a path expansion). Factor I-XA+XUV^t into (I-XA)(I+KUV^t) and apply the elementary identity (I+KUV^t)^(-1)K = K-KU(I+V^tKU)^(-1)V^tK. This proves the displayed equality, including in positive characteristic via the finite nilpotent geometric expansions.

For B=11^t (a tournament's complementary pair weights), multiply the identity by 1: K(-X)^t1= -K(X)1/(1+1^t K(X)1). Taking coefficients is the alternating endpoint relation of Claim B (or its converse). For general rank r, instead of a scalar denominator there is a literal r-by-r interface, with two endpoint fields KU and V^tK. In a rank-one weighted special case B=bb^t, the same formula retains b rather than the all-ones field. This replaces an entire arbitrary symmetric seam by r propagated endpoint channels without asserting that r is minimal or that the weighted H has the tournament cycle packing interpretation.

The rank constraint is on the chosen complementary-sum completion, not the skew adjacency rank. Thus it is also distinct from the peer's [small integral Smith bank](https://github.com/eliottcassidy2000/math/commit/3ba79d2eb39d57d38272217e27ce37151d529801): the present argument is a polynomial resolvent in named sites, not a homology or lattice-saturation result.
