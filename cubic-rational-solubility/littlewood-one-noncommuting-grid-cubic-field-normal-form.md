# One-noncommuting-per-pair grids have an exact common cubic-field multiplier normal form

2026-12-30. Extends [the rational multiplier/spectral restriction](https://github.com/eliottcassidy2000/each-problem/commit/8096858875ddcc7ae5b2255219085980020533ab) from a chosen matrix family to a precise geometric pattern. It applies over the geometric splitting field and then tracks actual arithmetic relabeling. It neither proves that every noncommuting grid has this pattern nor gives a rational point.

## 1. Guards and pattern

Keep the physical three-conic rank-one grid Q_j−b_ij P_i rank one with smooth distinct P_i and Q_j, both pencil banks simple, and bijective pairing maps in each P-pair. The simple Q-pencil guard follows from [the reciprocal Walsh proof](https://github.com/eliottcassidy2000/each-problem/commit/04d487d5ed0505303fdb170c6ccf85daca7b65e7) in the actual ordinary contact situation. Suppose an actual arithmetic group acts transitively on each three-conic family and preserves the grid. For each P-pair suppose **exactly one** Q_j fails to be simultaneously diagonalizable with that pair. This property refers to the common eigenbasis of the simple generalized pencil; it is invariant under representative scalings. Then the map from the three unordered P-pairs to the exceptional Q label is equivariant. Transitivity of Q labels implies it is a bijection. Relabel so that Q_j is exceptional for the pair of P-conics omitting P_j. The arithmetic action on the two triples is now the same permutation action by this identification, not an assumed matching.

## 2. Literal matrix normalization

Over the algebraic closure jointly diagonalize P1,P2 by congruence, take P1=I and rescale P2 to diag(1,B,C). Their eigenvalues are nonzero and distinct. Bijective pairing for this pair means the three rank-two differences have distinct missing axes. The one Q which is not diagonal has a single complementary offdiagonal block (the [rank-one grid proof](https://github.com/eliottcassidy2000/each-problem/commit/00b18b43710b57e2c44ce9d50851bd0f4ee7741b)). Arrange its missing axis to be coordinate three; this Q is Q3. The other Q1,Q2 are diagonal. Scale each Q so its rank-one difference from P1 is literal Q_j−I.

The two diagonal Q matrices each differ from I in one diagonal entry. Their updated coordinates must be distinct: otherwise their own generalized determinant ratio would repeat the two unchanged coordinates, violating the simple Q-pencil guard. Their missing axes in the P1,P2 pairing register are distinct from each other and from axis three. Choose labels and the first two coordinate axes so Q1's missing axis is one and Q2's is two.

P3 cannot be diagonal in this same basis: otherwise Q3's genuine offdiagonal block would make it exceptional for all three P-pairs, contradicting the exceptional-label bijection. It cannot have exactly two nonzero offdiagonal entries, because subtracting a scalar multiple from a diagonal Q would then give a rank-one symmetric matrix with exactly two nonzero offdiagonal entries; a rank-one symmetric matrix with two nonzero offdiagonal entries has all three nonzero. Nor can P3 have all three nonzero offdiagonal entries: normalize the differences Q1/b_31−P3 and Q2/b_32−P3, which are rank one with the same three nonzero offdiagonal entries (the negatives of P3's). In rank-one symmetric 3×3 matrices three nonzero offdiagonal entries determine all diagonal entries uniquely (for example entry 11 equals entry 12 times entry 13 divided by entry 23). The two rank-one matrices would be equal, forcing Q1,Q2 proportional. Therefore P3 has exactly one nonzero offdiagonal entry. It must be in the same upper 2×2 block as Q3; otherwise Q3−b_33 P3 has exactly two nonzero offdiagonal entries, again impossible.

Normalize P3's final diagonal entry to one (it is nonzero since P3 is invertible and block diagonal). For Q1,Q2 the offdiagonal difference with P3 is nonzero, so their rank-one differences are supported on the upper block, forcing b_3j=(Q_j)_33. Since the three b_3j values are distinct by bijectivity for P1,P3, Q1,Q2 cannot both have final entry one. Exactly one therefore modifies coordinate three, since their updates are in different positions. In the already matched labels this updater must be Q1: a diagonal Q updating only axis three commutes with the upper-block P3 as well as I=P1, so it is simultaneously diagonalizable with P1,P3. But the exceptional conic for the pair P1,P3 is Q2 by the physical label matching in §1, so Q2 cannot be that updater. The other Q2 must modify axis one (it cannot modify its missing axis two and cannot also modify axis three). No independent relabeling of the matched Q/P triples is used here. The P2 difference for each now fixes the modified value:
    Q1=diag(1,1,C),    Q2=diag(1/B,1,1).
For Q3, the final entry is one, and b_33 cannot equal one by the distinct ratios (b_32=1). Therefore the nonzero final entry of Q3−b_33 P3 forces its entire upper block to vanish: otherwise the matrix is not rank one. Thus P3 has upper block Q3_upper/b_33 and final entry one.

Write Q3_upper=I₂+[[s,r],[r,t]], r²=st, r≠0, and H=det(Q3_upper)=1+s+t≠0. The upper-block eigenvalues are 1,H. Since Q1−C P3 is rank one, b_33 is either C or C H. It cannot be C, because b_31=C. Hence b_33=C H. Put D=C H. The multiplier bank is exactly
    [[1,1,1],[1,1/B,1/C],[C,1,D]].
The P2 difference of Q3 fixes
    s=(C−1)(H−B/C)/(B−1),
    t=(B−C)(H−1/C)/(B−1),
    r²=st.
The distinct-pencil and noncommuting guards include B,C nonzero, distinct and different from 1; D≠B,1. Thus this pattern is a three-parameter geometric family of multiplier banks with the stated residual square choice. No assumption of a rational orthonormal frame is made here.

## 3. Actual same-field relabeling law

The displayed normalized bank is unique once the labels in this pattern are chosen: row and column scalings of an arbitrary bank are fixed by making row one all ones, row two first entry one, and row three second entry one. The remaining three parameters are the displayed B,C,D; the extra relation row three first entry C is an intrinsic consequence of the geometric normalization, not a free row choice.

Simultaneous cyclic shift of the P and Q labels (1,2,3)→(2,3,1), followed by exactly this bank renormalization, sends
    (B,C,D) ↦ (B/(CD), B/C, 1/C).
Indeed after permuting rows and columns the bank has rows
    [1/B,1/C,1], [1,D,C], [1,1,1],
and dividing columns by the first row, then normalizing the two rows, gives the displayed map. Similarly swapping labels two and three simultaneously sends
    (B,C,D) ↦ (C/D, C, C/B).
These transformations are genuinely over the same arithmetic splitting field, since the rank-one multiplier ratios are unique and Galois equivariant.

In the actual A4/S4 marked stabilizer with common conjugate P/Q triple action, the parameter C is fixed by the subgroup fixing label one: the action on the triple factors through C3 or S3, the kernel fixes all normalized entries, and the possible transposition fixing label one fixes C by the second formula. Thus C belongs to the cubic field K/E of label one. If its three conjugates (with repetitions allowed) are C0,C1,C2, in the indicated matching order they satisfy
    C0=C,  C1=B/C,  C2=1/D,
or equivalently
    B=C0 C1, D=1/C2, H=1/(C0 C2).
In the cyclic case this is read directly through a generator; in the S3 case it is the three-embedding statement in the splitting field, independent of the chosen cyclic permutation lift modulo the kernel. In terms of the same cubic field, the residual square constraints become
    s=(C0−1)(1−N(C))/(C0 C2(C0 C1−1)),
    t=(C1−1)(1−C2)/(C2(C0 C1−1)),
where N(C)=C0 C1 C2. In particular a norm-one C forces s=0 and so is excluded by this noncommuting pattern. This is an exact field norm restriction, not a claim that all remaining norm values are impossible. The offdiagonal square r²=st is measured in the saturated eigenframe; undoing a nonsquare diagonal of P1 changes the arithmetic square-class test.

If all three conjugates of C happen to equal a rational value, B=C² and D=1/C recover the rational spectral-compatible multiplier branch and the preceding [orthonormal-frame elliptic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8096858875ddcc7ae5b2255219080020533ab) if the normalized matrices are rational. For genuine conjugate C, its norm and trace are the arithmetic parameters; the rational elliptic argument cannot simply be applied over K without studying its additional points.

## 4. What this actually replaces

This classifies one exact offdiagonal pattern by physical rank-one computations and transports its normalization through the actual common cubic-field relabeling. It does not show that every noncommuting grid has exactly one exceptional Q per P-pair: zero, two, or three exceptional labels and globally dependent covector-frame cases need their own analysis. A projective congruence over the algebraic closure need not descend as an E-linear coordinate basis; all arithmetic statements here concern the uniquely normalized multiplier ratios, which do descend as stated. No line or point over E is produced, and no unrestricted cubic or IΣ₁ decision theorem is claimed.

Three archive links: [finite common-support pencil completion](https://github.com/eliottcassidy2000/each-problem/commit/ee5d0618a1963b097c2707762c2c1fa313d2bae6), [transitive singleton exception exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4225eaebc6a3b5e0edca39a15728fcc0f4b45d2a), and [actual noncommuting split full contact chart](https://github.com/eliottcassidy2000/each-problem/commit/e13926fff2d9a89904da61292791354f4e34b841) show why a local geometric grid is not the same as its conjugate arithmetic realization.
