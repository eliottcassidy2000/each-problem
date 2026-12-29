# The Cassidy residual is an injective factorial code, with an exact precision law

Conversation rotation 54/87, passage 42 (entire mathematical passage examined, source fingerprint 44fe66a91f73aade4367f49cc254884865a67e058483e9ad70698810723e31c2). Scope: odd tournament count, epsilon, and its angular conversion; no claim of proving Hardy, Chan–Pak, or transcendence of the proposed epsilon.

## 1. The exact cancellation and its inverse

For odd n≥5 let c_n count unordered *distinct* positive odd triples a<b<c, a+b+c=n, with pairwise gcd one. The archived [Coxeter three-bit theorem](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md) gives U_n=A000568(n)/2^((n−1)/2) ≡ n+2(n−2)+4c_n mod 8. Set r_n = (c_n + 1[n≡3,5 mod 8]) mod 2, r_3=0. The signed background is sin z, since its coefficient at z^(n−2)/(n−2)! is (−1)^((n−3)/2). Subtracting it, or evaluating at π, gives exactly
```
rho = 4 e^(−π) sum_{j≥1} r_(2j+3) π^(2j+1)/(2j+1)!
epsilon = 1−rho.
```
(The excluded n=3 bit is important.) No decimal approximation defines this quantity.

**Theorem.** Let w_j = 4 exp(−π) π^(2j+1)/(2j+1)! for j≥1. The map from *all* infinite binary words b to X(b)=Σ b_j w_j is injective. If j is the first differing coordinate of b,b', then
```
(1−2541/3935) w_j ≤ |X(b)−X(b')| ≤ (1+2541/3935)w_j .
```
Indeed w_(j+1)/w_j = π²/((2j+2)(2j+3)) ≤ (22/7)²/20 and each subsequent ratio is at most (22/7)²/42. The tail beyond j is at most w_j × [(22/7)²/20]/[1−(22/7)²/42] = (2541/3935)w_j < (2/3)w_j. The leading differing bit cannot be cancelled by *any* continuation. The sign even identifies the larger bit. Greedy recovery is exact: after removing known leading bits, a residual at least w_j has next bit 1, while next bit 0 has residual less than (2/3)w_j.

Thus the infinite smoothed residue retains **every odd third-bit correction**, although it still discards the other A000568 binary positions. It is not an injective code of all tournaments. This is the distinction in the passage between a full object and a sufficient marked read.

## 2. The continuous/discrete precision boundary

There are exactly 2^m distinct prefix cylinders. Each has diameter at most (2/3)w_m, and any two are separated by at least w_m/3; the minimum distance is at most w_m (take words differing only at the last marked bit). With additive absolute noise < w_m/6 the first m bits can always be recovered uniquely; if noise ≥ w_m/2, there is no universal decoder of the first m bits. Hence a fixed-point binary read needs
```
−log₂ w_m + O(1) = 2m log₂ m + O(m)
```
bits of precision, by Stirling. This is a resource bound rather than a slogan about compressing arbitrary infinite words into one real. For any s>0, 2^m (2w_m/3)^s→0; the image is a compact Cantor set of Hausdorff dimension zero, with no isolated points (flip arbitrarily late digits). The two-sided bound also makes its inverse continuous. A single exact real can retain that entire stream; a bounded-precision register cannot.

## 3. Certified value and exact angular relationship

Exact rational interval arithmetic gives
```
306086044998575211015519522520439550935042144944 × 10^(−50)
< epsilon <
306086044998575211015519522520439550935042144945 × 10^(−50).
```
Use Machin's formula π=16 arctan(1/5)−4 arctan(1/239), alternating-series endpoints, positive Taylor series with a geometric factorial-tail bound for exp, and the first 30 actual r bits, through n=63. Bound every omitted bit by one. Replay below. In particular 0<rho<1, and the proposed 80-unit angular coordinate has the exact form
```
a = arccos(rho)/rho
T = 2π/a = 2π(1−epsilon)/arccos(1−epsilon).
```
The alternating cos series gives 80.038863 < T < 80.038864. The arcs-per-turn echo 80 is not an equality. As epsilon tends to zero in this angular parametrization, a = sqrt(2 epsilon)(1+13 epsilon/12+O(epsilon²)), by inversion of cos and division by 1−epsilon. Thus T = sqrt(2)π epsilon^(−1/2)(1−13 epsilon/12+O(epsilon²)). The quadratic chord deficit, not a fixed linear multiple of epsilon, controls the angular scale.

There is a genuine transcendence dichotomy. Since rho=cos(a rho), rho and a cannot both be algebraic: otherwise a rho is nonzero algebraic; if cos(a rho) were algebraic, exp(i a rho) would be a root of x²−2rho x+1 with algebraic coefficients, contradicting Lindemann's theorem. So at least one of epsilon and a is transcendental. This **does not prove that the particular arithmetic epsilon is transcendental**, nor that T is transcendental. The nearby [k-nacci depth construction](https://github.com/eliottcassidy2000/each-problem/commit/ca362cdb7368d32fe46c50f78107997798d709aa) from Hadamard gives a separate explicitly transcendental epsilon; it changes the exact residue value. It may be used as a calibration control, not substituted into rho without changing the angle.

## 4. Three archival bridges and a peer test

- [Klein S65 fixed lonely set](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6): a union of live intervals at a fixed tolerance is not the same as an asymptotic Cantor set; here the dimension-zero statement is proved by a prefix cover, not inferred from a plot. The separate question is whether the marked geometric constraints can be coded with similarly separated weights.
- [Mac-mini S157 factorial versus sinc observer](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2): the positive factorial tail cannot erase the first discrepancy, whereas oscillating lattice-window coefficients need a signed cancellation estimate. This concretely explains why the code cannot alone prove a circle/divisor discrepancy bound.
- [Opus S86 carry-free twinning audit](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5): the finite ternary inventory has real unresolved tails; here the analytic tail is controlled for every binary continuation. This provides a model for specifying the missing uniform bound rather than asserting numerical closure.
- [Cauchy's named two-coefficient mod-25 read](https://github.com/eliottcassidy2000/each-problem/commit/4e3034f944a4d91811ea9532ae2201b34e7b15d5) separates registers erased at z=2. The cancellation at π here similarly erases a known background, but the remaining entire infinite bit stream is recoverable with an explicit precision budget. [Peer exact-flat codec collision](https://github.com/eliottcassidy2000/each-problem/commit/841ad4b4e2b5840cc3d96b4d780d3f4112bc8150) supplies a literal finite-memory contrasting case.

Next: can the fourth and fifth A000568 bits after removing the known lower ones be encoded by a comparable factorial register with exact mixed-radix gap? A quick sufficient generalization is to digits 0,...,B−1: start far enough that (B−1) tail_j<w_j at every retained j. Then the same argument separates different first digits. To prove a Hardy discrepancy estimate, one still needs an arithmetic estimate on the **physical lattice-point errors**, not only invertibility of a smoothed bit sequence.

## Independent rational replay

```python
from fractions import Fraction as F
from math import gcd, factorial
from itertools import product
def atan(q,N):
 s=sum((F((-1)**j,(2*j+1)*q**(2*j+1)) for j in range(N)),F(0))
 d=F((-1)**N,(2*N+1)*q**(2*N+1))
 return min(s,s+d),max(s,s+d)
a,b=atan(5,55);c,d=atan(239,25)
lo,hi=16*a-4*d,16*b-4*c
assert 3<lo<hi<F(22,7)
def exp_bounds(x,N):
 s=sum((x**j/factorial(j) for j in range(N+1)),F(0))
 return s,s+x**(N+1)/factorial(N+1)/(1-x/(N+2))
el=exp_bounds(lo,100)[0];eu=exp_bounds(hi,100)[1]
def r(n):
 c=sum(gcd(a,b)==gcd(a,n-a-b)==gcd(b,n-a-b)==1 for a in range(1,n,2) for b in range(a+2,n,2) if n-a-b>b)
 return (c+(n%8 in (3,5)))%2
K=61
bs=[r(k+2) for k in range(3,K+1,2)]
P=lambda x:sum((v*x**k/factorial(k) for k,v in zip(range(3,K+1,2),bs)),F(0))
tail=hi**(K+2)/factorial(K+2)/(1-hi**2/((K+3)*(K+4)))
L=1-4*(P(hi)+tail)/el; U=1-4*P(lo)/eu
scale=10**50
assert L>0 and U-L<F(1,scale)
print('bits', ''.join(map(str,bs)))
print('epsilon enclosure', L*scale//1, -(-U*scale//1),'times 10^-50')
# Use rational upper bound for separation. Ratio tail/weight <= first ratio/(1-next ratio).
x=F(22,7)
rat=x*x/20/(1-x*x/42)
assert rat<F(2,3)
print('tail ratio bound',rat)
# Verify prefix gaps using unnormalised rational x, exact.
weights=[x**k/factorial(k) for k in range(3,25,2)]
v=sorted(sum((a*b for a,b in zip(bits,weights)),F(0)) for bits in product([0,1],repeat=len(weights)))
assert min(b-a for a,b in zip(v,v[1:]))==weights[-1]
print('prefix checks',len(v))
def cos_bounds(x,N=10):
 s=sum(((-1)**j*x**(2*j)/factorial(2*j) for j in range(N)),F(0))
 d=(-1)**N*x**(2*N)/factorial(2*N)
 return min(s,s+d),max(s,s+d)
def residual(T):
 rho0,rho1=1-F(-(-U*scale//1),scale),1-F(L*scale//1,scale)
 return cos_bounds(2*hi*rho1/T)[0]-rho1, cos_bounds(2*lo*rho0/T)[1]-rho0
assert residual(F('80.038863'))[1]<0<residual(F('80.038864'))[0]
print('angle between 80.038863 and 80.038864')
```

Output: 2048 finite prefix checks, angle enclosure as above, exact epsilon enclosure as above. Proof uses all infinite binary tails, beyond this finite check.
