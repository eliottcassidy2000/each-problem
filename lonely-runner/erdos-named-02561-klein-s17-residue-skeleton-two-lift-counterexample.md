# Klein S17: complete residue skeleton, but a literal two-lift split remains

[Source HYP-3598](https://github.com/eliottcassidy2000/math/commit/d6432d087b1efcdd2f064a985c8152d0e8f56cb7) says all 127 nonempty mod-seven cores arise, giving a finite cyclotomic floor. The actual scan reports 126, not 127; the constructive claim is correct for unrestricted speed tuples, not the claim of a 127-row scan. Here we characterize the whole multi-level residue skeleton and show a single skeleton has infinitely many genuine distinct two-sheet decorrelation values.

## Whole skeleton with a fixed speed budget

Specify finitely many nonempty residue subsets R_j⊆Z/7 at named nonnegative levels j∈J, and no odd speeds at other levels. For each r∈R_j choose any positive odd a≡r mod7 and the speed 2^j a. Distinct levels never collide; within a level distinct residues do not collide. Hence the skeleton is realized with exactly Σ_j|R_j| speeds, and this is the minimum. With any budget k≥Σ_j|R_j|, insert additional distinct positive odd representatives of already occupied residues at a chosen level to fill the budget. The nonempty-level count is ≤k; the largest level is NOT bounded by k (e.g. {1,2^M} has just two nonempty levels separated by M−1 empty ones). Empty levels have decorrelation factor 1, not a cyclotomic cap penalty. This corrects the depth claim without assuming anything about actual feasibility.

## Exact same-residue pair with variable physical two-lift conflict

Let δ=1/14, L(V)={t:||vt||≥δ all v∈V}, m(V)=Leb L(V). Take odd speeds O={1,b}, b=3+14k, k≥0. The even core is E={2}, so the two nonempty residue levels are always {1,3} and {1}. Neither is the full seven-core. At the doubled time u=2t, each odd speed can kill at most one of the lifts t,t+1/2. Let C(b) be the Haar probability over u that the two odd speeds together kill BOTH lifts.

A conflict occurs precisely when speed 1 kills t and speed b kills the opposite lift, or vice versa. Those two disjoint events have equal measure by shifting t by 1/2, and their union is a lift-invariant event. The first event is the intersection of ||t||<δ and ||bt+1/2||<δ. The latter interval centers are odd half-integer multiples of 1/b, radius δ/b. In the interval |t|<δ, exactly k centers in each direction have their full danger intervals inside. Indeed bδ=k+3/14; in bt coordinates the last inner center is k−1/2, the next is k+1/2, and the radius is 1/14. Thus the first event has measure 2k·(2δ/b)=2k/(7b). Therefore the exact conflict mass is
C(b)=4k/(7b)=2(b−3)/(49b).
At b=3 the core is completely transparent (no simultaneous-lift conflict); at b=17 the conflict mass is 4/119. As b→∞ along this **unchanged skeleton**, C(b)→2/49. Even the two-sheet availability histogram is not determined by the apex gap. This is a physical discrepancy, not an inference about cusp forms.

## Exact decorrelation ratios on the same two-level skeleton

The genuine one-step ratio is ρ(b)=m({1,b,2})/[m({1,b})m({1})]. All values are rational and distinct infinitely often.

Define the periodic primitive A(x)=∫_0^x (1[||s||≥1/14]−6/7) ds, evaluated modulo1. On one period it equals −6x/7 for 0≤x≤1/14; x/7−1/14 for 1/14≤x≤13/14; 6(1−x)/7 for 13/14≤x≤1. For any interval [u,v] its intersection with L({b}) has measure (6/7)(v−u)+(A(bv)−A(bu))/b.

Now L({1})=[1/14,13/14]. Since b≡3 mod14 its endpoints have phases 3/14,11/14, giving
m({1,b})=(36b+4)/(49b).
The set L({1,2}) consists of two reflected intervals [1/14,13/28] and [15/28,13/14] of total length 11/14. Their measured intersection gives
m({1,b,2})=(66b+d)/(98b),
where d=5 for b≡3 mod28 and d=19 for b≡17 mod28. Indeed 13b/28 has phase 11/28 or 25/28, and the primitive at b/14 has phase 3/14. Consequently
ρ(b)=7(66b+d)/(12(36b+4)).
The two subsequences have different rational first-order corrections and both tend to 77/72. Within each subsequence the function is strictly monotone: 66·4−36d is nonzero for d=5 or19. Thus even the full two-level skeleton (residue labels and exact valuations) does NOT determine the physical ρ. This directly rules out equality with the fixed cyclotomic value; it does not rule out a valid separately proved lower bound in terms of that value.

## Independent grid replay

b=3: m(O)=16/21, m(S)=29/42, rho=203/192
b=17: m(O)=88/119, m(S)=163/238, rho=1141/1056
b=31: m(O)=160/217, m(S)=293/434, rho=2051/1920
b=45: m(O)=232/315, m(S)=61/90, rho=2989/2784
b=59: m(O)=304/413, m(S)=557/826, rho=3899/3648
b=73: m(O)=376/511, m(S)=691/1022, rho=4837/4512
b=87: m(O)=64/87, m(S)=821/1218, rho=821/768
b=101: m(O)=520/707, m(S)=955/1414, rho=1337/1248

The following short exact Python replay intersects the individual intervals and separately checks the claimed ratio; it uses rational arithmetic.

```python
from fractions import Fraction as F
def good(V):
    I=[(F(0),F(1))]
    for v in V:
        J=[(F(14*t+1,14*v),F(14*t+13,14*v)) for t in range(v)]
        I=[(max(a,c),min(b,d)) for a,b in I for c,d in J
           if max(a,c)<min(b,d)]
    return sum((b-a for a,b in I),F(0))
for b in range(3,102,14):
    d=5 if b%28==3 else 19
    assert good([1,b])==F(36*b+4,49*b)
    assert good([1,b,2])==F(66*b+d,98*b)
    assert good([1,b,2])/(good([1,b])*good([1]))==F(7*(66*b+d),12*(36*b+4))
```

## Transfer boundaries and archive roots

- [Two-lift conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/f10637b9d84695e0ee5ce2f46f782c45333fe0da): the peer's exact transparent-pair criterion agrees with the b=3 case; the present family supplies the exact nonzero conflict probability and opposite-sheet mass ratio.
- [Exact phase packets and deck fan](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-2058-primitive-phase-packets-and-deck-fan-intervals.md) separates bulk from endpoints.
- [Two-scale arc ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) suggests marking the 14 versus 28 phase before taking a ratio.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) reminds us a finite residue chart cannot recover the actual magnitudes.

[Fixed-cardinality positive mass gap](https://github.com/eliottcassidy2000/each-problem/commit/a7d88eb4f754144173e2948de5f966fbeac9cb91) shows a different route to uniformity without assuming the cyclotomic reduction. The source's count 127 is a finite skeleton theorem, but it neither proves the actual one-step ratio nor its unrestricted lower bound. No LRC14 proof is claimed.
