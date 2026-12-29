# Split-prime Fibonacci–Ferrers orbits

This answers the split-prime case of the [dyadic orbit register](https://github.com/eliottcassidy2000/each-problem/commit/3b6f1875dce8f18f667dd93274aab14cae34e97f) and the [inert and ramified comparison](https://github.com/eliottcassidy2000/each-problem/commit/9bdd5c08df2f5247214cfa975a1dc1a87f76cdfa). No claim about prime detection or Fermat completeness follows.

Let p be an odd prime with 5 a nonzero square mod p, and k≥1. Choose the two Hensel roots α,β of X²−X−1, so αβ=−1. For A(n,B)=(n+B,n), the eigen-coordinates x=n+(α−1)B and y=n+(β−1)B give A(x,y)=(αx,βy); their product is Q=n²−nB−B². The coordinates are invertible because α−β is a unit.

Record the two individual coordinate precisions l=k−v_p(x), j=k−v_p(y), with zero coordinates assigned precision zero. If l,j>0, remove the two powers of p to get units u mod p^l, v mod p^j. Set s=min(l,j), t=max(l,j). The normalized product is w=uv mod p^s, including when Q is zero at ambient precision. Let h be the unit of the higher precision, taking u in a tie, and let γ be its corresponding eigenvalue.

**Complete register:** the two precisions, the sign pair {w,−w}, and h modulo the subgroup ⟨γ²⟩ at precision t, read after choosing the fixed representative sign of w. In other words, if w is not the chosen sign, take one step first. There are exactly φ(p^t)/ord_(p^t)(γ²) cosets per signed product, so the orbit count on this valuation stratum is
```
φ(p^s) φ(p^t) / (2 ord_(p^t)(γ²)).
```
On an axis, omit the product and use the nonzero unit modulo ⟨γ⟩; the number is φ(p^t)/ord_(p^t)(γ). The origin is one orbit.

**Proof:** one step changes the product sign, and no nonzero unit is equal to its negative at odd p. After normalizing signs, any matching power must therefore be even. It exists on the higher coordinate precisely when the high-unit cosets match. Such a power matches the lower coordinate automatically, because its product with the high unit was fixed at precision s. Conversely an even power preserves both labels. This also shows the orbit length on a two-unit stratum is exactly 2 ord_(p^t)(γ²). The two choices of γ give the same squared order since α²β²=1. To compute the sheet count at every precision let d=ord_p(γ²), e=v_p(γ^(2d)−1) in Z_p. Odd-prime binomial lifting gives ord_(p^t)(γ²)=d p^max(0,t−e); the ratio is therefore (p−1)p^min(t−1,e−1)/d.

At p=11 the two eigenvalues have orders 5 and 10 mod 11; each square has order 5, and their lifts mod 121 have square order 55. Thus every two-unit stratum needs exactly one extra binary sheet at all precisions, but the two axes are inequivalent: one has two sheets and the other one. Summing the strata and independently enumerating all orbits gives 14,147,1600 for k=1,2,3 respectively. Additional exact enumeration at precision two gives 403,1805,1027,1765 for p=19,29,31,41 respectively.
