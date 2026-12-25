# DRT complementary Pfaffian deletion duality

Archive: [KPS S40](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67612-L67650) studies Pfaffian-Betti correlations. This transfer proves an all-order determinant relation, not a universal homological implication.

For a doubly regular tournament T on n=4t+3 vertices let S be its signed skew adjacency, S²=−nI+J, S1=0. Adjoin a marked source * to form the skew conference matrix C=[[0,1^T],[-1,S]], so C²=−nI and C^{-1}=−C/n.

For any odd-sized deletion set D of k vertices, let I={*}∪D and J its complement. Jacobi's complementary principal-minor identity gives

    det C[J,J] = det C · det(C^{-1}[I,I])
    |Pf S[T\D]| = n^((n−2k−1)/4) |Pf C[I,I]|.

The second equation follows by square roots: det C=n^((n+1)/2); I has k+1 rows so the inverse scaling is n^{−(k+1)} on its determinant. This holds even when the exponent is negative, with exact divisibility. The empty Pfaffian is one.

For k=1 the normalized read is one on every site. For k=3, write a<b<c; the bordered Pfaffian is S_bc−S_ac+S_ab, whose absolute value is 3 precisely on a directed triangle, 1 otherwise. Thus the entire marked three-deletion Pfaffian deck of any DRT is **exactly equivalent to its cyclic-triple hypergraph**, with a universal factor n^((n−7)/4). It sees all names, unlike a multiset of deleted magnitudes. The latter contains c=n(n²−1)/24 copies of 3 and the remaining triples have value 1. This gives a direct algebraic connection to Cauchy's [cyclic-triple observer entropy](https://github.com/eliottcassidy2000/each-problem/commit/5036c4d14ebf6e6b1e5318840d0f67f99fef9f52), though its asymptotic concerns the uniform tournament, not the DRT ensemble.

For k=5, the read is the Pfaffian of a 6-site bordered card, so the whole large deletion determinant is reduced to a literal local polynomial of 15 terms. Across Paley 7 and 11 the exact absolute-value histograms, checked by the recursive Pfaffian expansion on both complementary matrices, are:
[
  {
    "n": 7,
    "k": 1,
    "count": 7,
    "hist": {
      "1": 7
    }
  },
  {
    "n": 7,
    "k": 3,
    "count": 35,
    "hist": {
      "1": 21,
      "3": 14
    }
  },
  {
    "n": 7,
    "k": 5,
    "count": 21,
    "hist": {
      "7": 21
    }
  },
  {
    "n": 11,
    "k": 1,
    "count": 11,
    "hist": {
      "1": 11
    }
  },
  {
    "n": 11,
    "k": 3,
    "count": 165,
    "hist": {
      "1": 110,
      "3": 55
    }
  },
  {
    "n": 11,
    "k": 5,
    "count": 462,
    "hist": {
      "1": 165,
      "5": 132,
      "7": 110,
      "9": 55
    }
  }
]

All 701 subsets verified. The 5-deletion read is not determined by cyclic versus transitive status of one triple. As a next test, can the six-site bordered Pfaffian be expressed through the disjoint triangle pair ledger described at [s39b](https://github.com/eliottcassidy2000/each-problem/commit/abf1edb84c07e7feb5e40e14811be84d7595c116)? A Pfaffian magnitude alone is not a Betti number and the old universal hereditary topology assertion needs separate inclusion-map checks.
