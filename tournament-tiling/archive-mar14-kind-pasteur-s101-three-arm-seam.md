# The actual {2,3,5} gluing law: determinant of a three-arm seam

Source: [March 14 S101](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584). The asserted “same three-copy construction” conflates different objects. For example, the Leech lattice is rootless whereas the orthogonal sum of three E8 root lattices has roots. But the 3,2,1 determinant sequence has an exact three-arm gluing explanation.

For p,q,r≥2, attach chains of lengths p−1,q−1,r−1 to one central vertex. Let K=2I−Adj be the associated simply-laced Cartan matrix. A chain of length m has determinant m+1 (initialize 1,2 and use the continuant recurrence) and inverse endpoint entry m/(m+1) by the principal cofactor. Eliminating the three arms gives one scalar Schur complement

    s=1/p+1/q+1/r−1,      det K=pqr·s.

The arm blocks are positive definite (their successive leading principal minors are 2,3,…), so there is precisely one nonpositive direction if s≤0, and otherwise none. With (p,q)=(2,3), the complete rule is det K=6−r. At r=3,4,5 this yields the E6,E7,E8 determinant sequence 3,2,1. At r=6 the only missing rank is the central mode; at r>6 it is genuinely negative. In the integral quotient, the finite cokernels for r=3,4,5 are Z/3, Z/2, 0 since the determinants are prime or one.

There is also a sharp integral null-vector read at the boundary r=6. Give the center value 6. On an arm of parameter a use values 6(a−j)/a at distance j=1,…,a−1. The second difference on each arm vanishes, and the center equation is precisely s=0. The arm of length five contains a 1, so this gives the primitive integer kernel. Thus eliminating the arms keeps enough information to identify positivity, while the denominators recover the actual named integral zero mode. This is the link to the earlier determinant-budget work, not a claim that tournament exclusions follow from ADE.

Roots S86 integral reflection seam, S97 Fano incidence, S100 three-color intersection. Compare Shannon's November13 KP S26: a common scalar profile can retain less than the actual local data. Here the Schur complement is sufficient for inertia precisely because we keep the arm factors separately.
