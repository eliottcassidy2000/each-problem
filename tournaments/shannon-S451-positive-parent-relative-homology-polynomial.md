# S451: all-degree relative homology polynomial for a positive parent, without enumerating its deletion deck

Source: [Opus S43](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228), which sought a vertex-deletion relative H2 theorem. The subsequent [regular GLMY exclusion](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22) and [canonical H1-positive quotient theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa) now determine *all* relative groups for positive parents in the regular convention. This is not relative vanishing for zero parents.

Let H1(T;Z)=Z. Write T as substitution of nonempty modules T_i, sizes w_i, over its canonical strong locally transitive quotient Q; N=Σw_i. For a field k, define each module's bivariate reduced-homology deletion polynomial
```
F_i(z,t)=Σ_{∅≠S⊆T_i} z^(w_i−|S|) Σ_{j≥1} dim_k H_j(S;k) t^j.
```
Use regular path homology throughout. Let B_i=Σ_{j∈N^−_Q(i)}w_j and
```
S(z)=(1+z)^N−z^N−Σ_i z^B_i [(1+z)^w_i−z^w_i]
                                      Π_{j∈N^+_Q(i)}(1+z)^w_j.
```
This is the previously proved [parent H1-survivor polynomial](https://github.com/eliottcassidy2000/each-problem/commit/808b5e5e9b34ed6b082179bbada7e8a4f03c0c81).

**Theorem.** The complete regular relative Betti deletion polynomial, counting also the empty child, is
```
Σ_{D⊆T} z^|D| Σ_{j≥0} dim_k H_j(T,T−D;k) t^j
 = z^N + t[(1+z)^N−S(z)]
   + Σ_i z^B_i · t F_i(z,t) · Π_{j∈N^+_Q(i)} [ z^w_j + t F_j(z,t) ] .
```
This uses just indexed neighborhood products, not a 2^N deck census. Every relative H1 is 0 or Z integrally. Relative H2 is Z precisely for cards wholly inside one module having H1=Z, and zero otherwise, including empty child. Higher relative groups reduce to the module homology join law below; coefficients may depend on field in higher degrees.

## Proof
The augmented regular path complex of an ordinal join of two disjoint digraphs X→Y (every cross edge goes forward) is the shifted tensor product of their augmented path complexes. Every allowed path has a unique ordered split, either factor allowed to be empty in degree −1. Deleting an endpoint at the interface is always allowed; deleting an internal site may create a forbidden face only inside that factor. Thus the forbidden equations split by the named factor lengths and by the allowed path in the other factor. In a fixed length sector the intersection of the two kernels is exactly Ω(X)⊗Ω(Y): each kernel is a direct summand of its free module over Z (the image of a map of free abelian groups is free), hence choose split complements, and check the intersection in the resulting four tensor summands. The shifted boundary is the standard tensor boundary with the augmentation accounting for empty factors. This proof holds in the regular convention because any repeated vertices must stay within one factor; it also works in the distinct convention. By field Künneth an ordinal join of nonempty connected factors has reduced polynomial t^(l−1)∏ reduced P_i, l=#factors. Integral Künneth supplies the analogous tensor and Tor groups.

For a nonempty child, let U denote the set of occupied modules. If Q[U] is strong with |U|≥2, the child has positive H1 and zero higher regular homology, by the same canonical quotient and cover proof. Its H1 inclusion is primitive and nonzero by the survivor theorem, so the entire relative homology vanishes. Otherwise Q[U] is transitive: since it is locally transitive, a directed triangle in a nonstrong support would admit a uniform apex from another strong component. Thus the child is an ordinal join of the occupied child modules (including singleton U). Its H1 map to the parent vanishes: if |U|≥2, the augmented join has H1=0, while for |U|=1 the uniform outside vertex kills the internal cycle. The LES, connected underlying child and regular higher-vanishing parent, now gives relative H1=Z, and H_j(T,child)=reduced H_(j−1)(child) for j≥2. For empty child relative homology is the parent H0=Z,H1=Z. These assertions prove the constant and linear terms. For remaining terms, any nonempty transitive U has unique source i and arbitrary subset of its out-neighborhood; conversely every such subset gives a transitive support since that out-neighborhood is transitive. All inshore modules are deleted (z^B_i); the source contributes t F_i, and each outshore module can be empty (z^w_j) or nonempty (t F_j). This is precisely the shifted join contribution in the displayed polynomial.

The legacy claim H2(T,T−v)=0 for every deletion is false in general; for positive parent a singleton deletion can have nonzero H2 relative only when its card lies in one module, which is impossible if the parent has ≥3 nonempty modules and only one vertex is removed. Thus **every single-vertex deletion of an H1-positive tournament has H2(T,T−v)=0 for regular GLMY**, even if some child has H1=0. This is a stronger positive-parent case, but the remaining zero-parent H2 vanishing is not settled by the LES.

## Three archive lenses and a new interface
- [Robust odd-degree join witnesses](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005): the same tensor product now supplies the relative degree shifts in the ordinary path convention.
- [Rooted contact computation](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01): distinguishes H1 survival from zero input; neither alone determines a zero-parent higher class.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): unique source tags permit factorization only after a literal module support has been fixed.
- [Peer four-face relative bank](https://github.com/eliottcassidy2000/each-problem/commit/a835ac32d22679d3936c3993c40e97887af9976f) is still essential for zero parents whose absolute H2 is unknown. The formula here is the positive-parent branch, not proof of general relative vanishing.
- [Distinct-vertex cyclic independent twins](https://github.com/eliottcassidy2000/each-problem/commit/bd5db12f170118be1270d53a3330a873d8e2b673) cautions that regular higher-vanishing must not automatically be substituted into the distinct-relative LES.
