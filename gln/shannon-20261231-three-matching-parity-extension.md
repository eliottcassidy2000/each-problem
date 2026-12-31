# Third matching extension of the canonical Euler side

Actual source: constantterm/gln at 9924a353b78b2920c20fdf585ae0e302d6206451, read complete AbcConjecture/Foundations/DiagonalArgument/Rearrangement/ClosStages/{MatchingTwoColoring,Padding,PromiseTests}.lean (8600,6916,5445 characters respectively). The first proves that side flips under both fixed-point-free partner involutions using the two cycles of their product; the third defines the promise-net unique partner lookup; Padding preserves literal active tag equality. The following is a semantic extension, not a Lean replay or claimed PP complexity improvement.

Let mu,sigma be two perfect matchings on 2m marked sites. Their union consists of alternating even cycles, including doubled edges as 2-cycles, with half-sizes a_1,...,a_c summing to m. The source's canonical side b is one of the 2^c proper 2-colorings. Every other coloring is b(x)+u_{i(x)} mod 2, with one bit for each alternating component. Add a third perfect matching tau. Contract each component to one vertex, but label the tau-edge xy by 1+b(x)+b(y). A common proper coloring exists iff the resulting signed multigraph has XOR-zero around every closed walk (including loops and parallel pairs). Indeed each edge becomes u_i+u_j=label. A spanning forest solves all tree equations and the remaining fundamental cycles test the exact residual, with 2^k solutions when there are k quotient components. This also states the minimal information omitted by separately constructing three pairwise Euler sides. If the test fails, the minimum number of tau-edges that must be deleted to permit an extension is exactly the minimum number of unsatisfied signed equations, i.e. the coset leader weight of the edge label modulo the cut code. No general third-matching extension is implicit in the source's two-matching proof.

## Exact random third match law

Choose tau uniformly among (2m-1)!! perfect matchings. Count extensions only up to global color complement; normalize one designated component bit to zero. Let X be the number of the 2^(c-1) candidate colorings crossed by tau. Each is balanced, and exactly m! matchings cross it. Thus E X=2^(c-1) m!/(2m-1)!!.

Two normalized candidates differ on some subset S of components not containing the designated component. Put A(S)=sum_{i in S} a_i. Their common crossing property forces tau to match within the flipped union and within its complement (and across the original sides), since otherwise the opposite-side condition changes. Exactly A(S)! (m-A(S))! matchings work, including S empty. Summing the ordered pairs gives

E X^2 = E X * sum_{S subset [c] excluding designated} 1/binom(m,A(S)).

Therefore if R is that sum minus 1,
E X/(1+R) <= P(X>0) <= min(1,E X),
by Cauchy-Schwarz and Markov. For a single alternating component the equality is exact:
P=2^m/binom(2m,m) ~ sqrt(pi m)/2^m.

Further, if c is fixed and every a_i>=a>=1, then all nonempty normalized S have a<=A(S)<=m-a, so R<=(2^(c-1)-1)/binom(m,a). Consequently for fixed c and m growing, P=(1+O(1/m))*2^(c-1) 2^m/binom(2m,m), uniformly over component sizes. Even if c grows, this relative asymptotic holds whenever 2^c/binom(m,a)->0. This classifies the leading obstruction for a random extra matching by the actual sizes, not merely the number of colors. It does not assume independence between candidate colorings.

The marked component quotient is analogous to [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The source's proof addresses exactly two partner maps. Its uniqueness of cycle labels is not a third-matching obstruction theorem.
