# First ternary split on the square-root remaining-depth scale

This is a deduction inside the independent S3 wreath fixed-child model, not an assertion of growing-depth equidistribution over finite fields. Sources: [iterated monodromy model](https://github.com/eliottcassidy2000/each-problem/commit/8039d3a3a9efcdc251b015e98743ba313910d91d), [conditional surviving shape](https://github.com/eliottcassidy2000/each-problem/commit/2482871d006464cbdbbc82d9a60f590277b4e509).

Let f(z)=1/3+z/2+z³/6 be the offspring PGF, s_j=P(Z_j>0), s_0=1. Then
s_(j+1)=s_j−s_j²/2+s_j³/6.
In particular s_j=2/j+O(log(j)/j²): the reciprocal increment is 1/2+O(s_j), bounded below by a positive constant, so first s_j=O(1/j), then summing the error gives the stated refinement.

Reduce the tree to ancestors of its depth-m survivors and condition on survival. For a remaining-depth r vertex, its children in the reduced tree have conditional probabilities p1,p2,p3. For a step from j+1 remaining levels to j,
p2(j)=s_j²(1−s_j)/(2s_(j+1))=1/j+O(log j/j²),
p3(j)=s_j³/(6s_(j+1))=2/(3j²)+O(log j/j³).
Conditional reduced subtrees are independent given their surviving children.

**Theorem.** Let r→∞ and r=o(m). Conditional on survival to m, the probability of no ternary branching at any ancestor of depth <m−r is
[1+(1+o(1)) m/(3r²)]^(-1).
Thus at r=ceil(c sqrt m) this tends to 3c²/(1+3c²), at r≫sqrt m it tends to 1 and at r≪sqrt m it tends to 0. This identifies the first genuine three-child branch along all surviving ancestry, not just one distinguished spine.

Proof. For fixed terminal buffer r define y_r=1 and y_(j+1)=p1(j)y_j+p2(j)y_j², since 3-child events are forbidden above the buffer and surviving subtrees are independent. This is exactly the conditional probability sought for horizon j+1. Put z_j=1/y_j−1. Then
a_j=p3(j)+p2(j) z_j/(1+z_j),
z_(j+1)=z_j+[p2(j)z_j+p3(j)(1+z_j)]/(1−a_j).
As 0<=a_j<=p2+p3=O(1/j), uniformly even for large z,
z_(j+1)=[1+1/j+O(log j/j²)]z_j+2/(3j²)[1+O(log j/j)].
The product of the linear coefficients from j+1 to m−1 is (m/j)(1+O(log r/r)), uniformly for j>=r: compare with telescoping products of 1+1/j and sum the relative errors. Since z_r=0,
z_m=(1+O(log r/r)) (2m/3) sum_(j=r)^(m−1) j^(-3)
=(1+o(1))m/(3r²).
Taking the reciprocal gives the result.

As a check, the number B3 of these ternary branch events has conditional expectation exactly (1/(6s_m)) sum_(j=r)^(m-1) s_j³, since the unconditioned expected number of original vertices at every generation is 1. This has the same asymptotic m/(3r²), but expectation alone would not give the nontrivial limiting zero-event probability. The latter comes from the nonlinear branch recursion. In particular the marked reduced tree is binary with probability tending to one up to any fixed fractional depth; the final sqrt-depth layer is where genuinely ternary marked ports first appear. This is a structural result on the wreath model only.