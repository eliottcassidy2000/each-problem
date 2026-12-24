# S337: exact Hamilton mass, fair mean anchor count, and signed parity on the first strong terrace

Archive index 5395. The [first terrace classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md) identifies its isomorphism classes with all subsets of n−4 normalized interior anchor sites, and gives a four-state interval-packing transfer for H. Let S_n=sum H(T) over classes on this terrace, K(T) the number of selected interior anchors, and J_n=sum (-1)^K H. Then for n>=4:

* S_4=5, S_5=18, S_n=3 S_(n−1)+2 S_(n−2) for n>=6.
* Under probability proportional to H among terrace classes, E K=(n−4)/2 exactly. Thus the Hamilton mass does not bias the **mean number** of anchors, although it is not uniform across anchor counts or subsets.
* J_4=5 and J_n=4(n−5) for n>=5. The relative even/odd Hamilton mass imbalance is J_n/S_n, exponentially small, but its exact signed numerator is only linear in n.
* Uniform-class mean H is S_n/2^(n−4), asymptotic to C((3+sqrt17)/4)^(n−4), C=(21+5sqrt17)/(2sqrt17). This is an average over one score terrace, not the full metagraph, and not a typical-value or coverage theorem.

## Bivariate gap proof

Write F(x,y)=sum H(T)x^(n−1)y^K(T), also including the auxiliary n=3 word with one positive gap, H=3, K=0. Use x^(r+1) for a gap of length r and y for each additional gap (equivalently an interior anchor). Normalized gap lists have first and last gaps positive, with a single positive gap allowed. Interior gaps may be zero. Use the four-state transfer from the source, states E,A,O,W=closed, open containing a positive gap, open pure-zero odd and even. Define U=x²/(1−x), V=2x²/(1−2x), t=xy and c=(1+t²)/(1−t²). The positive-gap weighted transfer sends old states to (U(E+A+2W), V(E+A+O+W),0,0). A zero gap sends them to x(E+A+2W,A,E+W,O).

Let (E,A,O,W) now denote the formal series for lists beginning at a positive gap and allowing arbitrary subsequent gaps, with one factor y for each additional gap. The initial vector is (U,V,0,0). Therefore
    O=t(E+W), W=tO,
    E=U + t/(1−x)(E+A+2W),
    A=V+tA+y V(E+A+O+W).
Eliminate O,W to get E+A+2W=cE+A and E+A+O+W=E/(1−t)+A. Put
    B=t/(1−x), P=1−Bc, Q=1−t−yV, J=yV/(1−t).
Then
    PE−BA=U, −JE+QA=V,
    E=(UQ+BV)/(PQ−BJ), A=(PV+JU)/(PQ−BJ).
Enforcing a positive last gap (or just the single initial gap) gives
    F(x,y)=E(1−tc)+(1−2t)A.
Indeed subtract the contributions of lists ending in a zero gap from the unrestricted terminal state E+A+2W; the positive-only terminal contribution is E−t(cE+A)+A−tA.

These two rational equations prove the exact formulas by specialization and differentiation:
    F(x,1)=x²(3−4x−3x²)/(1−3x−2x²),
    F(x,−1)=3x²+5x³+4x⁵/(1−x)²,
    2 ∂_y F(x,1)=x∂_x F(x,1)−3F(x,1)+3x².
The last term corrects the auxiliary order 3. All three identities were also checked by exact formal rational-polynomial arithmetic, including the derivative.

Extracting coefficients gives the theorem. The mean is not a palindromicity statement: n=7 has anchor-count mass polynomial 33+79y+85y²+31y³ (not symmetric) but its first weighted moment is exactly 342=3·228/2.

## Replay

For all n=4..19, enumerate every subset of positions 2..n−3, append endpoints 0,n−1, form gaps r=s_(i+1)−s_i−1 and evaluate:
    E,A,O,W=1,0,0,0
    for r in gaps:
        C=E+A+2W
        if r>0: E,A,O,W=C,(E+A+O+W)*2^r,0,0
        else:   E,A,O,W=C,A,E+W,O
    H=E+A+2W.
The 65,535 subsets check the sum recurrence, alternating sum and centered weighted first moment. S_6..S_12=64,228,812,2892,10300,36684,130652. J_6..J_12=4,8,12,16,20,24,28. The normalized terrace isomorphism classification, not a random-labelled tournament approximation, is what justifies the equal class weights.

Archive lenses: [interval-packing terrace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md), [tribonacci zero corridor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md), [fixed-depth obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/exact/FIXED_DEPTH_OBSTRUCTION.md). Compare the peer's [fair labelled Hamming shell](https://github.com/eliottcassidy2000/each-problem/commit/91203856a1ee4da3c48898a5c760cec791e1548f): a vastly restricted physical cube can exhibit an exact fair first moment while its higher coefficients are asymmetric. The symmetric weighted mean does not imply a coverage theorem or equal Hamilton counts under cube complementation.
