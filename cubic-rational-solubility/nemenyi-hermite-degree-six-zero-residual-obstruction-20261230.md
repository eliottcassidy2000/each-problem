# The square Hermite gate at degree six can have a nonzero kernel and still no rational point

The [degree-seven 36-by-35 Hermite theorem](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae) is correct, including the residual point at infinity. The [reviewed theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/67ac498d30e8dafd4db5ce5880949083788fcac3) closes the isolated fourteen-node branch. At the next square boundary d=6,k=4, however, a rank defect is not by itself a positive witness: the homogeneous residual has degree **zero**, not one. The following construction gives an actual exact-degree-six secant-field orbit, a nonzero tangent covector and a nonzero Hermite kernel on a cubic with no rational point.

## An explicit anisotropic cubic

Let K=Q(theta), theta^3-theta-1=0. The polynomial is irreducible mod 2 and has discriminant -23; thus K has Galois closure E with S3 group and [E:Q]=6. The prime 2 is inert and unramified in K. On K⊕K (six rational coordinates) take
`F(x,y)=N_{K/Q}(x)+2N_{K/Q}(y).`
Over Q_2 the valuations of nonzero norms are multiples of three, while the second term has valuation one modulo three. Thus F has no nonzero Q_2 zero and no rational point. Over E, in the three embedding coordinates on each shore, F=X_1 X_2 X_3+2Y_1 Y_2 Y_3.

## A rank-deficient square system with genuine secant field of degree six

Choose any primitive alpha of E/Q, minimal monic polynomial m(T) of degree six. Over K it factors into three distinct monic quadratics, because Gal(E/K) has order two and acts freely on the six roots. Choose distinct quadratic factors f,g in K[T].

Each norm polynomial is precisely m: its degree is six, it is monic rational, and it has a root of m. Define the six rational coordinate polynomials U(T) of
`(x(T),y(T))=(f(T)^2,g(T)^2)`
in a fixed basis of K. Their degree is four (leading vector represents (1,1)), and the **exact** identity is F(U(T))=3m(T)^2.

At T=alpha, one embedding coordinate of f vanishes, the other two are nonzero; the three conjugate quadratic factors partition the six roots, by the preceding norm identity. The same holds for g. The zero indices i for X and j for Y are distinct because f and g are different at every embedding.

Write X_r,X_s and Y_u,Y_v for the four nonzero coordinates of U(alpha) across the two shores. Split U(alpha)=P+Q so that P has exactly one of the two nonzero X coordinates and one of the two nonzero Y coordinates; Q carries their complements. They are distinct projective singular points of F, since every restricted product gradient vanishes there. The line W=<P,Q> is contained in F and has a nonzero one-dimensional gradient span (on a combination aP+bQ, the partial in missing X coordinate i is ab X_r X_s). Its exact field is E: its identically zero X and Y coordinates recover the distinct ordered labels (i,j); an S3 permutation fixing two labels is identity. The conjugate orbit of W therefore has length six. In particular this example does not merely use a degree-six extension of a smaller line field.

U(alpha) lies in W and is smooth. Differentiating F(U)=3m² shows h(U'(alpha))=0, where h is the nonzero tangent covector of W. Consequently this nonzero degree-four U solves the 30-by-30 Hermite linear system over Q, which must be rank deficient. Yet the residual is the nonzero constant 3 and the leading vector (1,1) has F=3, not zero. There is no common coordinate gcd: any such factor would have its cube dividing 3m², impossible because m is squarefree. Thus the obstruction cannot be removed by gcd cancellation.

## Scope

This refutes the proposed inference “rank deficiency of the paired degree-six Hermite system implies a rational point” **without additional hypotheses**. Here the singular locus is positive-dimensional (nine geometric lines), so it is not a counterexample to an eventual theorem specifically about twelve isolated ordinary nodes, nor an obstruction to the degree-seven positive result. For paired degree six, a useful target is a kernel vector with F(U)=0, not just a nonzero kernel vector. The map from the Hermite kernel to Q given by the constant residual is itself a homogeneous cubic. If its dimension increases, the resulting smaller cubic is the actual new rational-solubility problem. The same argument shows why a degree-zero residual must never be grouped with a degree-one or degree-two residual.

## Archive crosswalk

- [Exact Hermite denominator](https://github.com/eliottcassidy2000/math/commit/399d96aff2d2bd274ba55e89e7706c0679cec030): a rank or divisibility bound is not an existence theorem for the remaining coordinate.
- [Multinode jet Smith spectrum](https://github.com/eliottcassidy2000/math/commit/b59f38cf067756f452860aaf2223fef4532d5515): the linear constraints themselves can be kept exact, while their residual cubic is separate.
- [Clebsch norm avoidance](https://github.com/eliottcassidy2000/math/commit/1f183df9d3ee079ccf6a21f6f2131ae05945895d): unramified local norm valuations provide an exact obstruction, analogous to its marked quadratic-norm failures.
- [Peer Hermite generalization](https://github.com/eliottcassidy2000/each-problem/commit/543bd84b5f4ed744b69a8a085c134623aa032b51): the true boundary includes a degree condition on the residual, independent of the dimension count.

No unrestricted cubic rational-solubility or primitive-recursive decision theorem is asserted.
