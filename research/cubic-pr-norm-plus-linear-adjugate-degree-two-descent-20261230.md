# Coupled norm-plus-linear residual: degree-two point gives a bounded witness

This is an additional exact conditional interface for
    F(x)=N_E(x)+ℓ(x)+d=0
where E/Q is a cubic field. A marked quadratic-extension solution can be converted to a rational affine point in one step (in contrast to the reducible-leading case, there is no infinity issue). The step is much stronger than generic rational-point density but does not supply the quadratic point.

Let Q(√D) be any quadratic extension, and let x=A+√D B with A,B∈E, F(x)=0. If B=0 it is already rational. Otherwise the conjugate is distinct; on the line x(s)=A+sB the restriction F has cubic leading coefficient N_E(B)≠0 because E is a field. The roots ±√D are known. Polynomial division by s²−D leaves a nonconstant linear factor with rational coefficients, giving an actual rational affine point. There is no possibility of falling at infinity, since the leading coefficient is nonzero; no tangent degeneracy either. All output heights are elementary in those of A,B,D and the input form.

Thus the unresolved rational existence/height problem for this coupled residual is equivalent to finding a point over some *quadratic extension* (or already Q), with PR-bounded rational coordinate data. A field of odd degree such as E itself is not enough: conjugate triples leave only the original degree-three zero-cycle and do not produce a rational remainder.

## Why this is a useful precise target

Over E the split norm is visibly one variable times a norm of degree two over a possible quadratic factor. One can construct a point by rational operations over E (indeed the field extension E⊗E has a factor E), but that degree-three extension is irrelevant for the above descent. Over a quadratic extension K, E⊗K remains a field because 2 and 3 are coprime; the anisotropic cubic leading term persists. The problem of finding the actual quadratic point is therefore genuine. In particular the trick of splitting the quadratic binary form in the reducible-leading branch has no obvious analogue here.

A potential bounded search target is a rational affine 2-plane on which the norm-plus-linear restriction has a nonzero discriminant quadratic factor after eliminating one coordinate. If such a factor supplies the point over its quadratic field, the explicit cubic secant above gives the rational result. Conversely any rational point is already a trivial degree-one seed; no uniform existence or boundedness theorem for that plane search is proved here.

This codifies the same degree-2 vs degree-3 distinction from the archive: rational conjugate pairs consume two slots of a cubic intersection and force the remaining one, whereas conjugate triples consume the full budget. It is literal intersection arithmetic, not a general equivalence of open mathematical problems.

Source: the three-axis reduction discussed in the current thread and the [direct rank-two conjugate secant](https://github.com/eliottcassidy2000/each-problem/commit/334e36315f9b9d7f62d9e403770755d2eba2ce0f).
