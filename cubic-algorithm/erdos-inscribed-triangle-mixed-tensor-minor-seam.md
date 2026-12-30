# The inscribed-triangle normal form forces a quadratic mixed-tensor seam

This extends the actual [second disjoint norm-plane construction](https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c) and the [rank-one graph-line gate](https://github.com/eliottcassidy2000/each-problem/commit/069d7ea3073d5ee1f60159dae2717f2d95dbeb3b). Assume the reviewed inscribed-triangle condition: all nine restrictions of the three smooth q_i to the three discriminant lines are squares, and their three transverse vertices give invertible critical lifts. This section is conditional on that geometric input.

Use original split coordinates F=N(X)+sum_i X_i q_i(y)+c(y), with the three line vertices made y-coordinate points. Write T_{ij} for the i-th X coordinate of the actual singular lift above y_j. All entries of T are nonzero. The second norm plane is exactly X=Ty. The critical equations at its vertices give, writing {i,k,l}={1,2,3},

    q_i(e_j)=-T_kj T_lj.

Change coordinates X=x+Ty. Denote the new mixed coefficients as in the double norm-plane normal form, with A_i,m multiplying x_i y#_m and B_j,i multiplying y_j x#_i. Expanding the product N(x+Ty) gives exact formulas:

    B_ji=T_ij,
    A_im=T_kj T_lh + T_kh T_lj + Q_i,jh,  {j,h,m}={1,2,3},

where Q_i,jh is the coefficient of y_j y_h in q_i. The x_i y_j² terms cancel by the critical equations, as required by singularity of the second plane's axes.

A restriction q_i|span(e_j,e_h) is a square iff

    Q_i,jh²=4 T_kj T_lj T_kh T_lh.

Set P=T_kj T_lh and R=T_kh T_lj. Consequently every mixed entry satisfies the literal radical-free equation

    (A_im-P-R)²=4PR,
    or A_im²−2(P+R)A_im+(P−R)²=0.

In particular A_im=0 forces the corresponding two-by-two minor of T to vanish; the two possible roots coincide only if PR=0, excluded in the invertible critical chart. The B bank is exactly the transpose of T, not an independent set of variables.

The third condition in each row is genuinely ternary, not three independent sign choices. Writing a_j=q_i(e_j) and h_jh=Q_i,jh/2, the determinant of the 3x3 symmetric conic matrix is

    det(q_i)=2(h_12 h_23 h_31−a_1a_2a_3).

The three square conditions give (h_12 h_23 h_31)^2=(a_1a_2a_3)^2. Smoothness rules out the plus sign, so h_12 h_23 h_31=−a_1a_2a_3, and det(q_i)=−4 a_1a_2a_3. Equivalently

    product_(m=1..3)(A_im−P_im−R_im)
       = 8 product_(j=1..3) T_kj T_lj.

Thus at most FOUR possible mixed A rows per fixed T (not eight), at most 64 total split A banks and fewer after Galois compatibility. This is a finite coefficient reconstruction after T is supplied. It does NOT price T itself, guarantee a graph-line solution, or prove the inscribed-triangle geometry independently.

For each such candidate, feed the exact A,B into the earlier diagonal-plane and diagonal-line gates. The off-diagonal graph ratio is now simply b_m=−A_ij/T_ji with missing label m, and the six-cycle line holonomy uses the same actual two-by-two minors. These equations explicitly tie the new chart to the old conic tangencies rather than allowing arbitrary squarefree mixed tensors.

Three separate archive lenses: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md), [normalized cocycle flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The mixed seam is an actual quadratic identity with a global row-product sign, not an inferred point from the geometric line count. The unrestricted cubic rational solubility problem remains open.
