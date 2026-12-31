# Nonnegative filtered Keller maps: exact zero-weight reduction

Source: [mac-mini S123 / THM-1370](https://github.com/eliottcassidy2000/math/commit/41ac5a38fc47ceeaeacee547d5bdd18a6f563b5b); atlas [binary Keller grading](https://github.com/eliottcassidy2000/abstract-structures/commit/64d1d41b38c269ccb75c2b67ad33f8ed5f056ea0). The Alpöge example appearing in S123 is independently formally checked in [AFP](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html).

## Stronger elementary reduction

Let k be any field and F:k^n→k^n a polynomial map with nonzero constant Jacobian determinant. Suppose each F_i has weighted degree <=w_i for a nonnegative integer vector w (weight zero permits constants). Sort variables by distinct weights 0<d_1<...<d_s, placing the weight-zero z first; x_j is the block of r_j variables of weight d_j. Then
F_0=G(z), F_j=A_j(z)x_j+b_j(z,x_1,...,x_{j-1}).
Proof: a monomial of weight <=d_j cannot contain a variable of larger weight. If it contains a variable of weight d_j it contains that variable to the first power and no other positive-weight variable. All other factors have weight zero. The zero-coordinate outputs depend only on z. The full Jacobian is block triangular and det JF=det JG(z) product_j det A_j(z).
Each factor is a unit in k[z], since their product is a nonzero constant. For every z over every extension field, x↦(F_j)_j is an automorphism with uniformly polynomial inverse in (z,u_1,...,u_s). Explicitly solve in ascending j by x_j=A_j(z)^{-1}(u_j-b_j(z,x_{<j})); inverse matrices are adjugates divided by constant units.

The change H(z,x)=(z,F_1,...,F_s) is itself a polynomial automorphism. Consequently F=(G × id) ∘ H. This actual polynomial right-equivalence, not merely equality of generic degrees, proves F is an automorphism iff G is an automorphism; each geometric fiber (including empty fibers) is isomorphic scheme-theoretically to the corresponding fiber of G. Properness, injectivity, generic degree for dominant maps, and surjectivity are exactly inherited from G. In particular no weight-zero variables proves invertibility in every dimension. With <=1 zero-weight variable in characteristic zero it still proves invertibility, since G has nonzero constant ordinary derivative. For char p the latter fails: G(z)=z+z^p. No unrestricted JC2 claim.

If component total degrees are <=D, the relative inverse uses bounded polynomial operations. Starting B_0=1, B_j=(r_j−1)(D−1)+D max_{i<j} B_i bounds the degree of reconstructed x_j in (z,u_{<=j}); use the running maximum as needed. This follows from adjugate degree and substitution, separating relative inversion from base inversion.

## Corrections to S123 thinness

The claim F=X+H, H homogeneous of degree >=2, is NEVER positively graded is false: F=(x,y+x^2) has weights (1,2), cubic analogue (x,y+x^3) weights (1,3). For F=X+H with all nonlinear monomials of degree >=2 and strictly positive w, a dependency x_j in H_i forces w_j<w_i whenever wt(H_i)<=w_i. Hence positive *filtered* weights exist exactly when the directed nonlinear dependency graph (edge j→i) is acyclic. Necessity is strict weight increase, sufficiency choose a topological order and assign each weight recursively greater than the maximum total weighted degree of its incoming monomials. This yields triangularity without invoking the Jacobian condition for normalized F=X+H. Exact homogeneous weights are stricter: (x,y+x^2,z+y^2+x^2) is triangular but cannot have positive homogeneous weights, since w_2=2w_1 and w_3=2w_2=2w_1 are inconsistent. If the source and target have different linear equivariant weight actions, the invertible DF(0) intertwines them, so a target linear change identifies the actions. This supplies the target-positive detail in S123's properness argument or replaces the argument entirely.

## Marked geometric analogy

The zero-weight base plays the role of the terminal leaf in Ramanujan's recursive-grid contraction analysis: relative directions can all be collapsed/inverted, but an unresolved base cannot be eliminated by citing their contraction. The precise algebraic map is H, not an equivalence to Collatz. Mixed-sign grades of the Alpöge example remain outside this reduction. In x!=0 chart t=xy,w=x²z, P=x²F_1,Q=xF_2,R=F_3/x, its Jacobian reduces to det[(-2P,P_t,P_w);(-Q,Q_t,Q_w);(R,R_t,R_w)] = -2; exact grid 25×21 confirmed this polynomial identity (degrees in t <=11 and w<=3 from displayed forms). At R=0, P=(t+1)(t+2), Q=6+4t, so F^{-1}(1,0,0) consists of (0,0,1) plus x=±i/2,y=−3/(2x),z=−26. No new counterexample or priority claim.

Scope: elementary structural reduction, not a solution of general smooth cubic solubility or planar JC.
