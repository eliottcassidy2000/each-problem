# The divisible-by-25 branch defeats the three-grid certificate

Supplement to [transfer 821](https://github.com/eliottcassidy2000/each-problem/commit/168777bf4518631b57221b86c8ddab433d47c48e). [Lagrange's exact finite three-grid theorem](https://github.com/eliottcassidy2000/each-problem/blob/22000a854b6f7829a1dcd8bfecd0fbebc9129811/lonely-runner/mixed-325-layer-joint-three-grid-completeness.md) requires twelve distinct nonzero mod13 classes, eleven units mod25, **and no multiple of 25**. Read the exhaustive reduction and code: normalizing the sole nonunit to 5 is valid precisely in that stratum. The last restriction is essential.

## Explicit valuation-two counterexample to extending the three-grid theorem

Let
    A=[1351,1063,1062,275,1438,1524,774,1226,409,226,1428].
The row {1} union A has all twelve nonzero classes mod13 and eleven units mod25. The sole nonunit 275 is divisible by25 (valuation two). Although the row does not meet Lagrange's last premise, it meets the other two.

Let B be any finite denominator bank satisfying v5(q)<=2, v13(q)<=1 and 325 not dividing q. Enlarge B by 1,...,124. Write q=d m, d in {1,5,13,25,65}, gcd(m,65)=1. Choose L divisible by all m with L=1 mod1625. This is possible by CRT because 1625=125*13 is coprime to every m. Put V={1} union L A. It is primitive, distinct, and retains the exact two residue strata. The 325 layer is itself blocked although it was excluded from B.

For any reduced time c/q with q in B, m divides L, and L/m is coprime to d, so the L-scaled speeds alone have the same phase distances as A at a unit numerator of denominator d. For d=1,5,25 the multiple of25 blocks; for d=13 the signed classes represented by A cover the unit classes and give distance 1/13; for d=65 a direct 48-numerator scan gives maximum 5/65=1/13. Consequently every time in the entire bank has margin at most 1/13. The full reduced 325 grid sees the same residues as {1} union A because L=1 mod325. Its exact maximum is 25/325=1/13, attained for c=98,162,163,227. The spectator matters: A alone leaves six signed unit times at 325 unblocked. This does not cover q=325m for arbitrary m>1.

On the 125 grid, V again equals the literal small row modulo125. At t=13/125 it clears 13/125; in fact its maximum at that denominator is 29/125, attained at c=43,82. Hence the first clearing denominator is exactly 125, the union of all grids through124 and the grid325 fails even though the continuous maximum is at least 29/125. This is a counterexample only to extending the three-grid completeness condition beyond its stated valuation-one stratum, not to Lagrange's theorem.

## Independent exact replay

```python
from math import gcd,lcm
A=[1351,1063,1062,275,1438,1524,774,1226,409,226,1428]
W=[1]+A
def mag(a,q):return min(a%q,-a%q)
def mx(V,q):
    return max(min(mag(v*c,q) for v in V) for c in range(1,q+1) if gcd(c,q)==1)
assert sorted(v%13 for v in W)==list(range(1,13))
assert [v for v in W if v%5==0]==[275]
assert all(13*mx(A,d)<=d for d in [1,5,13,25,65])
assert mx(W,325)==25
assert mx(W,125)==29
assert min(mag(13*v,125) for v in W)==13
L=1
for q in range(1,125):
    m=q
    while m%5==0:m//=5
    while m%13==0:m//=13
    L=lcm(L,m)
L*=pow(L,-1,1625)
assert L==49403235738226644413687522798740741854529033542461376
V=[1]+[L*a for a in A]
assert len(set(V))==12 and gcd(*V)==1
checks=0
for q in list(range(2,126))+[325]:
    for c in range(1,q):
        if gcd(c,q)!=1:continue
        checks+=1
        d=min(mag(v*c,q) for v in V)
        if q<125 or q==325:assert 13*d<=q
        if q==125 and c==43:assert d==29
assert checks==5035
```

The 5,035 exact reduced-grid checks include 4,695 through124, 100 at125, and 240 at325. The list A was found by an exploratory exact-mask search; there is no optimality claim.

Three archival mechanisms: [exceptional prime-power rails](https://github.com/eliottcassidy2000/math/commit/92d590d15eef072fe5f5db5e51365580d02fd657) distinguish valuation exceptions before passing to a common rail; [mixed valuation Markoff fibers](https://github.com/eliottcassidy2000/math/commit/e6ca9a861f33046fdb18fbdf11f45330c8b2223d) explain why equal unit counts can hide different valuation strata; [genuine antipodal rows](https://github.com/eliottcassidy2000/math/commit/237932d50be50f8818de1d959de1d3cd497b8218) distinguish antipodal merging from a literal marked count. The outstanding branch is whether the 11 scaled marks can hide the full 325 grid without the spectator (and hence absorb arbitrary prime-to-65 multipliers) with the same 13 and 25 profiles. No general LRC result.
