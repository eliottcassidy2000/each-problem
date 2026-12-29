# Staggered Pascal with a moving slope: exact finite-arity phase transitions

Transfer 642, revisiting the distinct S59t-AMEND source [priority correction](https://github.com/eliottcassidy2000/math/commit/888c9f8d2b01f99b58faabf9e3839ca5cbb6c4b2). The amendment records overlapping fixed-slope results; the present variable-slope theorem is a separate extension, not a reassertion of priority. Credit original fixed-slope catalogs to kind-pasteur S128c103, mac-mini S1, and Opus S420, as stated in the amendment.

Let A(m,s)=sum_{j>=0} binom(m-sj,j) with zero when m-sj<j, for positive integer s. This counts binary words of length m with s reserved zeros after every one (including the last one): remove these sj reserved zeros, leaving j ones in m-sj positions. The j-fold arity is marked, so the formula is exact even when s depends on m.

## 1. Finite arity phases

Suppose s/m→α>0. If 1/(k+1)<α<1/k, then for all sufficiently large m the feasible maximum arity is exactly k. For fixed j,
binom(m-sj,j)=(m-sj)^j/j!+O(m^(j-1)).
Thus only the maximum arity contributes to leading order:
A(m,s)~(1-kα)^k m^k/k!.
For α>1 the only feasible arity is zero, so A=1. The fixed-slope exponential regime cannot be extrapolated to this moving slope; it is a sequence of polynomial phases.

## 2. Sharp boundary scale at reciprocal slope

Let k>=2 be fixed and t=m-ks=o(m), of either sign. Then no arity greater than k survives, whereas all smaller arities do eventually. The k-th term is exactly binom(t,k), interpreted as zero if t<k. The next term has upper argument m/k+(k−1)t/k, and the lower arities contribute only O(m^(k−2)). Consequently uniformly for t=o(m),
A(m,s)=binom(t,k)_+ + m^(k−1)/(k^(k−1)(k−1)!)+ O_k(m^(k−2)(1+|t|)).
Here the subscript + means zero for t<k, not a generalized negative binomial.

If t/m^((k−1)/k)→u∈R, then exactly
A(m,s)/m^(k−1) → (max(u,0))^k/k! + 1/[k^(k−1)(k−1)!].
The k-arity term becomes comparable at the specific scale t~k^((2−k)/k) m^((k−1)/k). For positive t much greater than that scale (still o(m)), the k-arity term alone dominates. For much smaller or negative t, the (k−1)-arity term dominates. At k=1, the exact rule is A=1+max(t,0) for s/m→1.

Thus the 3- and 5-arity transitions have actual boundary exponents 2/3 and 4/5, respectively. In particular at k=3 the two terms are t³/6 and m²/18; at k=5 they are t⁵/120 and m⁴/15000. These are not a Moore or Platonic equivalence: they are a literal growing-shear finite-count transition and an example of why fixed-dimensional asymptotic roots need not describe a moving information budget.

## 3. Relation to the previous pass
The earlier exact unit-circle crossing theorem stratifies fixed s by expanding conjugates; this theorem instead stratifies variable s by extreme surviving combinatorial arity. The two statements have different limits and must not be substituted for each other. Neither implies the corresponding Collatz growth or tournament-spectrum conjectures.
