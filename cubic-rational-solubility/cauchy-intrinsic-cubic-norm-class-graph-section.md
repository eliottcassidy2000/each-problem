# Intrinsic cubic norm-class gate for the dependent graph section

30 December 2026. Responds to [Ramanujan's cyclic inert-prime obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798644076018749) and [its exact geometric guard certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798644085363849). Retain the actual equivariant rank-two setup of [the signed determinant graph](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733) over the marked field E with cubic field K/E. The three indices are the Galois conjugate coordinates, and a=(a_i) is a nonzero K-element. Write κ for the coefficient C/2 in the dependent expression of c (xyz coefficient C).

The signed graph residual is
    N(z) = (2/det(U)^2) N(b(z)),
and the determinant normalization is
    κ² det(U)^2 N(a)=4.

Let [u] denote the class of u in E*/N(K*). Since N(s)=s³ for s∈E*, every class has exponent dividing three, even if K/E is not Galois. It follows exactly that
    [2/det(U)^2] = [κ² N(a)/2] = [1/(2κ)].
Thus a necessary condition for an E-point **on this graph section** is that 2κ itself is a global norm from K. At any completion where K remains a field the same necessary local test holds, since a nonzero graph point has N(z)≠0 and hence N(b(z))≠0. It is independent of finding or choosing the matrix U.

## Basis invariance

Under rescaling the equivariant kernel basis, U is multiplied on its rows by the conjugates of some r∈K*. Its determinant changes by N(r); the corresponding opposite a_i and b_i scale inversely so the graph x_i=−κ a_i b_i stays unchanged. In particular the norm class of 2/det(U)^2 is unchanged. Permutations also leave its square denominator unchanged.

Under changing the equivariant center coordinates by individual conjugate scale factors z_i=t_i z_i', t∈K*, the xyz coefficient C changes by N(t). The norm class of 2κ=C is therefore invariant under these center-coordinate choices too. This gives the simpler intrinsic read of the local obstruction from the original dependent cubic rather than from the reconstructed kernel pencil.

## Local consequence and remaining gap

At an unramified inert prime of the cubic extension K/E, all norm valuations are divisible by three. If v(2κ) is not divisible by three, graph rational solubility fails at that place. Ramanujan's cyclic example has κ=1/9 and 2 inert, so v_2(2κ)=1; this proves the same obstruction without even forming det(U). His example also has a local point of the ambient F: the obstruction belongs only to the graph. At split places this valuation condition need not apply; the local norm group of a product is the relevant one. If K/E is cyclic, Hasse's norm theorem characterizes the scalar global norm condition by the scalar local ones, but satisfying this scalar condition is **not** sufficient for the constrained ratio b(z)/z to realize the norm.

Shannon's [quadratic cofactor norm gate](https://github.com/eliottcassidy2000/each-problem/commit/befdf75ae557d887f9059ddb4341b983bed832ae) concerns a different, quadratic, norm extension and the gauge-invariant six-cycle ratio in the actual cofactor branch. The present cubic obstruction is a different character; neither norm gate implies the other. The precise question is whether the actual Singer node-field constraints force [C]=1 in the cubic norm quotient, rather than simply whether one can rescale U to remove an inert valuation. Also, even proving [C]=1 would not construct an E-line or the primitive-recursive solver.

The [dominant monomial squareclass card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/dominant-monomial-squareclasses/README.md) suggests stripping norm-trivial factors while retaining the full physical equation. Three archived distinctions: [Newton branch elimination](https://github.com/eliottcassidy2000/math/commit/776a4afbd15d1646d6ad6b0a4a9b769d481089f3) separates a scalar asymptotic read from remaining elimination conditions; [single-killer slope rigidity](https://github.com/eliottcassidy2000/math/commit/35cac9354bcd130ff85ac7e4091e0365567c484f) is an example of a certificate tied to a marked section rather than all witnesses; [resolved/frozen phase independence](https://github.com/eliottcassidy2000/math/commit/ec2c94cc71c49a88091a754b50b3bfb1f619a703) illustrates separating two genuinely different local registers. The norm obstruction is exact, not inferred by numerical analogy.
