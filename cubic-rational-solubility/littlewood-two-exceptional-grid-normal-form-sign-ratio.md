# Exactly-two noncommuting conic pairs: a four-parameter pencil normal form and quadratic-sign ratio

2026-12-30. This is the complementary partial geometry to [the one-exceptional pattern and unique-eigenline line proof](https://github.com/eliottcassidy2000/each-problem/commit/d5b0b00498a06e49f6c28b79879c19c3d1ea58d0). We retain only physically necessary constraints derived below; no claim of a completed discriminant factorization or rational point is made.

## 1. Pattern and local matrices

Keep the actual smooth three-conic mixed rank-one grid with both reciprocal pencils simple, and bijective pairing maps. Suppose the two triples have transitive arithmetic actions, and for each unordered P-pair exactly two Q conics are not simultaneously diagonalizable with that pair. The unique commuting Q label gives an equivariant bijection from P-pairs to Q labels; match it with the omitted P label. Thus Q3 commutes with P1,P2; Q2 commutes with P1,P3; Q1 commutes with P2,P3. The matched triples have the same permutation action.

Over a geometric splitting field jointly diagonalize P1,P2 and scale to
    P1=I, P2=diag(1,B,C).
Use the bijective missing-axis register for this pair to label its axes. Normalize each Q_j by its multiplier relative to P1. With Q1,Q2 exceptional and Q3 commuting, necessarily
    Q1=I+v v^T, v=(0,c,d),
    Q2=I+u u^T, u=(a,0,b),
where a,b,c,d are nonzero (each genuine offdiagonal block). Q3 differs from I by a nonzero single-coordinate diagonal update on axis one or two; axis three is its missing axis in this pencil. The corresponding multiplier relative to P2 is 1/C. No square-root normalization here is asserted to descend. The letters a,b,c,d are vector entries, distinct from the cubic correction of the full discriminant.

Q2 is simultaneously diagonalizable with P1,P3, hence Q2 commutes with P3 in this normalized matrix basis. Scale P3 so its rank-one difference from Q2 is
    P3=I+u u^T−r r^T
for some nonzero vector r. The rank-one matrix r r^T commutes with u u^T, so either r is proportional to u or r⊥u under P1=I. The proportional case would give two repeated eigenvalues of P3 and violate the simple P1,P3 pencil. Thus r⊥u. Moreover u and r are nonisotropic (the indicated simultaneous diagonalization and the simple P3 spectrum exclude isotropic rank-one blocks). The three P3 eigenlines are u, r and u×r. The missing eigenline for Q2 in the P1,P3 pairing is u×r, because I−P3=r r^T−u u^T.

Now Q1 and Q3 are the two noncommuting Q labels at P1,P3, so their rank-one corrections relative to I lie in complementary two-axis supports in this eigenframe and miss the other two distinct eigenlines u,r. If Q3 updates axis one of the original P1,P2 frame, that axis is not orthogonal to u and hence must miss r. Then r_1=0 and r⊥u implies r_3=0, so r is axis two. Q1 would miss u, but v·u=bd≠0, impossible. Consequently Q3 updates axis two, hence
    Q3=diag(1,B/C,1).
Its update direction e2 is orthogonal to u, so Q3 misses u (noncommuting status excludes missing two axes). Q1 must miss r, so r⊥v. Therefore
    r=ρ(u×v)=ρ(−bc,−ad,ac),   ρ≠0.
This fixes the physical grid pattern without independent relabeling of the matched Q/P triples. In particular P3 has nonzero entries 12 and 23; since P1,P2 have a simple common diagonal basis, none of its three axes can be a common generalized eigenline. The unique-common-eigenline parity argument does not apply to this pattern.

## 2. Exact necessary parameter constraints

Write A=a², B0=b², C0=c², D0=d², and K=ρ². All four squared entries are nonzero. The rank-one differences relative to P2 give
    D0=(C−1)(1−B+C0)/(1−B),
    B0=(C−B)((B−1)/B+A)/(B−1).
These follow by setting the determinant of each complementary 2×2 correction to zero; B,C are nonzero, distinct and distinct from 1.

In the Q1−P2 difference, write the rank-one vector (0,c',d'), with c'^2=1−B+C0 and c'd'=cd. Commuting of Q1 with P2,P3 means that the distinguished generalized eigenvector (0,c'/B,d'/C) is also an eigenvector of P2⁻¹P3. The first coordinate of P3(0,c'/B,d'/C) must therefore be zero. Using P3_12=−K abcd and P3_13=ab(1+Kc²), we obtain
    (1+K C0) d'/C = K c d c'/B.
Since all relevant coordinates are nonzero, this fixes
    K=B/[ C(1−B)+(C−B) C0 ].
The denominator cannot vanish. This is the needed literal commuting condition, not an independent parameter choice.

Put U=u·u=A+B0, R=r·r=K[(A+B0)(C0+D0)−B0 D0]. The preceding identities imply
    1+U=[C(B−1)+B A(C−1)]/[B(B−1)],
    R=[B A(C−1)+(C−B)C0]/[C(1−B)+(C−B)C0],
    (1−R)/(1+U)=K(1−B).
Simplicity and invertibility of P3 exclude zero eigenvalues and repetitions among 1+U,1−R,1.

The remaining rank-one multipliers are fixed by the actual missing eigenline:
    Q1−A0 P3 rank1, with A0=1/(1−R),
    Q2−P3 rank1,
    Q3−D P3 rank1, with D=1/(1+U).
Hence the normalized multiplier bank is
    [[1,1,1],[1,1/B,1/C],[A0,1,D]].
The geometric necessary conditions derived here reduce this pattern to the four squared-parameter slots B,C,A,C0, and the displayed determined vectors/scalars. One must still verify the literal rank-one identities, reciprocal simple spectra, and global cubic norm-square discriminant identity when constructing a model from arbitrary such parameters. The note makes no sufficiency claim for an arbitrary choice of these four numbers.

There is a useful reciprocal check: at P1, Q2 and Q3 are simultaneously diagonalizable because their rank-one update directions u,e2 are orthogonal, and the other two Q-pairs are not (u·v=bd≠0 and v·e2=c≠0, their directions are independent). P-transitivity therefore makes the dual pattern exactly-two noncommuting as well; the unique commuting pair at P1 omits Q1. By equivariance the corresponding dual bijection on labels is consistent with the original one.

## 3. Arithmetic relabeling and the norm-one auxiliary ratio

The multiplier normalization is fixed by row-one ones, row-two first entry one and row-three second entry one. Its parameters are thus independent of the chosen matrix representatives after those normalizations. Simultaneous cyclic shift of the P/Q labels (1,2,3)→(2,3,1) followed by renormalization sends
    (B,C,A0,D) ↦ (B/(CD), B/A0, B/C, 1/C).
Indeed the permuted rows are [1/B,1/C,1], [1,D,A0], [1,1,1], and column then row normalization gives the formula. Simultaneous transposition exchanging labels two and three sends
    (B,C,A0,D) ↦ (A0/D, A0, C, C/B).
It follows that the ratio J=A0/C is fixed by the cyclic subgroup and sent to J⁻¹ by the transposition.

In an actual common cubic-field action this means:
- For cyclic C3 action, J∈E*.
- For S3 action, J belongs to the quadratic sign field E2 and N_{E2/E}(J)=1.

The cyclic conjugates C0'=C, C1'=B/A0, C2'=1/D give
    B=J C0' C1',   D=1/C2',   A0=J C0'.
In the S3 case C itself need not belong to the marked cubic field, because the transposition fixing label one swaps C and A0. But choose t∈E2* with τ(t)/t=1/J by explicit quadratic Hilbert90: if J≠−1 take t=1+J, and if J=−1 take any nonzero trace-zero element. Then τ(tC)=tC, so tC lies in the actual cubic field of label one. The cyclic conjugates of that rescaled parameter supply a marked same-field parameter, with J retaining one norm-one quadratic scalar. This is a physical multiplier transport law, not an assumption that arbitrary matrix diagonalization descends.

## Scope

The one-exceptional pattern has a unique common E-eigenline and hence an actual E-line by cubic parity. The present exactly-two pattern genuinely lacks that shared axis and is not covered by the parity proof. The [full-rank half-contact determinant gluing](https://github.com/eliottcassidy2000/each-problem/commit/6261e216d408a31d01c2acd2dc08363aa04d44e9) offers a different finite norm-square and sign-character constraint when its rank hypotheses hold. Neither this multiplier reduction nor that arithmetic constraint has been shown to produce an E-line. The all-three-noncommuting and dependent-frame branches remain separate. No general rational-solubility or primitive-recursive theorem follows.
