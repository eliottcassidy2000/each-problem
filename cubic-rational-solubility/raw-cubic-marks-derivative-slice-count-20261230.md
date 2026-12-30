# Raw cubic marks: no derivative-loss factor once the precision is deep enough

In the [raw projective marked-witness argument](https://github.com/eliottcassidy2000/each-problem/commit/e1290bd4f9c29e96719a83e80f35c019405e67ce) let A be the graph-diagonal correction and B the product of the gradient identity constants. Put a=v_p(B) and m=e+v_p(A). The local count of actual projective classes modulo p^m is at most
```
18 p^m     if m>a,
 9 p^(2m−1) if m≤a.
```
Consequently the global translation index is at most
```
18^ω(M) M ∏_{p|M} p^v_p(A) ∏_{p|M : e+v_p(A)≤v_p(B)} p^(e+v_p(A)−1)
 ≤ 18^ω(M) M A B.
```
Thus B does not enter at all for sufficiently deep marks at the bad prime, though the coordinate-action correction A still may. This improves the previous A B² in the index before using the same numerical-BSD conditional height step.

## Slicing at the actual requested precision

Use a primitive integral cubic and any of the three affine charts f=0. At a local solution (x,y), choose as the dependent variable the one whose partial derivative has **smaller valuation**, say h=v_p(f_y)≤v_p(f_x). The gradient identity gives h≤a. Fix an exact integer representative x₀ for x modulo p^m. At m>h, Taylor's polynomial identity gives
```
f(x₀,y) ≡ 0 (mod p^(m+h)),    v_p(f_y(x₀,y))=h.
```
Indeed the linear term gains h from f_x and all terms of degree at least two gain 2m. Now m+h>2h, so the strong Hensel lemma for f(x₀,Y) gives a genuine root congruent to y modulo p^m. The specialized polynomial has degree at most 3 and is nonzero, since the derivative at y has valuation h. Thus for each fixed x residue there are at most three y residues among the solutions choosing this direction. The other derivative choice gives at most three more per residue of the other free coordinate. Summing the three charts gives 18p^m. This does not replace actual lifted points by truncated solutions.

When m≤a no derivative slice is needed: in each chart the nonzero mod-p polynomial has at most 3p zeros, each contributing at most p^(2m−2) residue pairs. This gives 9p^(2m−1). The same argument includes p=2,3, as the degree bound 3p can simply exceed the trivial p² count there.

Archive comparisons: [exact singular product disks](https://github.com/eliottcassidy2000/math/commit/872d6ce7a8d9d60b3cf59382eeb5e58e0d47650a), [actual local root degrees](https://github.com/eliottcassidy2000/math/commit/93be53b0f452170309d221769b13a6e9942e07f0), [marked derivative precision](https://github.com/eliottcassidy2000/math/commit/f92025c52d885a75730d06263e1a3d9217bcb937). As before, local congruence compatibility is not a global existence criterion.
