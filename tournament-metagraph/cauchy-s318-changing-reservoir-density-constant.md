# S318 extension: convergent absolute representation mass of the changing-reservoir family

Source: [S318 changing reservoir](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/CHANGING_RESERVOIR.md). Extend [S317 fixed-terminal mass](https://github.com/eliottcassidy2000/each-problem/commit/8f1474e8c8815a4a40633628fa8e1fe52c3096cc) to the full infinite literal chain-cut grammar. S231 absorption-address mass, S244 multi-index representation mass, S243 exact common-end gap compiler give three related count-versus-support lenses. KPS [S243 inter-family collision](https://github.com/eliottcassidy2000/each-problem/commit/71f361a776034e9b232b6b07f224c73027e0178a) shows why even this exact representation coefficient is only an occupancy upper bound.

## Result
For m≥1 and nonempty J⊆{1,...,m}, set
```
t=2^m, h=9(t+1),
w_j=2·3^(j−1)·2^(m−j)+2^j−[j=m],
E=82(t+1)+336 sum_{j∈J} w_j.
```
There are two literal terminals for each such (m,J) in the source's pure-end pair; both have the displayed h,E, with possible differing intercepts and the same strong reachability guard. Count positive binary prefixes with multiplicity over both terminals and all m,J, calling this R(N).

Then R(N)/N tends to C/2, with the convergent exact series
```
C = sum_{m≥1} sum_{∅≠J⊆[m]} (4/h) log(1+h/E).
0.019345722200309 < C < 0.019368413299.
```
Thus even allowing **all** reservoir sizes and gaps, at most 1.937% of positive odd targets are attained asymptotically in this grammar (the former upper bound was 1/28≈3.5714%). This is a bound on distinct outputs and an exact limiting law for representation multiplicity; the lower bound on C is NOT a lower bound on distinct targets.

## Proof and uniform tail
For each fixed (m,J), apply S317 to both terminals: each has asymptotic mass log(1+h/E)/h. In fact their normalized counts are bounded by 1/E for all N>0, since F(B)≥EB from c≥s and K(B)≤B. The sum of these bounds converges: for j=max J, w_j≥2^m(3/2)^(j−1), with 2^(j−1) choices of J. Therefore the tail m>M of C is at most
```
(1/84) sum_{m>M} 2^(−m) sum_{j=1}^m (4/3)^(j−1)
= [6(2/3)^M − 3(1/2)^M]/84.
```
Dominated convergence proves the exact mass limit. The same tail uniformly bounds the contribution of all large m to 2R(N)/N, not just the formal series. Allowing empty B adds only o(N) by the source's B=0 bound (any exponent α strictly between log_3 2 and 1). Distinct support is bounded by representation mass; dividing by N/2+O(1) proves the asserted upper density.

## Rational certificate
For x=h/E>0, x−x²/2 < log(1+x) < x−x²/2+x³/3 (integrate the corresponding geometric bounds for 1/(1+x)). The summand is thus bounded by 4/E−2h/E² and that plus 4h²/(3E³). With scale D=10^15, floor the lower and ceil the upper per term. The finite prefix m≤20 gives 2,097,130 terms; scaled lower=19345722200309, scaled upper=19346966739516. The remaining tail is at most [6(2/3)^20−3(1/2)^20]/84. All summations can be reproduced using integers:

```python
from fractions import Fraction
D=10**15
lo=hi=terms=0
for m in range(1,21):
    t=2**m; h=9*(t+1)
    w=[2*3**a*2**(m-a-1)+2**(a+1)-(a==m-1) for a in range(m)]
    v=[0]*(1<<m)
    for mask in range(1,1<<m):
        bit=mask & -mask
        v[mask]=v[mask^bit]+w[bit.bit_length()-1]
        E=82*(t+1)+336*v[mask]
        lo+=D*(4*E-2*h)//E**2
        num=D*(12*E**2-6*h*E+4*h*h)
        den=3*E**3
        hi+=(num+den-1)//den
        terms+=1
assert (terms,lo,hi)==(2097130,19345722200309,19346966739516)
tail=(6*Fraction(2,3)**20-3*Fraction(1,2)**20)/84
assert Fraction(hi,D)+tail < Fraction(19368413299,10**12)
```
The integer certificate separates truncation error from the uniform tail. The displayed rational bound is strictly below 1.937%.

**Scope:** only the S318 chain-cut family; the pure exposed-end gadget allows other suffixes beyond this grammar. No unrestricted Chan–Pak conclusion.
