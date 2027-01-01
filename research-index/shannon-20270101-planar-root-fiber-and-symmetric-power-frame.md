# Full simple-root incidence: planar root-fiber obstruction and degree-d mode frame (2027-01-01)

Status: proved deductions under the stated root-incidence hypothesis. Not a proof of the planar Jacobian conjecture or a Moore-degree equivalence.

## Context and prior bounds

The earlier transverse binary-form calculation [47b2034](https://github.com/eliottcassidy2000/each-problem/commit/47b203405dfaac037cc1dd107b1a39591d56e69e) is a geometric explanation of a special cubic incidence obstruction, not a new general geometric-degree exclusion. Orevkov excluded geometric degree three; the classical exclusions cover degrees two through five. Jaswal's December preprint [Plane Keller maps of geometric degree six, seven and eight](https://hexagonmath.org/pdf/2612.01596v1), introduction and Theorem 1.1, claims the additional exclusions 6–8. The latter preprint is not independently checked here. Its tree at infinity is a concrete direction for the proposed branching comparison.

## Setup

Let B=A² over C and let P be a homogeneous degree-d binary form with polynomial coefficients on B, nowhere identically zero and generically squarefree. Let X be the **entire simple-root incidence**, i.e. the points (b,[U:V]) with P_b(U,V)=0 and simple root. Assume X is isomorphic to A². Its projection f:X→B is étale, polynomial in these affine coordinates, with nonzero constant Jacobian and geometric degree d. Let rho:X→P¹ be the marked root projection. Pullbacks of coefficients are implicit below.

## Theorem 1: no affine-line root fiber

If d>1, no fiber of rho contains a closed embedded A¹. Indeed f is injective on every fixed-root fiber, because the incidence point is uniquely determined by its base and its marked root. Abhyankar–Moh straightens a closed A¹ in the source A² to a coordinate line. By Gwoździewicz's [Injectivity on one line](https://arxiv.org/abs/alg-geom/9305008), the resulting planar constant-Jacobian map is an automorphism. This contradicts geometric degree greater than one.

In particular, write rho=[u:v] with u,v∈C[x,y] having no common zero (the pulled back tautological line bundle is trivial, since Pic(A²)=0). Every pencil member u−lambda v and v must lack a linear factor or any component isomorphic to A¹. The three-dimensional founder's marked root [x:1+xy] cannot be retained literally on a planar A² source: its zero fiber x=0 is a line.

This conclusion uses neither transversality nor an upper bound on d. It does not say that every planar Keller map has this incidence description.

## Theorem 2: a surjective mark and an exact d-mode frame

For d>1, rho must be surjective. Otherwise move an omitted mark to infinity by a constant Möbius transformation. In the resulting affine chart t is regular on all X. P(t,1)=0 and its derivative in t is nowhere zero. The derivative is thus a nonzero constant in C[x,y]. But over K=C(B), the minimal degree of t is d: the full generic incidence consists of the d roots, and X is integral. The derivative-minus-constant equation of degree d−1 is impossible.

Here is a stronger frame calculation. In the global primitive pair [u:v], the binary form over R=C[X] factors
P(T,S)=(vT−uS)Q(T,S).
Indeed (u,v) is unimodular, so a determinant-one linear substitution over R sends the marked root to a coordinate root, where ordinary polynomial division applies. Simplicity at every point forces Q(u,v)=c∈C*, since it is a nowhere-zero regular function on A². On v≠0, with t=u/v, differentiation gives
P'(t,1)=c/v^(d−2).

For d≥3, the following d elements are a basis of L=C(X) over K:
1, v^(d−2), uv^(d−3), ..., u^(d−2).
If alpha+sum_i beta_i u^i v^(d−2−i)=0 over K, dividing by v^(d−2) gives
alpha P'(t,1)/c + sum_i beta_i t^i=0.
The first summand has degree d−1 if alpha≠0, while the others have degree at most d−2. Minimal degree d forces all coefficients zero. The same argument for d=2 contradicts the derivative equation directly (the exponent is zero).

For d=3 this is precisely the independent parent/dual-coordinate frame (1,u,v); for larger d it is a symmetric-power frame plus the constant. This is a literal degree count, not the degree of a Moore graph; identifying a tree's branch data with these marked field modes would require a new theorem.

## Why the root-fiber criterion alone does not finish the proof

There exist polynomial pencils on A² with no affine-line fibers at all. Set u=x²+y³−1, v=1+xu, which is unimodular. The zero fiber is a nonsingular affine genus-one curve, and hence contains no nonconstant polynomially parametrized A¹. A finite nonzero root-position lambda satisfies (1−lambda x)u=lambda, so x omits 1/lambda. Any polynomial parametrization from A¹ must therefore have constant x and then constant y. At infinity, v=0 forces x≠0, giving the same result. These pencils do not supply a Keller map or a simple-root incidence, and therefore are not counterexamples to the preceding theorems. They demonstrate the need for joint use of the incidence and the boundary tree, rather than merely excluding linear pencil factors.

## Next target

Use the symmetric-power frame and marked-root fibers with the Puiseux pole tree: determine which ramification patterns force an A¹ fiber or a K-linear dependence in the frame. Compare the actual dimension-three root chart, not numerical coincidence of d with a graph degree.
