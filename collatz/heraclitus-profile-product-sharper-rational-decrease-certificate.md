# Plasma endpoint product: sharper rational monotone certificate and finite product bound

Read pinned [profile_endpoints.tex L1–1468](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex) completely, blob 12e35bf4ec12bca01962ac42d9cc11dfb038ccf6, EOF 1469+. The source's endpoint_product theorem gives finite rational product P_n→𝒫, equivalent to Collatz when 𝒫=4/3, and monotone upper certificate P_n(1−(63/64)^d)^(−4096), d=n+1. Its first product bound ln P_n≤64 is separate from the much stronger computed conditional bound on the **limit** 𝒫. Here improve the first rational finite product certificate:
```
ξ=1953/2000=0.9765,
P_n(1−ξ^(n+1))^(−1811) decreases strictly to 𝒫,
ln P_n<12 at every finite n.
```
Future positive log variation ≤ξ^d/(1−ξ)^2. At d384 the correction log is <0.196 versus the source's >1. This is a tighter computable upper sequence, not a lower sequence or a decision procedure.

## Sharper dyadic winner count with an optimized rational entropy split

Retain source notation d=n+1, X_d its longer winning sources for one period of unit targets. For an interval length2^l, split by shortcut odd count j≤p l or j>p l with **p=14/23**. The source prefix injection gives for the first group at most (9/4)·3^(pl), as long as pl<d; if pl≥d the full inventory size 2·3^d suffices. For the second group use parity-word bijection (distinct binary words start with one) and t=p/(1−p)=14/9:
```
# high count ≤ t^(−pl) t(1+t)^(l−1)
            = p [(1+t)t^(−p)]^l.
```
Both exponential bases are strictly below 1953/1000=2ξ, checked by clearing rational 23rd powers:
```
3^14·1000^23 < 1953^23
23^23·1000^23 < 1953^23·9^9·14^14.
```
Since 9/4+p<3, the source count strengthens to #X_d∩I≤3(2ξ)^l for every l, including l=0. This is the same geometric split as the source, with true binary entropy tilt instead of the rough 3/2 moment. The source prefix-injectivity premise is retained.

By the source monotone source-price inequality ln s_n(x)≤1/(3x), the contribution of dyadic shell [2^l,2^(l+1)) is ≤ξ^l. At the next depth any source below2^d already belonged to the previous inventory and can only decrease in price (source endpoint_source). Thus all new increases contribute ≤ξ^d/(1−ξ); summed from d to infinity this is ≤ξ^d/(1−ξ)^2. Choose integer K=1811>1/(1−ξ)^2=4000000/2209. Since ln[(1−ξ^(d+1))/(1−ξ^d)]>(1−ξ)ξ^d, multiplying by K beats the possible increase at every step. The corrected rational product strictly decreases, correction→1, so limit unchanged. At d384 its correction log ≤1811 ξ^384/(1−ξ^384)<0.196, exact rational check below.

## Uniform finite product bound below exp(12)

Do not overprice small dyadic shells. Every winning source is a positive odd unit, so for x<2^L the contribution is no more than 1/3 Σ_(x<2^L, x≡1,5 mod6) 1/x. Integral comparison for each residue (initial terms 1 and1/5) gives ≤2/5+L ln2/9. The remaining shells cost ≤ξ^L/(1−ξ). Take L=108 and use ln2<347/500 (proved, for example, by first seven exponential series terms). Exact rational inequality gives
```
ln P_n ≤ 2/5 + 108·(347/500)/9 + ξ^108/(1−ξ) < 12.
```
This bounds the finite P_n, not merely the limiting component product. It does not displace the source's stronger conditional bound 𝒫<8/5 based on a separate checked descent and distinct-site estimate.

Exact arithmetic replay:
```python
from fractions import Fraction as F
from math import factorial
xi=F(1953,2000); K=1811
assert 3**14*1000**23<1953**23
assert 23**23*1000**23<1953**23*9**9*14**14
assert K*(1-xi)**2>1
assert sum((F(347,500)**j/F(factorial(j)) for j in range(7)),F(0))>2
assert F(2,5)+108*F(347,500)/9+xi**108/(1-xi)<12
assert K*xi**384/(1-xi**384)<F(196,1000)
```
The corrected product still supplies only upper bounds; future large decreases are uncontrolled, and the source's conditional lower-bound decidability question remains open. In particular no vanishing correction at a known finite depth proves 𝒫=4/3. 

The archive's finite first-hit gap (Fermat cutoff and “keep literal trajectory receipts” tradition) is reflected here by a real entropy split on named prefix winners, not a random-walk model of one orbit. Lagrange's [prime exponent witness delay](https://github.com/eliottcassidy2000/each-problem/commit/b396c293418e381986791e834e737126b502e991) exposes a distinct source-index cost. S20bm observer-shape, S20bc ternary fibre, and S20bl positive-residue tail are additional structural connections. 
