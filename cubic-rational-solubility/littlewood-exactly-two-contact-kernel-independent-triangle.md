# Exactly-two pattern: the physical contact-block kernel points form an independent triangle

2026-12-30. Strengthens [the reciprocal Walsh common-normal rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/438eec991b351d5373ff61ebadf9738f2a054088) and [the exactly-two noncommuting normal form](https://github.com/eliottcassidy2000/each-problem/commit/d2d3861a41ad32d07b543b4293f7fcb6c3e3e616). In the actual rank-six contact chart this excludes the remaining rank-one intersection of the norm-coordinate and contact-coordinate normal spaces in the exactly-two case. It is a geometric incidence result, not yet an E-line on the cubic.

## 1. Kernel point from two named half-contact lines

Retain the actual transitive three-conic setting with twelve distinct invertible outside nodes and exactly-two exceptional Q labels per P-pair. By the bijective half-contact pairing law, normalize a chosen pair's four projected points as z(ε)=(r1 ε1,r2 ε2,r3 ε3), with ε1ε2ε3=1 and each r_i nonzero. Suppose Q_j is the commuting conic at this P-pair. Its two half-contact forms are supported on the two distinct complementary axes k,l. Write the first form's support as axis k and the second as axis l (they cannot share one support, since their rank-one difference has rank two).

The reciprocal Walsh table has rank three; its three columns are in span(1,χ_k,χ_l), where χ_i=ε_i. Hence a vector of weights in its left kernel is χ_j. The actual x table differs by row scaling by c(ε), so the unique projective kernel in the four-dimensional contact-block span is represented by
    sum_ε [ε_j / c(z(ε))] · parent_node(ε).
It is nonzero because those four physical nodes are independent. Its x coordinates vanish; the base vector is the same weighted sum of their projections.

In the normalized sign frame, up to nonzero constants the three half-linear forms on the first conic are
    ℓ_j=ε_k,
    ℓ_k=A ε_l+B ε_j,
    ℓ_l=C ε_j+D ε_k,
with A,B,C,D all nonzero by the exactly-two pattern. On the other conic ℓ_l' has the two coefficients swapped (up to a sign), by the Walsh square-contact pairing. The cubic on the four crossings is a nonzero constant times the product of these half-line values. Thus its reciprocal, up to one constant independent of ε, is
    1/c ∼ ε_k(A ε_l−B ε_j)(C ε_j−D ε_k)
        = AC−AD ε_l−BC ε_k+BD ε_j.
The denominators here (A²−B²)(C²−D²) and the commuting half-line constant are nonzero by the crossing guard. In the normalized coordinate order (j,k,l), the kernel's base vector has entries proportional to
    (AC, −AD, −BC),
meaning actual base coordinates multiplied by r_j,r_k,r_l. This vector is nonzero and is killed by ℓ_k from the first conic and ℓ_l' from the second:
    A(−BC)+B(AC)=0, D(AC)+C(−AD)=0.
Therefore the physical x=0 kernel point for the pair is exactly the intersection of these two named half-contact lines. The two lines are independent (their missing axes differ and both complementary coefficients are nonzero). This construction retains the labels, not just the reciprocal rank.

## 2. Apply the exactly-two matrix normalization

Over the geometric splitting field use the [exactly-two normal form](https://github.com/eliottcassidy2000/each-problem/commit/d2d3861a41ad32d07b543b4293f7fcb6c3e3e616):
    P1=I, P2=diag(1,B,C),
    Q1=I+v v^T, v=(0,c,d),
    Q2=I+u u^T, u=(a,0,b),
    Q3=diag(1,B/C,1),
    P3=I+u u^T−r r^T, r=ρ(−bc,−ad,ac), K=ρ².
All a,b,c,d are nonzero; B,C are nonzero distinct and different from 1. The actual simultaneous diagonalization labels are that Q_j is the sole commuting conic for the P-pair omitting P_j. All reciprocal pencils are simple. Put p=b/a, q=d/c, L=(1+K c²)/(1+K(c²+d²)). By the exact commuting condition from that normalization,
    L=C(B−1)/(B−C).
For clarity the q named here is a scalar ratio of vector coordinates, not a field-valued quadratic form.

For the P1,P2 pair, Q3 is the commuting conic and updates axis two on P1 (axis one on P2). By §1 its kernel point is therefore the intersection of the Q2 half-line on P1 and the Q1 half-line on P2, i.e. ker u ∩ ker v', where Q1−P2=v'v'^T with v'=(0,c',d'). The base points normalize with relative squared coordinates y²/z²=(1−C)/(B−1). The rank-one contact swap gives d'/c' = (c/d)(1−C)/(B−1). Equivalently this follows from c'd'=cd and c'^2=1−B+c² using the rank-one determinant relation for Q1−P2. Thus write
    Z12=(p, [(1−C)/(B−1)]/q, −1).

For the P1,P3 pair, Q2 is the commuting conic. It updates the u eigenaxis on P1, and the other exceptional Q missing that axis is Q3. The kernel intersection is therefore the Q3 half-line e2 on P1 and the Q1 half-line r1 on P3, where Q1−A0 P3=r1 r1^T, A0=1/(1−r·r). The matrix entries are
    (Q1−A0 P3)_11=−A0 a²[1+K(c²+d²)],
    (Q1−A0 P3)_13=−A0 ab(1+K c²).
The first is nonzero, since 1+K(c²+d²)=0 would give the repeated eigenvalues 1+u·u=1−r·r by the normal form identities. Thus r1_3/r1_1=pL. It follows that
    Z13=(−pL,0,1).

For the P2,P3 pair, Q1 is the commuting conic. In the P2-relative frame its update direction is the distinguished Q1 generalized eigenline, and the exceptional Q3 misses it, since Q3's update relative to P2 is axis one and Q1's update has zero first coordinate. To see it cannot miss two axes, use its actual noncommuting status in this pair. The kernel is therefore the intersection of the Q3 half-line e1 on P2 with the Q2 half-line r on P3. From r=(−ρ bc,−ρ ad,ρ ac) it follows that
    Z23=(0,1/q,1).

The determinant of these three representatives is
    det[Z12;Z13;Z23] = (p/q)[−1+L(1+(1−C)/(B−1))]
                     = (p/q)(C−1) ≠0.
This is a literal independent triangle, not a collinearity extrapolation.

## 3. Physical common-normal consequence

In the actual rank-six symmetric contact chart with matched four-site blocks, each P-pair's parent span is ker h_i∩ker h_j, for its corresponding physical contact pair. The previous rank theorem gives dim(U∩H)≤1, with U the span of the three norm X coordinate covectors and H the span of the three contact covectors. On the base plane ker U, the restricted H map has rank at least two. If the common-normal rank were exactly one, the common relation has all three contact coefficients nonzero (it cannot lie in any contact pair plane). Hence each pair of the three contact restrictions is independent and its common kernel on ker U is precisely the same one-dimensional kernel of all three restrictions. All three kernel points Z12,Z13,Z23 would coincide. Their independent triangle contradicts this.

Therefore **U∩H=0** in this actual exactly-two noncommuting pattern. The three physical contact restrictions are an isomorphism on the norm-base vector plane, and the three calculated Z points are exactly their coordinate axes, transported by the marked-field action. This is stronger than the previous generic rank≤1 conclusion.

No vanishing of the base cubic c at these three points has been established (the kernel vectors need not lie on the parent). Independence does not give an E-line contained in X. Any use of the physical contact-plane geometry still needs the actual determinant/contact charts of the same nodes, not merely an arbitrary matrix grid. The [exact norm-square arithmetic constraint](https://github.com/eliottcassidy2000/each-problem/commit/24c3e194d13a1f88e773eee2cb261eec5020f89b) is complementary; the [exactly-three linear triangle reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/d6ed5be6ac0013854417fecedf3a41897ef96670) has no commuting half-line and is not covered by these kernel formulas. No unrestricted primitive-recursive cubic decision follows.
