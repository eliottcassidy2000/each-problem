# Bounded witnesses for two separate problems

## Erdős #1111: an explicit primitive-recursive bound for the c=5 counterexamples

The original yes/no question was disproved by [Liu–Meng](https://arxiv.org/abs/2611.24735) (small side at most 6). The [linked proof](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md) improves the small side to at most 4. That excludes c≥5; c=4 is not handled by the linked proof. Here is a direct bound for extracting a graph rather than an asymptotic existence claim.

Given d≥1 and g≥4, set r=2d+2, m=binom(r,2), D_j=(100r³)^(36^j) (0≤j<m), M=D_(m−1), B=16g(rM)^(g+3), and n=B³². Use the linked construction on r blocks of size n with edge probability D_j/n. Its elementary probability bounds give:
* L fails with probability ≤r² exp((log 4−4)n) ≤r²/n.
* N fails with probability ≤r³ exp(−n/M) ≤r³ M/n, since the per-triple bound is exp(−n E^(−1/4)log(E)/72), with 72<log(E) and E≤M.
* Write N₀=rn. For S the per-size bound is (e/8)^k (k/N₀)^(k/8). The k≤√N₀ contribution is at most N₀^(−1/16)/(1−N₀^(−1/16)); the rest is at most 2^(1−floor(√N₀)).
* Too many short cycles have probability ≤g(rM)^g/√n by Markov.

Each of the four bounds is less than 1/8 at this explicit n, by the definition of B. Therefore at least one graph passes all conditions. The deterministic deletion and colouring argument in the linked proof gives an output on at most rn vertices. Enumerate all graphs on up to rn vertices and check girth, chromatic threshold, and every anticomplete pair directly. The resulting search and witness function are primitive recursive. No new c=4 theorem is claimed.

## Cubic rational solubility: four independent singular points, without a splitting-field search

Let a nonzero cubic form F on a rational 4-space have a Galois-stable set of four linearly independent singular points. Choose a rational linear form nonzero at all four, and normalize each point by that form. The normalized points are then a Galois-permuted basis. Their coefficient algebra is an étale rational algebra A of degree four (the algebra of equivariant tuples of four scalars). Express an input vector by its tuple x of coefficients in that basis; this is a rational linear isomorphism with A. No monomial involving a squared coordinate survives, because every coordinate point is singular. Thus
`F(x)=N_A(x) Tr_A(c/x)` on the units, where c is the equivariant tuple of complementary triple coefficients. A rational point in the original projective space now follows from a unit y in the trace hyperplane Tr_A(cy)=0 by taking x=y⁻¹.

If there is a rational singular point, take that point. Otherwise each orbit has size at least two, so a nonzero equivariant c has at least two nonzero geometric coordinates. Consequently the trace hyperplane is not contained in any geometric coordinate hyperplane. The norm restricts to a nonzero polynomial of degree four on it. In any rational basis of the trace hyperplane some point of the grid {0,1,2,3,4}³ has nonzero norm, by the elementary grid lemma. Inversion is a rational linear solve for multiplication by y. This gives at most 125 unit tests once the marked algebra is supplied. (If c=0, y=1 works; for a nonzero F with the stated independent frame, c cannot vanish.)

When the singular scheme itself consists of those four reduced points, the frame can be recovered by bounded algebraic elimination. Try linear forms X₀+hX₁+h²X₂+h³X₃ for h=0,…,12. Each geometric point excludes at most three h, so one chart contains the entire singular scheme; the other charts can be checked for points at infinity. Dehomogenized gradient equations are fixed-size quadrics, and bounded-degree Gröbner/linear algebra computes their rank-four étale quotient. Test that it is reduced using its trace form. The chart coordinate functions form a rational basis exactly when the geometric coordinate matrix is invertible. Its inverse over the étale algebra base change (or rational descent of the dual evaluation basis) gives the coefficient isomorphism above. All these operations are primitive recursive by fixed-dimensional effective elimination plus finite-dimensional rational arithmetic. This asserts an algorithm on the described stratum, not a formal IΣ₁ implementation or a decision for a smooth cubic.

A related easier branch: a Galois-stable pair of distinct singular points spans a rational line on the cubic. The restriction has two double zeros and degree at most three, so it vanishes identically. For three noncollinear conjugate singularities the same argument gives only a conjugate triangle in their plane, not a rational line or point. In coordinates on the corresponding cubic étale algebra K, the plane restriction is a scalar norm. This is a concrete point where the preceding argument fails.
