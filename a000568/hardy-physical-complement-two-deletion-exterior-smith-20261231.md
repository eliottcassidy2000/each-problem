# Integral Smith form of the physical two-deletion complement observer

Source: [Nemenyi's all-order reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/eb00ed27cf942ebdf86e69b8d6e790318e42a57c). Its marked chord difference M is linear in the original strict-spine chord signs x. Put N=n−1, m=binom(N,2) and L=2M as the integer matrix acting on the m chord coordinates. The full Smith form of L is:

- N=2k+1: m−k units, k copies of 4.
- N=2k: m−k units, one 2, k−1 copies of 4.

In particular det L=(-1)^m 2^(N−1); det of the rational observer M is (-1)^m 2^(N−1−m). Thus only dyadic obstructions occur, and the integral inverse of the doubled observer has denominator at most 4. These are linear-lattice statements, not surjectivity of the finite sign cube or an unmarked deck read.

## 1. Exterior-square reduction
Use chord indices (i,j) with original j≥i+2, relabel the column as j'=j−1 so 1≤i<j'≤N. The source triple formula gives L's two increasing coordinates signs +1 in i, −1 in j' and decreasing signs −1 in i, +1 in j'; the diagonal is −[i=1]−[j'=N]. Moves crossing i<j' are absent. In particular at the inner edge the consecutive triple's −2 cancels the two missing increasing-to-contact contributions. Conjugate by the diagonal signs (−1)^j'. This makes both increasing neighbor signs +1 and both decreasing signs −1. The resulting matrix is the additive exterior-square operator B^[2] on wedge^2 Z^N, where B is the tridiagonal N×N matrix with superdiag +1, subdiag −1, diagonal −1 at the two ends and zero elsewhere. On wedges B^[2](u∧v)=Bu∧v+u∧Bv. The index order makes the contact terms zero without any boundary correction.

Let F_0=1, F_1=t, F_r=tF_(r−1)+F_(r−2). This is the zero-end diagonal tridiagonal characteristic recurrence. By expanding the two endpoint diagonal changes in the determinant,

    p_N(t)=det(tI−B)=F_N(t)+2 F_(N−1)(t)+F_(N−2)(t).

The vectors e_1,Be_1,...,B^(N−1)e_1 are an integral unimodular basis (triangular with diagonal ±1). Hence (Z^N,B) is the cyclic module Z[t]/p_N, multiplication by t.

## 2. An integral exterior-quotient identity
For ANY monic p(t)=P(t²)+tQ(t²), let B_p denote multiplication on Z[t]/p. Then

    coker(B_p^[2]) ≅ Z[z]/(P(z),Q(z)), z=t²,

as abelian groups. Proof: first take the infinite free module Z[t] and quotient its exterior square by the image of the additive multiplication operator. Its relation t^(i+1)∧t^j=−t^i∧t^(j+1) reduces a monomial wedge to (−1)^i(1∧t^(i+j)); even total exponents vanish because the wedge with equal exponents is zero. The surviving odd monomials are genuinely independent: the map u∧v↦ odd part of u(−t)v(t) kills the operator, is alternating, and sends 1∧t^(2k+1) to that monomial. These two maps are inverse. Now pass to Z[t]/p; its exterior square is the quotient by wedges containing a factor in the ideal (p). Their images generate exactly the odd parts of t^j p(t) for j≥0, with changing the sign of t or swapping arguments making no difference to the subgroup. On identifying odd polynomials t Z[t²] with Z[z], these generate Q and P and their z-multiples. This argument is integral throughout and does not divide by 2 (odd part means retain odd powers).

## 3. Apply to p_N
Each F_j has parity j. Consecutive F_j are Bezout-coprime in Z[t] by their recurrence down to F_0=1. In particular R(z)=F_(2k)(t) and H(z)=F_(2k−1)(t)/t are Bezout-coprime over Z[z]: take a Bezout combination in Z[t] with F_(2k) and tH, then take its even part. The same statement holds with R=F_(2k−2), H=F_(2k−1)/t.

Odd N=2k+1 (k≥1): P=2R, Q=R+2H for R=F_(2k), H=F_(2k−1)/t. Thus (P,Q)=(Q,4H)=(Q,4) because H is a unit modulo Q (Bezout). Q is monic of degree k, so the quotient is (Z/4)^k.

Even N=2k: P=zH+2R, Q=2H where H=F_(2k−1)/t, R=F_(2k−2). The ideal contains 4H and 4R=2P−zQ, hence contains 4. The quotient modulo 2 is F_2[z]/(zH), dimension k. To get the exact order without further congruence arithmetic, in the free rank-k ring Z[z]/P (P monic), the extra relation is multiplication by 2H. Its determinant magnitude is |Res(P,2H)|=2^k |Res(P,H)|=2^k·2^(k−1)|Res(R,H)|=2^(2k−1), since H is monic of degree k−1 and R,H are Bezout-coprime. Thus there are k nontrivial cyclic factors, each order 2 or 4, with total valuation 2k−1. Necessarily one 2 and k−1 fours. This also covers k=1, H=R=1.

The determinant sign follows without numerical roots: B+B^T is negative on the two endpoint coordinates and zero elsewhere. An eigenvector of B with Re λ=0 would have first coordinate zero, and then the tridiagonal recurrence forces every coordinate zero. Thus every eigenvalue has Re λ<0. All additive exterior-square eigenvalues λ_i+λ_j have negative real part, so their product has sign (−1)^m (nonreal conjugate pairs give positive factors). Together with the integer index just computed, this proves the determinant.

## 4. Replay
Build L using the explicit strict-spine chord neighbor rule. Exact Bareiss determinants N=2..16 were (−2,−4,8,16,−32,−64,128,256,−512,−1024,2048,4096,−8192,−16384,32768). Mod-2 ranks N=2..30 give nullity floor(N/2). Mod-4 unit-pivot elimination N=2..20 gives residual even block rank after division by 2 equal to one for even N and zero for odd N; remaining Smith valuations match the determinant. No numerical determinant assumption is used in the proof.

The additive compound transports the archive's [two-tile shared seam](https://github.com/eliottcassidy2000/math/commit/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a) into an integral exterior quotient rather than a scalar rank; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) identifies where the diagonal loss lives; [Cartier/Frobenius gluing distinction](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) motivates retaining the actual 4-torsion instead of just a real determinant. This is a marked physical complement observer; ordinary converse has no such information.
