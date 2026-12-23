# S313: exact census of double Jacobsthal addresses

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md).

Write u=Σ_j b_j2^j and A(u)=Σ_j (−1)^j b_j. For the archived unrestricted Jacobsthal digit map, W(u)=Σ_j b_j J_(j+1)=(2u+A(u))/3. A successive increment is zero precisely on entry to an index with odd two-adic valuation, otherwise one. The zero increments are isolated. Hence on 0,…,U the exact number of outputs with two retained witnesses is
```
D(U)=Σ_(h≥0) (floor(U/2^(2h+1))−floor(U/2^(2h+2))) = (U−A(U))/3.
```
The floor sum counts the zero transitions by valuation, and D(U)=U−W(U) since all remaining transitions increase by one. The corresponding singleton count is (U+2A(U))/3+1.

Among outputs 0,…,X in the full map, exactly X/2+O(log(X+2)) have two addresses. To see this choose the last input U with W(U)=X, so no plateau crosses the endpoint, and use A(U)=O(log(U+2)). At an input cutoff U=2^(2m)−1 the exact counts of double and singleton fibers are U/3 and U/3+1. At U=2^(2m+1)−1 they are (U−1)/3 and (U+2)/3+1. The discrepancy is entirely the alternating digit sum, rather than independent behavior of carries. This quantifies the scalar ambiguity without constructing the unresolved physical tournament switch family.
