# Real topology of the algebraic quarter fold

Source https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4 (S16). The archived Klein-four action is on binary masks; here is a separate continuous realization of exactly that action, not an extra geometric triangle fold.

Center the real m-cube at zero. Reflection σ exchanges t disjoint coordinate pairs and fixes f coordinates. Write m=f+2t, D=f+t. Its +1 eigenspace U has dimension D and −1 eigenspace W dimension t. The mask antipode φ is −I. Thus ⟨σ,φ⟩ acts by independent sign changes on U,W (σ negates W, σφ negates U). Radial projection from the cube boundary to its circumsphere is equivariant. Every sphere point has form (cosθ u,sinθ w), 0≤θ≤π/2, u∈S^(D−1), w∈S^(t−1), with the usual collapsed endpoint factors. Taking the two independent signs gives a homeomorphism

    ∂[-1,1]^m / ⟨σ,φ⟩ ≅ RP^(D−1) * RP^(t−1),   t>0.

When t=0 the quotient is just RP^(m−1). The full cube quotient is the cone on this boundary. The fixed blue seam on the boundary is the first projective factor, because σ-fixed W=0; the other fixed seam is U=0. Free mask orbits need not imply a free action on this continuous boundary.

For D,t≥2 the join is simply connected (both factors path connected), and the reduced mod-2 homology has Poincaré polynomial x(x+x²+...+x^(D−1))(x+x²+...+x^(t−1)). This follows from join ≃ suspension of smash and the field Künneth formula. In particular H2=0 and integral H3=Z/2 by the integral reduced Künneth formula (lowest contributing reduced groups of both factors are H1=Z/2; no lower Tor term). By Hurewicz, π2=0 and π3=Z/2. If t=1 the second factor is a point and the join is contractible. At n=5, m=6,D=4,t=2, mod2 reduced Betti degrees 3,4,5 each have rank one. At n=7 m=15,D=9,t=6, the polynomial is x(x+...+x^8)(x+...+x^5).

This gives a literal distinction from the peer downward Boolean hide lattice (https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93): the proper part of a Boolean lattice is a sphere, whereas a continuous quotient by the actual sign/reflection involutions has projective join topology with 2-torsion. It is NOT the clique complex of G_n or a statement about tournament path homology; in particular it does not imply blue-spine connectivity.
