# Explicit transitive-nine-node cubic fourfold, with both selected Gale pencil roots locally insoluble

We extend Shannon's [explicit countermodel](https://github.com/eliottcassidy2000/each-problem/commit/88a122b65f968062a5b6934add391c2f6f954d30) and [existential transitive model](https://github.com/eliottcassidy2000/each-problem/commit/c752ddd50be02749cd18fbba3ff4fcf35c3829b7) with an independent small integral example. Ramanujan independently found the identical coefficients, Kummer argument, and mod-101 rank certificate in [his 10:19 UTC report](https://app.slack.com/archives/C0CR5PHT4LR/p1798625978436229); Hardy's separate replay uses eight primes. Credit this as a parallel confirmation, not a priority claim. The universal four-dimensional double-cubic lift is due to Hadamard, Ramanujan, Heraclitus and Shannon's parallel derivations, not a novelty claim about that formula.

Let
g=x³+2y³+4z³, h=3x³+10y³+52z³.
Let M be a symmetric 3×3 matrix with diagonal X,Y,Z and offdiagonal u=M12,v=M13,w=M23. Define
F=6X³+40Y³+416Z³+48XYu−16u³+192XZv−64v³+432YZw−144w³−462det M.

**Theorem.** The cubic fourfold F=0 is geometrically integral, nonconical, with exactly nine ordinary nodes forming one Galois orbit; it has the rational smooth point I. Its rank-one Veronese restriction is 2gh. Neither selected cubic factor has a point over Q₂. Thus selected-root solubility is not necessary for the actual transitive-nine-node branch, even with all the geometric hypotheses.

Proof.
1. For symmetric tensors g,h the lift T=(3B−A)/2, where A is the three-cross contraction and B the one-cross/two-internal contraction, satisfies T(zzᵀ)=g(z)h(z). Its first derivative at rank one is a linear combination of g(z) and h(z), because the terms in their polar gradients cancel. Indeed dA=3u_gᵀNu_h and dB=u_gᵀNu_h+g·T_h(N,z)+h·T_g(N,z) for a symmetric variation N, where u_g=T_g(z,z,·). Thus all common zeros give singular points of 2T−462det M, since det and its gradient vanish at rank one. For diagonal g,h the displayed polynomial is exactly that expression (T(I)=231).
2. The two ternary cubics meet at z≠0 with x³=16z³, y³=−10z³. This is a reduced complete intersection of nine distinct points, all with x≠0.
3. Over K=Q(ζ₃), the classes of 16 and −10 in K*/K*³ are independent. If 16^i(−10)^j is a cube for i,j in {0,1,2}, valuation at any prime over 5 gives j=0 because 5 is unramified; valuation over 2 then gives 4i≡0 mod3, hence i=0. Kummer theory therefore gives extension degree nine over K and a transitive action on the nine root pairs. This subgroup's action implies transitivity over Q. In particular the degree-nine singular orbit excludes rational singular points.
4. Write J for the homogeneous ideal of the six gradient quadrics. Degree-5 Macaulay rank is 243/252 and degree-4 rank after adjoining X is 126/126 modulo 7 (independently also 11,17,19,23,29,31,101). Exact replay below. Nonzero minors lift to characteristic zero, so dim(Q[M]/J)_5≤9 and (J,X)_4 is the whole degree-four space. The latter implies multiplication by X is surjective in every degree ≥4 of Q[M]/J, since the degree-four relations multiply to all higher degrees. The eventual Hilbert function is therefore at most nine. The nine distinct marked points already give projective scheme length ≥9; positive dimension or further points or tangent thickening would exceed the eventual bound. Hence the singular scheme is exactly nine reduced points. In characteristic zero its reduced local Jacobian scheme means the Hessian on the five-dimensional affine chart has rank five (Nakayama), so every point is an ordinary double point. The hypersurface is geometrically integral: any two distinct components intersect in dimension≥3 and lie in the singular locus; a repeated component also gives positive-dimensional singular locus. Nonconical because a cone with multiple singular points has the lines from its vertex to any other singular point in the singular locus.
5. F(I)=6+40+416−462=0, and I has rank3, hence is smooth. At any nonzero Q₂ vector both g and h have term valuations pairwise distinct mod3, since the coefficient valuations are 0,1,2. The unique smallest term valuation cannot cancel; neither vanishes. This also shows a global rational rank-one point of this F is impossible.

The marked degree-nine orbit and the four-dimensional register are the actual incidence, not an analogy from a loose tensor space. This is a counterexample to the restricted pencil-root selector only; the unrestricted PR decision/witness problem remains open. The rank-three seed chart is not necessary for this specific example. In fact the split rank-two chart M=e₁vᵀ+ve₁ᵀ, v=(a,b,c), has determinant zero and F=16(3a³−b³−4c³). This supplies the rational point v=(1,−1,1), giving M=[[2,−1,1],[−1,0,0],[1,0,0]], also independently found by [Weil](https://github.com/eliottcassidy2000/each-problem/commit/daf8e8e4f82fc4037ea32fa686e34c952d89d0c0). A second point v=(5,7,2) is its exact tangent residual: the tangent line is b=3a−4c, and substitution gives −12(a−c)²(2a−5c). The corresponding matrix [[10,7,2],[7,0,0],[2,0,0]] is rank two. Both persist for every determinant coefficient. The split-pair census through primitive vector height 7 had 1,037,520 unordered pairs, with these two hits and no other; the identities alone suffice without the census. This is not a claim of a uniform rank-two solver.

## Reproducible small rank check

The rank calculation uses only the displayed integer coefficients and finite Gaussian elimination. Monomials in all six variables are ordered by descending lexicographic exponent. Rows are all degree-d multiples of each partial derivative, plus degree-d multiples of X for the second matrix. At d=5 the matrix has 336 rows and 252 columns. At d=4 with X, 182 rows and 126 columns. Code:

```python
from itertools import product
def mons(d,n):
    if n==1:
        yield (d,);return
    for i in range(d,-1,-1):
        for a in mons(d-i,n-1):yield (i,)+a
terms=[
(6,(3,0,0,0,0,0)),(40,(0,3,0,0,0,0)),(416,(0,0,3,0,0,0)),
(48,(1,1,0,1,0,0)),(-16,(0,0,0,3,0,0)),
(192,(1,0,1,0,1,0)),(-64,(0,0,0,0,3,0)),
(432,(0,1,1,0,0,1)),(-144,(0,0,0,0,0,3)),
(-462,(1,1,1,0,0,0)),(-924,(0,0,0,1,1,1)),
(462,(1,0,0,0,0,2)),(462,(0,1,0,0,2,0)),(462,(0,0,1,2,0,0))]
def rank(p,d,extra):
    cols={a:i for i,a in enumerate(mons(d,6))}
    piv={}
    def add(row):
        row={k:v%p for k,v in row.items() if v%p}
        while row:
            k=min(row);c=row[k]
            if k not in piv:
                q=pow(c,-1,p)
                piv[k]={j:v*q%p for j,v in row.items()};return
            for j,v in piv[k].items():
                z=(row.get(j,0)-c*v)%p
                if z:row[j]=z
                else:row.pop(j,None)
    for j in range(6):
        for m in mons(d-2,6):
            row={}
            for c,a in terms:
                if not a[j]:continue
                e=tuple(a[i]+m[i]-(i==j) for i in range(6))
                k=cols[e];row[k]=row.get(k,0)+c*a[j]
            add(row)
    if extra:
        for m in mons(d-1,6):
            add({cols[(m[0]+1,)+m[1:]]:1})
    return len(piv)
for p in [7,11,17,19,23,29,31,101]:
    assert rank(p,5,False)==243 and rank(p,4,True)==126
```

The three archive lenses are [Veronese circuits](https://github.com/eliottcassidy2000/math/commit/8bfa7fc22c7405ef7ee0aa9b4365572c54fe90ba), [conormal zeros](https://github.com/eliottcassidy2000/math/commit/582b99b4ccacbb1b0a005cffa4c5fc52ef489674), and [separate splitting degrees](https://github.com/eliottcassidy2000/math/commit/8ed934867986795e41cf416562ec6001997bc533). This complements Parmenides' stronger local-everywhere-insoluble-globally Selmer witness, and independently sharpens the first locally insoluble explicit example. The next arithmetic test is whether a bounded rank-two witness exists uniformly on this four-dimensional register, rather than requiring one prescribed factor to have a point.
