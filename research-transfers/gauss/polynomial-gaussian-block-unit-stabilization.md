# One unmarked unit destroys the infinite binary congruence obstruction

For the [symmetric Gaussian blocks](https://github.com/eliottcassidy2000/each-problem/commit/c6f964dc7ea1d54b5021baceb95c14b38f326753)
```
H_c = [[2(1+c x), x²], [x², 0]]
```
over C[x], all H_c ⊕ [1] are polynomial-unimodular congruent to H_0 ⊕ [1], hence to diag(2,-x^4/2,1). If the new unit line is marked and must be preserved, the old condition c=±d still holds. The same collapse proof works over any field of characteristic not 2, and explicitly identifies the permitted mixing. This is a polynomial lattice theorem, not a claim that adjoining a constant block preserves the Gaussian nullcone normalization.

## Ambient unimodular presentation

Take e,f,g with <e,f>=1, <g,g>=1 and all other basic pairings zero. The sublattice L_c with basis e+(1+cx)f, x²f, g has Gram H_c ⊕ [1]. Equivalently
```
L_c={v: <v,v_c> = 0 mod x²},    v_c=e-(1+cx)f.
```
Modulo x², a unit multiple of v_c is v_0-(c/2)x(e+f), using (1−cx/2)v_c. It suffices to rotate the normal by this amount using an actual polynomial orthogonal automorphism.

Define E(t) by e↦e, g↦g+t e, f↦f−t g−(t²/2)e; F(t) is obtained by interchanging e and f. Direct pairings show both are orthogonal over the polynomial ring, with inverses E(−t), F(−t). Put u=−c/2 and
```
Q=E(−u x/2) · F(1) · E(u x) · F(−1).
```
For N_e=E'(0), N_e(v_0)=g and F(1) N_e F(−1)(v_0)=e+f+g/2. Consequently Q(v_0)=v_0+u x(e+f) mod x². This is the required normal. Orthogonality gives Q(L_0)=L_c. The restriction and its inverse are polynomial maps in the displayed lattice bases: the only division is the exact x² divisibility in the defining condition. Thus this is a genuine unimodular congruence, not merely a congruence modulo x². A marked unit line forces its perpendicular binary lattice to be preserved, so the binary classification applies unchanged to that narrower equivalence relation.

The unit-splitting step is explicit at c=0: replace the second binary basis vector by itself minus x²/2 times the first. No analogous claim is made for stabilization by a nonunit line such as [x], or for rank-three blocks outside this family.

Archive parallels: [telescoping physical witnesses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7113-L7118) suggest lifting a local relation by explicit maps rather than an abstract existence claim; [mirror-orbit sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38530-L38535) keeps the marked obstruction separate; [endpoint quotient exceptions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59844-L59849) distinguish a local slice from the full equivalence.
