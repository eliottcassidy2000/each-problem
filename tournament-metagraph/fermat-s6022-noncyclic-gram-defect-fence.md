# Global noncyclic Gram-defect fence, with exact first shell (S6022)

Source [packing/Hadamard flatness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/packing_hadamard_flatness_20261117/README.md). The archive obtains a cyclic order-n lower bound 64n for a nonflat skew row, and exact five-cycle/triangle-pair/deletion tariff. We remove the cyclic assumption with a different global obstruction.

## Theorem

For a regular tournament of order n≡3 mod 4, let A be its skew sign matrix and D=AA^t−nI+J, E=||D||_F². If E>0, define B=D/4, S the set of nonzero rows of B, m=|S|, and d the smallest support size of a nonzero column. Then

- E is a multiple of 64; d≥2.
- rank B is even and at least 4; n rank B≤m(m−1).
- n−sqrt(E/2) ≤ (m−2)d+1 ≤ E/16−3.

In particular every nonflat regular tournament, whether circulant or not, satisfies an explicit linear-scale bound E/16+sqrt(E/2)≥n+3, and E≥192. At n≥11, E≥256. The first universal positive shell 192 occurs at n=7. The cyclic 64n inequality remains stronger in its particular family; it cannot hold without the cyclic hypothesis.

For n≡1 mod 4, the exact entrywise lower bound is E≥4n(n−1), with equality iff every off-diagonal defect is ±2. In that equality case the signs form a regular symmetric graph of positive degree (n−1)/2, and the defect eigenspaces on 1-perp have even dimensions.

## Proof

The source gives regular t_ij=(n−(AA^t)_ij)/4, so for i≠j, D_ij=n+1−4t_ij. The diagonal is zero. Thus for n≡3 mod4, B is symmetric integral with zero diagonal and row sums zero (A1=0). Each nonzero row has ≥2 nonzero entries. Sum of all unordered B entries is zero, so sum of their squares is even mod2. E=32 sum_(i<j) B_ij² is a multiple of64.

A commutes with D (both A² and J), and A is invertible on 1-perp: modulo2 the sign matrix is J−I and has rank n−1 when n odd. Over Q rank is therefore at least n−1, and A1=0 gives equality. Each nonzero B eigenspace is a real A-invariant subspace in 1-perp. Since A is invertible and skew on that subspace, the dimension is even. B has trace zero, so if nonzero it has both positive and negative eigenvalues, giving rank≥4. Every vector in im B has support inside S. On this image A acts as the restriction of the m×m skew sign submatrix A_S. If r=rank B, then its squared Frobenius norm on im B is nr+tr(D|im B)=nr. Indeed AA^t=nI−J+D, and the remaining eigenvalues of D vanish. Norm of an operator restricted to an invariant subspace cannot exceed its full Frobenius norm. Hence nr≤||A_S||²=m(m−1).

For a nonzero column b of B with minimum support d, Ab=B A e_j is supported in S by commutation. Put L=||b||_1. Since each diagonal A_ii=0 and all other entries have absolute value1, |(Ab)_i|≤L−|b_i| for i in S. Consequently
||Ab||²≤(m−2)L²+||b||²≤((m−2)d+1)||b||².
Meanwhile ||Ab||²=n||b||²+b^t D b; every eigenvalue of D has even multiplicity on 1-perp, hence its norm is at most sqrt(E/2). Combining proves the first inequality. As all m nonzero columns have at least d integral nonzero entries, E/16=||B||²≥md. Thus ((m−2)d+1)≤E/16−2d+1≤E/16−3. This is the promised all-order fence.

Also E/16≥2m, so m≤E/32. If E≤128 then m≤4, hence 4n≤m(m−1)≤12 and n≤3 where the unique regular tournament is flat. If E=192, m≤6 forces n≤7. At n7 the outgoing masks (112,97,19,7,74,28,44) attain E=192 (explicit computation). The n≡1 case is immediate since off-diagonal D_ij≡2 mod4; each absolute value is ≥2. Row sums require equal numbers of ± signs at equality. The same invertible-skew commutation proof establishes the even-dimensional eigenspaces.

## Five-cycle and packing implications

On comparing with a flat regular tournament of the same order (only if one exists), the archive law gives loss C5=E/32 and excess D2=E/64. Thus the least possible positive gap is six five-cycles and three disjoint-triangle pairs, attained at order7, not the cyclic interval example which has E448. The coefficient q^(n−5) of the first aggregate vertex-deletion sum changes by −E/16, whereas the diagonal n−4 coefficient stays blind. The spectral fence forces that absolute deletion difference ≥n+3−sqrt(E/2), and the linear-scale E=Ω(n) law follows, with no flat existence assumed.

## Numerical control

Exhaustive labeled regular tournaments of orders3,5,7 (2,24,2640) and every skew cyclic row at each odd order9 through25 (8176 total) were checked, 10842 boards total. No fence violations. Minimum positive E at orders7,9,11,13,15,17,19,21,23,25 on these declared families: 192,288,704,624,1920,2176,3648,3024,4416,4000. The first three small orders are general; the larger orders are cyclic only, not an unrestricted extremal census.

Three archival hooks: THM-309 Paley five-cycle design, G(x,y) transverse recovery by singleton deletion, and the compensated ×7 chain consuming one matched color coordinate per wrap. The peer [Klein bicycle/cut lift](https://github.com/eliottcassidy2000/each-problem/commit/65857e8f3e317d9ef7d64feae26ec67887caa216) shows why an integral linear lift and a nonnegative realization are different: here the real skew invariant space and support geometry supply constraints that the scalar parity defect does not. No assertion of universal Chan–Pak placement, a general Hadamard conjecture proof, or arithmetic shtuka construction.
