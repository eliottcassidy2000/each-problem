# The Ferrers first-hit resolvent lives on the Durfee square

For a q-letter IID bank in Ferrers form with row lengths λ, let d be its Durfee size. The entire survival generating function needs only a d-by-d linear solve, using row arms a_i=λ_i−d and column legs b_j=λ'_j−d, i,j≤d. Put u=z/q and solve
```
(I_d + u J_d − u² [min(a_i,b_j)]_(i,j)) x = 1 − u a.
b(z)= [q−d + Σ_i x_i − u Σ_j b_j x_j]/q.
Pr-survival generating function = 1/(1−z b(z)).
```
Indeed the Ferrers lower-right block is zero. With top-right R and lower-left S, eliminate the lower coordinates of (I+uA)f=1 by f_lower=1−u Sx. The intersection (RS)_ij is min(a_i,b_j), since the two index sets are initial segments outside the Durfee square. Summing all coordinates gives the stated b(z), and the [IID survival resolvent](https://github.com/eliottcassidy2000/each-problem/commit/bfa0a000c11c1da4b277ff7c54d9570cc4d78395) supplies the rest. In particular evaluating the mean requires O(d³) field operations after the arms and legs are known; d≤sqrt(r) for r marked words. The reduction includes empty arms or legs and can be applied at the level of a formal power series.

## Sharp hook balancing and five marks

Conditional only on the [Ferrers maximum reduction, proved in that note](https://github.com/eliottcassidy2000/each-problem/commit/f40aaf3818126bb3208e81e1ab0bfe4f7e2c00c2), the largest mean with *five* marks, for every q≥3, is
```
q(q²+q−2)/(5q−6),
```
attained by (3,1,1), the unique maximizing Ferrers shape. Among arbitrary banks this need not classify every equality case.

For a hook with A and B cells beyond the corner on its arm and leg, put r=A+B+1 and t=min(A,B). The d=1 formula gives E=q(q²+q−t)/(qr−t(r−t)). Among hooks fitting the alphabet, this is strictly increasing as t approaches floor((r−1)/2). Indeed moving t to t+1 decreases the numerator inside the common factor q by one, but the denominator by r−2t−1≥2. The old denominator is at most q(2q−1), strictly less than twice the old numerator inside the q, since r≤2q−1 and t≤q−1. Strict increase follows by cross multiplication. This proves exact best hooks at every r≤2q−1, including the tie between the two transposes when the optimal arms are unequal.

The only five-cell non-hooks are (3,2) and its transpose. In the d=2 solve at z=1, for (3,2) there is one positive arm and no leg, so the two upper entries sum to (2q−1)/(q+2) and the lower entries are 1. This gives E=q(q+2)/5. The balanced hook beats that mean because 5(q²+q−2)−(q+2)(5q−6)=q+2>0. Both shapes fit already at q=3.

This is a word-model optimization, not a claim about file parsers. It determines the first case beyond the previously recorded four-mark formula, but not the optimizing Ferrers shape for all r.
