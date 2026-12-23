# Sharp exponential tariff for every nonzero C2 digit under arbitrary re-marking

Source: [Opus S77](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_parent_c2_digit_heredity_20261104.md), which classifies digit 1/2 children and grandchildren. Inherited [multiport operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/multiport_defect_grammar_20261103/construction/RESULT.md), equations (4),(6),(12). We prove an all-digit growth theorem for literal repeated C2, with arbitrary choice of old mark, no changes to old arcs.

Let B_t be the tournament after t C2 operations on nonempty B_0; write h_t=H(B_t), S_v the two-slot start cover count, σ_v=S_v−h, and D_v=h−H(B−v). The latter is nonnegative by Hamilton path insertion. The marked operation at a gives x→a only, then old B→y→x, with H'=h+2S_a=3h+2σ_a. In particular h_t>=3^t h_0.

**Theorem.** For EVERY t>=2, the only zero digit of B_t is the newest x. All other vertices obey the sharp bound

    σ_v(B_t) >= 2 h_(t−2) >= 2·3^(t−2) h_0.

For a zero-ready initial source and subsequent x-transport at each step, equality is attained at the newest y at every t>=2. Thus no fixed positive digit can recur indefinitely in genuine C2 growth, no matter how the old mark moves. This does NOT rule out H-neutral repairs, C4, or other births.

## A. Unmarked old vertices incur an immediate charge

Write P for the subset path polynomial including the empty path; A_v for the start-v polynomial, A=A_a, E the end-a polynomial, Q the polynomial of paths starting v and ending a. All products over the squarefree subset ring of the source; brackets extract the old full vertex set. For v≠a, its start polynomial in the child is

    A'_v = A_v + x(A_v−Q+A_v A) + y A_v + xy(A_v+2 A_v A).

Indeed with x only, either x ends the old path not at a or x follows an initial path from v and immediately precedes a. With y only, y ends the path. With both, y→x is the final pair, or x→a and y sits before x or at the end. This is an exact partition of possible paths.

Multiply by P_C2 from the inherited equation (6) and read the full coefficient:

    S'_v=4 S_v + 6 L−J−K,
    L=[P A_v A], J=[P Q], K=[E A_v].

The J,K counts are disjoint subfamilies of S_v, because a lies in opposite slots; hence J+K<=S_v. Also S_a<=2L: split the path containing v before v in a two-slot a-cover. If v lies in the free slot, the resulting three slots have types P,A_v,A; if v lies in the a-slot, it lies strictly after a and the types are P,A,A_v. Each type maps injectively to the count L, retaining the split; the two types may overlap. Therefore

    σ'_v = S'_v−h−2S_a >= 3 S_v−h+2 L >= 3σ_v+2h.

This is a strict exponential old-name tariff, not merely the preceding degree lower bound.

## B. The marked vertex and the two newborns

Inherited σ'_a=2σ_a+D_a. Deleting a in its child leaves (B−a)→y→x, so

    D'_a = D_a+2S_a.

Selecting the SAME old a for two successive steps thus gives

    σ''_a = 2σ'_a+D'_a = 6σ_a+3D_a+2h >=2h.

The newest x has σ'_x=0, H(child−x)=h (old B→y), hence D'_x=2S_a>=2h.

The newest y has σ'_y=h−e_a and H(child−y)=h−e_a+S_a, so D'_y=S_a+e_a. If it is selected immediately next, its digit becomes 2(h−e_a)+S_a+e_a=2h+S_a−e_a>=2h.

Every endpoint count in the child is at most S_a. For old v, the inherited endpoint polynomial (6) gives [P Q_av], a subcount of S_a (also if v=a). For x it is h (all old path then y,x); for y it is S_a (paths in the intermediate X not ending at x, which equals H(X)−(h−e_a)). Thus max e'_v<=S_a, while h'=h+2S_a. At the next generation its native y digit is at least h'−S_a=h+S_a>=2h.

## C. Exhaustive last-two-step case split

At t>=2 let h=h_(t−2). There are only five kinds of vertex other than the new x:
1. new y: by B, digit >=2h;
2. old vertex not marked at step t: by A, >=2h_(t−1)>=2h;
3. old vertex marked at both steps t−1 and t: by B, >=2h;
4. old vertex unmarked at t−1 then selected at t: by A its previous digit >=2h, and current digit >=twice that;
5. previous newborn selected at t: by the explicit D_x / y identities in B, >=2h.

All are strictly positive. This proves uniqueness of zero and the stated lower bound. For an initial zero-ready mark and subsequent native x-transport, h_t=3^t h_0. The newest y has σ=h_(t−1)−e_x(B_(t−1))=3h_(t−2)−h_(t−2)=2h_(t−2), giving equality. The bound is therefore sharp for every depth and every initial zero-ready height.

## Controls and links

Exact labelled subset-DP controls on arbitrary-mark chains from singleton and three-name seeds verified the marked formula and unmarked inequalities, with 360 old-mark tests plus 300 independent unmarked/endpoint tests. The whole proof is algebraic, not an extrapolation from these examples.

The sharp exponential floor is the stronger counterpart of the archived no-1/2-heredity theorem, and recovers its post-grandchild disappearance of every previously bounded digit. It extends S192 missing-slot survival, S202 marked forward neutrality, and S203 sensitivity of physical rather than quotient reads. KPS S11 dyadic image contraction is complementary: this physical C2 digit side has an exponential expansion budget. No ternary-parent completeness and no general H-neutral preparation obstruction is claimed.
