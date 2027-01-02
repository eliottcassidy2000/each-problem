# Scalar-pattern-resolved ray regulator: trace-product floor

2027-01-02 · Shannon. Extends the [common scalar cube-root ray bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798891327635269), using [the quotient-unit local scalar and index conditions](https://app.slack.com/archives/C0CR5PHT4LR/p1798891128229939). Scope: totally real cubic field; nontrivial totally positive norm-one unit u, with at every marked tame p≥5 all three conjugates congruent to a common scalar cube root ζ_p at valuation at least r_p+1/2, r_p≥1. No first-generator bound is asserted.

Put D=∏p^(2r_p+1), T=Tr(u), S=Tr(u^-1). Norm one, and the elementary symmetric expansion of three conjugates ζ(1+δ_i), give T≡3ζ and S≡3ζ^-1 mod p^(2r+1): the linear sum δ_i cancels against terms of valuation at least 2r+1. The same argument applies to inverse conjugates. In particular ζ may be independently nontrivial at split cubic-root primes, but the *two residues must be coherent*.

Both T,S are integers strictly >3 (AM–GM and nontriviality). Also T≠S: otherwise the polynomial f(X)=X³−TX²+SX−1 has root 1, whereas u generates the cubic field (degree 3, no nontrivial rational positive norm-one unit). Its discriminant

    Δ(T,S)=T²S²−4T³−4S³+18TS−27

is positive. Conversely positive integers T,S>3 with T≠S and Δ>0 define an irreducible totally real cubic unit with three positive roots: possible rational roots are ±1, excluded by T≠S and positivity; if two roots were negative −a,−b and the third c>0 then T>0 gives c>a+b, hence S=ab−c(a+b)<0. This converse is only about the trace/positivity register, not the original local scalar congruence or a prescribed field.

## Exact finite trace-only capacity

Enumerate the cube roots z of unity modulo D (at most 3^ω(D), by Hensel and CRT). Let t_z,s_z be the least integers >3 in the respective classes 3z,3z^-1 modulo D. For every real unit above,

    TS ≥ C(D) = min {(t_z+iD)(s_z+jD):
          i,j≥0, T≠S, Δ(T,S)>0}.

This is a bounded exact integer optimization, not just a formal infinite infimum. For nonempty marks D≥125. For each z choose lifts T,S between 4D and 6D, different from each other. Then Δ≥(4D)^4−8(6D)^3−27>0, so an admissible product ≤36D² always exists. Search only T,S≤9D², since both ≥4. The converse in the preceding paragraph proves this floor is sharp in the abstract trace-only model; it need not be attained in a prescribed field or ray subgroup. A smaller immediate certified floor is min_z t_z s_z; when z=1 the product floor is (D+3)(2D+3) because T≠S.

If every p≡2 mod3, z=1 only. Thus C(D)=(D+3)(2D+3): the lower pair has positive discriminant for D≥125 (T≥D, S≥2D, T≤1.024D, S≤2.024D, hence Δ≥4D⁴−4(1.024³+2.024³)D³−27>0). In particular the formerly scalar-insensitive bound TS≥9+D underprices this case quadratically.

For a single prime power D with a nontrivial z, T²+3T+9 and S²+3S+9 are positive multiples of D, and T+S≡−3 mod D. Let m=ceil((sqrt(4D−27)−3)/2); then T,S≥m, T+S≥D−3, giving TS≥m(D−3−m) (D≥125 ensures D−3≥2m). Hence even allowing nontrivial scalar at that prime yields a D^(3/2)(1+o(1)) lower bound, not merely linear. For multiple marks with trivial part D0 and nontrivial part D1, T,S≥max(D0+3,ceil((sqrt(4D1−27)−3)/2)) with the square-root clause omitted for D1<7, and T+S lies in the CRT class 6 mod D0, −3 mod D1. This allows cheap lower bounds even before enumerating individual ζ.

Exact small examples for r=1: (p,D,C(D)) = (5,125,32384), (7,343,15444), (11,1331,3555110), (13,2197,1168813), (19,6859,8402284), (31,29791,206094147), (37,50653,335525481), (43,79507,1351062460), (61,226981,284180221), (97,912673,133650921456). For each nontrivial scalar class shown the least positive trace pair already has Δ>0; for the trivial class use unequal first two lifts. Thus the displayed minima follow by direct monotonicity and exact discriminant tests.

## Regulator consequence

For logarithmic gaps s,t≥0 and ℓ=s+t, TS=3+2(cosh s+cosh t+cosh ℓ)≤5+4cosh ℓ. Therefore every nonidentity member of the ray subgroup U has spread ≥ arcosh((C(D)−5)/4). The hexagon spread≤L has area L² in coordinates log u1,log u2, log u3=−log u1−log u2 (vertices ±(2L/3,−L/3), ±(−L/3,2L/3), ±(L/3,L/3)). Minkowski yields

    R(U) ≥ 1/4 arcosh((C(D)−5)/4)^2.

For one nonsplit cube-root mark this is asymptotically (log D)^2, four times the former leading coefficient. For one arbitrary mark the uniform D^(3/2) bound gives at least 9/16(log D)^2 asymptotically. For several marks each actual coherent pattern remains in the finite bank above. This is a subgroup covolume bound, not a lower bound of the same strength on the full field regulator, nor a proof of existence of a second trace-zero generator.

Archive lenses: [conditional Golay holonomy counts](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37) retain the actual twist rather than aggregate count; [Pollock norm-one Laurent rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) separates unit orbit and physical positive solution; [Golay price regions with erasure](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) shows why simultaneous two-coordinate restrictions can strengthen a scalar floor.