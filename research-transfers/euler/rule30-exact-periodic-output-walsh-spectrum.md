# Rule 30: exact one-step output Walsh spectrum on a ring

Let X be uniform on the binary n-ring, n≥3, and Y=R(X) be one Rule 30 step. For a mask m use the unnormalized coefficient W(m)=sum_x (-1)^(m·R(x)). Then:

- W(0)=2^n.
- W(all ones)=2 Re((1+i)^n).
- Every nonzero mask containing circular 00 has coefficient zero.
- Otherwise there are isolated zeros. Let L range over the lengths of the marked one-runs between them. Then W(m)=product f(L), where f(1)=2, f(2)=4, and f(L)=4 Re((1+i)^(L−2)) for L≥3.

In particular the lowest nonzero order is ceil(n/2). Consequently every set of up to ceil(n/2)−1 named output bits is jointly uniform, although the whole output is not uniform. The first detectable masks at even n are the two alternating masks; at odd n they have one run of two and all remaining runs of length one. All these first coefficients are positive. This concerns uniform random *initial* data and one update, not the temporal sequence from a single seed.

**Proof.** Work modulo two. The exponent is a quadratic with edge term m_j x_j x_(j+1) and linear coefficient m_(j−1)+m_j+m_(j+1) at x_j. If there are two consecutive zeroes in a nonzero mask, use the last zero j before transition to one in some zero-run of length at least two. Its adjacent edge coefficients vanish and its linear coefficient is one. Summing over x_j kills the coefficient.

With isolated zeros, split the quadratic into disjoint paths, each one-run of L followed by its terminating zero. It has L+1 vertices. For L=1 the signed sum is 2 by direct summation. For L≥2 the first and last variables have zero linear coefficients; summing them forces their neighbors to zero and contributes a factor four. For L=2 this is one constraint on the same neighbor; for L≥3 the remaining path has q=L−3 vertices, all with linear coefficient one. Its signed sum is Re((1+i)^(q+1)): use transfer M=[[1,−1],[1,1]], initial row (1,−1), and terminal column (1,1), with the empty path giving 1. This proves the factor. An all-one mask instead has every linear and edge coefficient one on one cycle, so its sum is tr(M^n). The first-order assertions follow because isolated zeros require at least ceil(n/2) ones, and the minimal patterns have only lengths 1 and 2.

An exhaustive fast Walsh transform of the actual output multiplicities checked all 262,121 nonzero masks on n=3,…,17. The marked spectrum complements the [periodic image histogram](https://github.com/eliottcassidy2000/each-problem/commit/c840c24f87b8f2f8e3bf51987fd596c401fdeaac): one measures the actual read positions and the other only fiber sizes. It does not imply better bounds on multistep preimage growth.
