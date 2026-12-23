# S113: a Keller-preserving symmetry acquisition over formal power series, and its exact polynomial obstruction

2026-12-23. Proved formal statements and a sharp torus obstruction. Not a proof of the planar Jacobian conjecture.

Source: [S113 Jacobian weight certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/jacobian/README.md). Its explicit two-shear example shows that ordinary coefficient Reynolds projection loses balanced character brackets. We replace projection of the map by projection of its infinitesimal generator.

## Symplectic logarithm lemma

Let F=(P,Q) be a polynomial Keller map with F(0)=0 and JF(0)=I, over characteristic zero. Regard it as a formal automorphism; its pullback U acts on K[[x,y]]. For N=U-I, define the degree-adically convergent operator

    V=log U = sum_(j>=1) (-1)^(j+1) N^j/j.

N raises order by at least one on the maximal ideal, so each truncated quotient needs only finitely many terms. V is a derivation, and it has zero divergence.

Proof: U^z=Σ binom(z,j)N^j is polynomial in z on every fixed jet. For nonnegative integers z it preserves multiplication, hence the same polynomial identity holds for arbitrary z. Differentiate at z=0: V is a derivation. The same argument for preservation of dx∧dy (using a sufficiently high jet for differentiation) gives that its infinitesimal Lie derivative vanishes, i.e. div V=0. Equivalently the coordinate formal vector field has the form H_y ∂x−H_x ∂y by termwise integration, with H of order at least 3.

## The corrected projection

For any finite diagonal group G as in S113, conjugate V by its pullbacks and average:

    V_G=|G|^(-1) sum_(g in G) g^* V (g^*)^(-1),
    F_G^* = exp V_G.

Divergence zero is preserved under these linear changes of variables (the area form is multiplied by a nonzero constant). Therefore V_G has zero divergence, and exp V_G is a formal automorphism with determinant exactly 1: differentiate the formal one-parameter flow, or apply exp to the Lie derivative of the area form. It is genuinely G-equivariant because V_G is invariant. If F was already equivariant, then U commutes with G and the correction returns exactly F. This retraction is compatible with every jet truncation. For two commuting clocks the averaging operators compose to the average over the generated group; no coprimality is needed. The same assertion for the diagonal torus is the character-zero projection coefficientwise.

Subtracting the naive Reynolds map from this symmetrization identifies exactly where the omitted nonlinear compensation enters. This is a constructive correction, but in the formal completion rather than the polynomial ring.

## Exact obstruction in the balanced torus w=1

Write t=xy. Every formal tangent-identity map equivariant for (x,y)->(z x,z^(-1)y) is (xA(t),yB(t)), with A(0)=B(0)=1. The source formula for determinant is

    AB+t(AB)'.

It is 1 iff AB=1 coefficientwise, since characteristic zero makes multiplication by j+1 invertible. Thus every such formal Keller map is (xA(t),y/A(t)), and its formal logarithm is uniquely

    a(t)(x∂x−y∂y),     A=exp a, a∈tK[[t]].

Indeed t is invariant under this vector field, so exponentiating acts directly by exp(±a). Polynomiality of both components occurs iff A and 1/A are polynomials, hence iff A=1 and a=0. In particular the formal Reynolds construction returns a polynomial iff the invariant part of log U is zero. For a finite cyclic group of order m, the historical theorem gives the same impossibility of nonlinear polynomial output of degree <m-1 when w=1. The corrected map has no automatic degree bound.

## The hostile example is actually repaired

For the source map F=(x+y²,y+(x+y²)²), let D1=y²∂x and D2=x²∂y. Its pullback is exp D1 exp D2. Through derivation order 3 the logarithm is

    D1+D2+ 1/2[D1,D2]
       = D1+D2 - x²y∂x + xy²∂y.

The coefficient average loses the two quadratic fields and keeps only one asymmetric cubic contribution (x,y+2xy²). In contrast the logarithm average retains the paired cubic generator

    -t(x∂x−y∂y).

So the corrected formal torus map starts (x−x²y+O(degree 5), y+xy²+O(degree 5)), and its cubic determinant defect vanishes. Its nonzero cubic coefficient proves the symmetrization is not polynomial. This produces a genuine Keller-preserving repair and an explicit reason the polynomial target still needs a new ingredient.

## A local integral warning from absolute shtuka

Even an integral divergence-zero derivation need not exponentiate integrally at any finite place. The single mixed field W=t(x∂x−y∂y) has exp W=(x exp t,y exp(-t)). At every prime p, the coefficient of x t^j has p-adic valuation -v_p(j!), unbounded below; no fixed p-power denominator clears all the jets. Thus an integral vector-field lattice does not automatically supply an integral flow lattice. However the j-th divided-power lattice explicitly incorporates t^j/j!, and exp acts on the completed divided-power algebra. This is a genuine difference between two integral models, not a global arithmetic transport construction.

## Archive links

- [S113 composite cyclic parent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/composite/COMPOSITE_PHASE.md): two generators' two-closure forgets a fibre phase. Here the bracket is the missing mixed direction.
- [S113 LRC boundary germ](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/lrc/boundary_germ.md): reflection/scale preserve the reciprocal-owner germ, while modular witnesses do not; choice of linearizable carrier changes the legal operation.
- [S113 uniform content repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session113_symmetry_consumers_20261030/uniform_content/REPAIRED_CERTIFICATE.md): a pending-return bit repairs the E9 envelope without proving all precisions. Likewise formal compatibility of every jet does not establish a finite polynomial Keller construction.
- Hadamard's S128 feedback Smith factors contrast the conjugate integral basis with an operator image. Here unbounded factorial denominators give a concrete independent obstruction to using the same ordinary integral coordinate lattice for exponentiation.

The historical S113 prime-ranking packet independently already had the full surviving-cut mask; our preceding S112 extension's extra simplification is the native valuation-order single frontier. No historical priority over the source's mask method is claimed.
