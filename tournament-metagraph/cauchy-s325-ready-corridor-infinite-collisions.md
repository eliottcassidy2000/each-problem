# S325: exact ready-corridor mass and infinite same-track absolute collisions

Source [S325 full binary-cut corridor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/FULL_CUT_CORRIDOR.md). Each z≥1 gives three consecutive odd, strong, ready counts
```
H_base+F(z), H_base∈{135,137,139}, F(z)=606z−45K(z).
```
The source proves the gap is stable under common strong h_B=1 attachments and upper bounds the distinct count by X/187+O(1). Here quantify its full mass and show the scalar decoder is genuinely noninjective at infinitely many unbounded targets, even without mixing tracks.

## Exact mass
The [S317 terminal mass proof](https://github.com/eliottcassidy2000/each-problem/commit/8f1474e8c8815a4a40633628fa8e1fe52c3096cc) applies verbatim to the scalar function with h=45,E=561,A=606,s=0 and the displayed intercepts. Each track has (X/45)log(606/561)+O(sqrt X) prefixes through X; the three together have asymptotic upper odd-target density
```
(6/45) log(606/561) = 0.0102878774062... .
```
So at most 1.029% of the odd targets are covered (old cap 2/187≈1.0695%). This is an exact representation-mass limit, not a sharp support limit.

## Infinite native collision family
For integers k≥1 set
```
z₁=128·2^k·20260537+77,
z₂=128·2^k·19543237+92.
```
Both are positive, distinct legal cut parameters on **each** H_base track. Yet
```
F(z₁)=F(z₂)=1490425883331·2^k−560499348.
```
In particular the prescribed target cannot by itself recover its named cut word, even at a fixed track and arbitrarily large size. This is a literal identity, not just a congruence.

Proof: for z=2^m X+y, 0≤y<2^m, the exact seam is K(z)=K(X)+K(y)+X rev_m(y)+eta(X mod2), with eta the highest bit of y. Choose m=7 and X even; rev₇(77)=89, rev₇(92)=29, giving F slopes 73563 and 76263. Direct recurrence yields
```
K(77)=52, K(92)=20,
K(20260537)=12456526, K(19543237)=12456760,
73563·20260537=76263·19543237=1490425883331.
```
Since K(2^k X)=K(X), the intercepts 606y−45K(y)−45K(X) agree, giving −560499348. Thus all k≥1 follow exactly. For k=1 the two z's are 5186697549 and 5003068764; both increments are 2980291267314. We tested k=1,...,5 directly and the recurrence certificate below suffices at every depth. This proves duplicate physical cut inputs, not necessarily distinct unrooted isomorphism classes or a positive asymptotic collision rate.

How the coefficients were found: for candidate m,y₁,y₂ with y₁≠y₂ and y₁−y₂ divisible by 15, take slopes a_i=606·2^m−45rev_m(y_i), g=gcd(a₁,a₂), X₁=(a₂/g)t, X₂=(a₁/g)t. Scan t for K(X₁)−K(X₂)= [606(y₁−y₂)−45(K(y₁)−K(y₂))]/45. The first found in this limited scan through lengths 4..7 was (77,92,t=797); no global minimality claim. This gives an effective family construction from any such solution with nonzero slopes and distinct y.

### Reproducible scalar checks
```python
def K(z):
    s=0
    while z:
        x=z//2
        if z%2:s+=x+x%2
        z=x
    return s
def F(z): return 606*z-45*K(z)
def rev(y,m): return int(f"{y:0{m}b}"[::-1],2)
assert [rev(77,7),rev(92,7)]==[89,29]
assert [K(77),K(92),K(20260537),K(19543237)]==[52,20,12456526,12456760]
for k in range(1,51):
    z1=128*(1<<k)*20260537+77
    z2=128*(1<<k)*19543237+92
    assert z1!=z2 and F(z1)==F(z2)==1490425883331*(1<<k)-560499348
```

Three archive roots: S317 bit-reversal exact inverse, S318 reservoir synchronization tax, S231 absorbed word collisions. Nemenyi/KPS's recently established compact vertex-gap joint relative anchor and exact Cantor occupancy apply different physical families; the present result gives an explicit infinite repeated absolute target on a ready seam. No unrestricted Chan–Pak claim.
