# Three-axis norm-plus-linear residual: a marked trace reduction

The peer's three-axis construction reduces its four-frame equation to
    N_E(x)+ℓ(x)+d=0
over a cubic field E/Q, with c normalized into ℓ,d. The uncoupled ℓ=0 is a torus norm equation; d=0 permits adjugate inversion to a quadric. This note identifies another tractable special branch and a precise obstruction to general linear-direction methods. It does not prove general coupled norm-plus-linear solvability.

Since E/Q is separable, every linear form is ℓ(x)=Tr_E(a x) for a unique a∈E. Write x=u+vθ+wθ² in a power basis, with θ a primitive integral element. Fix w and u? The norm in v is cubic with leading coefficient N(θ), which is nonzero. In fact for EVERY nonzero rational direction v∈E, the norm term along that direction has nonzero cubic coefficient N(v). Thus there is no rational linearly-occurring direction at all in this anisotropic leading form, unlike the reducible-leading compiler. Any method using a tangent line at infinity must first produce a point over a field extension or exploit an additional low-degree object.

## A resolvent special case: ℓ proportional to trace and one affine translate

Suppose a∈Q^	imes, so ℓ(x)=a Tr(x). Restrict x to scalars u∈Q. Then the equation becomes u³+3au+d=0. A rational root supplies a PR witness by univariate factoring. If it has no rational root, choosing θ so that its minimal polynomial has one missing coefficient can still give a root with x of trace zero: then ℓ=0 and the equation reduces to N(x)=−d within the trace-zero plane, a binary cubic equation. The trace-zero restriction is *not* a norm torus; one cannot invoke the unconstrained norm solver. For a homogeneous binary cubic, fixing a rational value gives a plane cubic after adjoining the denominator. Its rational points can be handled by the existing conditional plane-cubic witness branch.

More generally for any a≠0, use the rational plane ker ℓ, and choose a rational basis v,w of it. The curve
    N(v X+w Y)+d Z³=0
is homogeneous cubic in three variables. If it has a rational point with Z≠0, it supplies an actual witness for the coupled norm problem. Its affine solvability can be decided by the conditional plane-cubic compiler. In the smooth case the index-one question is an ordinary genus-one torsor; when the binary cubic has repeated roots, singular plane methods apply. This yields a useful bounded sufficient branch, but a NO on the trace plane says nothing decisive about the full surface.

One can search finitely many shifted trace slices ℓ(x)=b (e.g. small b), each a plane cubic with a bounded witness branch conditional strong BSD. What is missing is any uniform theorem guaranteeing one of a PR-bounded bank of b works for every soluble surface. The global high-genus sufficiency proof cannot be replaced by simply assuming that.

## A further marked slice with a point at infinity

The projective infinity curve N(vX+wY)=0 has three conjugate points when E is a field and no nonzero rational norm-zero vector. Thus the plane cubic has no rational infinity point; the conditional affine and projective tests coincide exactly. This is another reason not to extrapolate the rational infinity escape used for the reducible-leading case.

This note deliberately records the boundary of the direct reduction. The actual arithmetic height target remains the central coefficient cap or a bounded coprime-degree cycle, and the norm-plus-linear coupling needs new input.
