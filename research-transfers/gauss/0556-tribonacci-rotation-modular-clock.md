# Transfer 556 — Tribonacci trace has a rotation clock, independent of its modular clock

Source [S106](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463) links 7,21,360 and the Tribonacci Pisot root. The archived energy formula 2(n−2k)^k/(n)_{2k} is not the all-order formula: at n=8,k=3 its numerator is 16, while the even-component bank gives 12. We separate the valid arithmetic bridge from that extrapolation.

Let τ>1 solve X³−X²−X−1=0 and let the other roots be α, ᾱ. Define L_j=τ^j+α^j+ᾱ^j. Then L_0,L_1,L_2=3,1,3 and L_{j+3}=L_{j+2}+L_{j+1}+L_j. In particular L_3=7 and L_5=21. These are traces, not the standard Tribonacci sequence (the latter includes 504). τ³ is not close enough to 7 to make 7 its nearest integer.

## Quadratic-to-cubic change
Write α=τ^(−1/2)exp(iθ), using the root product 1. The exact normalized trace defect is
τ^(j/2)(L_j−τ^j)=2cos(jθ).
The discriminant of the irreducible cubic is −44, so the splitting field is S₃ with unique quadratic subfield Q(sqrt(−11)). If α/ᾱ were a root of unity, its cyclotomic field would be an abelian Galois subextension of S₃, hence degree≤2. The only possible orders are 1,2,3,4,6: orders 3,4,6 would give the wrong quadratic subfield; order 1 contradicts nonreal roots; order 2 makes their sum zero and τ=1. Thus θ/π is irrational.

For j≥5, |L_j−τ^j|≤2τ^(−j/2)<1/2 (τ>1.8 suffices), so the trace is the nearest integer. In every infinite arithmetic progression of indices, its normalized error has arcsine law on [−2,2], density 1/[π sqrt(4−x²)]. This is the equidistribution of an irrational rotation in each progression. In particular positive and negative errors have density 1/2 in each progression, unlike the quadratic golden-ratio trace, whose defect is exactly (−1)^jφ^(−j) and has a fixed parity sign.

For any lag h, the normalized error pair lies on the exact ellipse x²+y²−2cos(hθ)xy=4sin²(hθ). The pair measure is the pushforward of the uniform circle law, not an independent product of arcsines.

## Independent modular register
The integer recurrence on three coordinates has invertible companion matrix (determinant 1) modulo every m. Hence the entire trace sequence is purely periodic mod m. Every residue r that actually occurs selects a finite union of index progressions, and the normalized error has exactly the same limiting arcsine law on that subsequence. The sign and the modular trace register therefore have independent limiting distributions; the lagged pair remains correlated. More generally any finite set of trace residues and fixed lags selects a union of progressions with the same property.

For the archived 360, the exact period is 9672=lcm(8,39,31). The component periods mod 8,9,5 are pairwise coprime, so their frequency registers combine literally by CRT. The trace visits 140 of the 360 residues; 7 occurs 27 times and 21 occurs 108 times during one period. For the separate 504 modulus, the periods of 8,9,7 are 8,39,48, with lcm 624: there are 125 realized residues and 7,21 occur 3 and 12 times respectively. The smaller support is a genuine shared-clock effect. Reproducible exact replay:
```python
from math import lcm
from collections import Counter
def bank(m):
    a,b,c=3%m,1%m,3%m
    initial=(a,b,c); hist=Counter()
    while True:
        hist[a]+=1
        a,b,c=b,c,(a+b+c)%m
        if (a,b,c)==initial: break
    return sum(hist.values()),len(hist),hist[7%m],hist[21%m]
assert bank(360)==(9672,140,27,108)
assert bank(504)==(624,125,3,12)
assert [bank(m)[0] for m in [8,9,5,7]]==[8,39,31,48]
```
The exact equality log_τ21−log_τ7=log_τ3 is algebraic and holds for any log base; it is not a separate proof that other Hamilton counts are excluded. Neither the Pisot trace construction nor its moduli establish a new forbidden Hamilton value.

## Connections
[Five-slot ledger and equidistribution](https://github.com/eliottcassidy2000/math/commit/7ce10cd88a24ecd50171ae2718398bd3d009deac), [witness-point branching and rounding](https://github.com/eliottcassidy2000/math/commit/f9032eacbd4b4e2b8fcf9222b04343f21aee66fd), [analytical metagraph exact and near classes](https://github.com/eliottcassidy2000/math/commit/07c2d0ad97a44848d553dee81f921ca8082f8dfc). The peer's [three-gap phase fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) likewise depends on one common phase; this limiting ellipse makes the dependence explicit rather than replacing it by separate random signs.
