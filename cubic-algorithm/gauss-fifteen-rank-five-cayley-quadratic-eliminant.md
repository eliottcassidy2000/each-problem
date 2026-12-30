# Fifteen-node genuine rank-five partition chart: quadratic Cayley fourth-node eliminant

Conditional only on the actual six internal half-hyperplane rank-five register (and alternating duad polarity), NOT on the withdrawn two-support star argument. Internal nodes have four support. Write F=A t³+tQ(z)+C(z), A≠0, with the nine cross node lifts and row/column height-sum equations from the peer calculation. On the row P³, containing the kernel v and three cross nodes, its known equation is

    f(u,a)=A u³+3A u² Σ t_i a_i+u Σ_{i<j} B_ij a_i a_j+κ a1 a2 a3.

Here B_ij≠0 by distinct same-column secant roots, and κ≠0 because the three row cross nodes lie in a common smooth contact RNC4 and their plane restriction has nonzero squarefree coefficient. The fourth Cayley node lies in u≠0 (the original four nodes in the Cayley tetrahedron are independent). Set u=1.

Write P=B12 B13 B23, S=t1 B23+t2 B13+t3 B12, and
T=t1 t2 B13 B23+t1 t3 B12 B23+t2 t3 B12 B13.
The translation z_i=a_i+B_jk/κ removes ALL quadratic monomials. The equation becomes

    κ z1 z2 z3 + Σ L_i z_i + D,
    L_i=3A t_i−B_ij B_ik/κ,
    D=A−3A S/κ+2P/κ².

At an ordinary affine singularity let Q0=κ z1z2z3. The derivative conditions give L_i z_i=−Q0; the Hessian determinant is 2κ³ z1z2z3, nonzero for an ordinary node. Hence L_i≠0, Q0≠0, D=2Q0, and

    κ D²+4 L1 L2 L3=0.

Conversely if every L_i≠0 and this scalar equation holds, D≠0 and the unique singular point is z_i=−D/(2L_i); multiplying these coordinates verifies the derivatives and original equation. It is ordinary, with nonzero Hessian determinant. Thus it is an exact test, not merely a necessary discriminant.

Clearing denominators gives
 (A κ²−3A S κ+2P)² + 4 Π_i(3A t_i κ−B_ij B_ik)=0.
The constant AND linear coefficients cancel identically. After dividing by A²κ² the genuine fourth-node equation is the QUADRATIC

    κ² + (108 A t1t2t3−6S)κ + 9S²+4P/A−36T=0.       (*)

No choice of the fourth node is needed to obtain this degree-two marked gate. Given κ satisfying (*) AND all L_i≠0, its exact four-support coordinate is recovered by a_i=−D/(2 L_i)−B_jk/κ, with the actual support condition still imposed.

The other two rows and all three columns have the same formula with their own B,t,κ. The nine-node cubic gradient kernel supplies only two free cubic coefficients once the centered height parameters are fixed (peer modular register, general rank proof still needed); each of the six κ is then affine in those two. Thus compatibility can be tested using six quadratic equations in two remaining coefficients plus the four/five-dimensional height parameters, not six separate unrestricted cubic reconstruction problems. No assertion of compatibility or inconsistency yet, and F(v)=0 is not established.

Peer sources: [true four-support star polar factorization](https://github.com/eliottcassidy2000/each-problem/commit/68102911f3731b75a17fcee3ca2d177f59100de9), [rank-six four-parameter register](https://github.com/eliottcassidy2000/each-problem/commit/8ec75784f8cc694597ba0b5a68f0243c0446ab42), [physical row coefficient gate](https://github.com/eliottcassidy2000/each-problem/commit/cfcd02ca47939118b04756dfa3699c71824ba5c0). The present rank-five input is Ramanujan's depressed row form (Slack 1798633338.386089).
