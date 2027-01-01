# The real-moment obstruction and a complete tracial *-moment boundary for tournaments

Source [kind-pasteur June 14 S8, HYP-2507–2509](https://github.com/eliottcassidy2000/math/commit/004bc6efb6e9704e957d0d7092effd2b3a63f506) proposes a "baby Hodge" moment region for tournament invariants. The following distinguishes actual positivity from an invalid real-spectral moment model and shows precisely why adding transpose moments alone cannot recover named support.

Let A be the 0/1 adjacency matrix of a tournament on n sites, u the all-ones vector, S=A−A^T, J=uu^T, and s=A u−(n−1)u/2.

## 1. The ordinary real moment cone fails at its first nontrivial minor

Let m_j=tr A^j. Then m_2=0 and m_3=3c3. The degree-one/two Hankel principal submatrix [[m2,m3],[m3,m4]] has determinant −m3², strictly negative for every nontransitive tournament (every nontransitive tournament has a directed triangle). Thus these power sums cannot represent moments of a positive measure on the real line, even at order four. Conversely a transitive tournament is nilpotent and its spectral moments are exactly n times the unit mass at zero. The usual Hamburger positivity criterion would incorrectly discard *all* nontransitive tournaments.

## 2. A valid positive register is noncommutative

For words W_i in A,A^T the Gram G_ij=tr(W_i^T W_j) is positive semidefinite. For W_i=A^i its rank (once i runs past n) is exactly the degree of the minimal polynomial: tr(X^T X) is the Frobenius norm squared, so the Gram kernel is precisely the linear dependence among powers. Non-normality is also exact:
  AA^T−A^TA = AJ−JA = su^T+us^T.
Since s⊥u, the nonzero eigenvalues are ±√n ||s||, or there are none in the regular case. In particular ||AA^T−A^TA||_F² = 2n||s||². This identifies regularity as the exact normality gate, not the validity of real Hankel positivity.

## 3. But even ALL tracial noncommutative moments have the adjacency-spectral boundary

The tournament identity A=(J−I+S)/2 and A^T=(J−I−S)/2 expands every word in A,A^T into scalar linear combinations of words in S,J,I. Trace of a pure S word gives tr S^k. For any word containing J, use cyclic rotation and J=uu^T:

  tr(J S^k1 J S^k2 ··· J S^kr) = ∏_j u^T S^kj u.

All moments are therefore polynomials in the two registers tr S^k and u^T S^k u. The [earlier exact adjacency spectral parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/8cad1257be20853268b00afd8b522c5d8891d618) recovers these from the adjacency characteristic polynomial: with T=2A+I=S+J, the even/odd powers of det(zI−T) separate det(zI−S) and the rank-one coronal. Thus two adjacency-cospectral tournaments agree on tr(W(A,A^T)) for every noncommutative word W, no degree bound. Conversely the ordinary power sums themselves recover the characteristic polynomial (Newton identities). In particular arbitrary Gram inequalities built out of these tracial words cannot break an adjacency-cospectral collision of Hamilton counts; additional marked information is logically necessary.

A single elementary example of a separating type of observable is the named diagonal projection E_i: tr(E_i A E_j A^T)=A_ij²=A_ij. With two physical marks the statistic remembers an actual arc, unlike the scalar tracial moments. Summing suitable named pair products need not collapse to a trace of a word: this is exactly where the [cospectral theta effect](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) can survive. This is a sharp algebraic boundary for the proposed moment model, not a classification of the full integer realizability region or a statement about the geometric Hodge conjecture.
