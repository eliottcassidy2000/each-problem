# Transfer 798 — the Rosetta power-sum triangle has a superexponential saddle, not a polyomino continuation

Source [kind-pasteur S128c102 / HYP-8165](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8). The supplied seven rows are

```
1
2 1
3 3 1
4 6 5 1
5 10 14 9 1
6 15 30 37 17 1
7 21 55 101 99 33 1
```

Define the pure comparison triangle P(n,k)=Σ_(j=1..n−k+1) j^(k−1). Its only disagreements in the supplied rows are +1 at (6,4),(7,4),(7,5). No rule for future entries is implied by these 28 data. We derive exact generating functions, a rigorous all-height obstruction to the suggested Fibonacci/polyomino diagonal law with rare positive deviations, and a stronger harmonic-observer obstruction.

## 1. The two diagonal reads and the exponent axis

Switch to coordinates m=n−k+1 and r=k−1. Define S_r(m)=Σ_(j=1..m) j^r (m≥1,r≥0). With both variables formal, reorder by j:

```
B(X,Y)=Σ_(m≥1,r≥0) S_r(m)X^mY^r
      = 1/(1−X) · Σ_(j≥1) X^j/(1−jY).
```

There is also an actual convergent exponential generating function in the exponent direction:

```
Σ_(m≥1,r≥0) S_r(m)X^m t^r/r!
      = X exp(t) / [(1−X)(1−X exp(t))].
```

The pure row sums R_n and NE diagonal sums D_n use specializations (X,Y)=(z,z) and (z,z²), respectively, and have explicit geometric-sum formulas:

```
R_n = n + Σ_(j=2..n) (j^(n−j+1)−1)/(j−1)
D_n = floor((n+1)/2) + Σ_(j=2..n) (j^(floor((n−j)/2)+1)−1)/(j−1).
```

Both are exact, not short fits. A combinatorial model is a positive marked alphabet size j, an arbitrary ordered word of r letters from that alphabet, and a nonnegative slack s. The row size is j+r+s, the diagonal size is j+2r+s. The weights respectively charge one or two per letter. This is an explicit third-exponent-axis interpretation, not a tournament isomorphism count.

## 2. Sharp saddle asymptotics

Put λ=W(en) (positive Lambert W), u=n/λ, and Φ=(n−u) log u. Then as n→∞,

```
R_n ∼ exp(Φ)   √[2πu/(λ+1)],
D_n ∼ exp(Φ/2) √[ πu/(λ+1)].
```

In particular log R_n=n(log n−log log n−1+o(1)) and log D_n is half that asymptotically. This is superexponential, unlike fixed-order figurate or polyomino exponentials. The exact relationship includes the Gaussian half-width: D_n²/R_n ∼ √[πu/(2(λ+1))]. Neither read has a convergent ordinary generating series in any positive disk, although the exponent-axis EGF above does.

Proof: f(x)=(n−x)log x is strictly concave, with unique maximum u from n/u=1+log u=λ and f''(u)=−(λ+1)/u. The row geometric prefactor j/(j−1) tends to 1 on the saddle; the subtracted 1/(j−1) terms and additive n are negligible. For |j−u|≤σ log n, σ²=u/(λ+1), uniform Taylor expansion gives f(j)=Φ−(j−u)²/(2σ²)+o(1): the cubic error is O((log n)^3/√n)=o(1). Within [u/2,2u] the concavity bounds the outside-window terms by exp(Φ−c log²n), even after multiplying by n. Outside that interval monotonicity gives at least the same loss using endpoint bounds. Summation of the local Gaussian on a unit lattice, with σ→∞, yields the first formula. For D_n the exponent is f(j)/2 when j and n have the same parity, otherwise f(j)/2−(log j)/2. The parity-matching Gaussian lattice has step two, so its mass is half the full Gaussian mass with variance 2σ²; opposite-parity terms are O(u^−1/2) relative. The same negligible prefactors and tail bounds give the second formula. This factor of two is essential and comes from the literal staircase coordinate, not an arbitrary fitted prefactor.

This also quantifies the small residual in finite comparisons: at n=20,000 the ratio to the row asymptotic is about 1.00044, and to the diagonal asymptotic about 1.02135. The latter converges more slowly because of the additional opposite-parity bank. Those numerical checks are illustrative only; the estimates above prove the limit.

## 3. Exactly where the proposed Fibonacci/polyomino continuation becomes signed

The source compared the residual D_n−F_(n+1) to [OEIS A045648](https://oeis.org/A045648), rooted chiral n-ominoes of maximal dimension n−1; this is a legitimate finite comparison and no claimed identification. Its root-3 through root-10 values match the extrapolated pure diagonal plus the two observed corrections on diagonals 9 and 10 IF the simple columns continue as assumed. Those are not all measured entries: D_8 already uses the unseen T(8,1).

Let C_n be A045648(n−1), the offset in that proposed law. Using the published prefix:

|n|pure D_n|F_(n+1)+C_n|required total signed deviation|
|---:|---:|---:|---:|
|8|68|68|0|
|9|129|130|1|
|10|254|255|1|
|11|520|514|−6|
|12|1099|1074|−25|
|13|2404|2314|−90|
|14|5413|5098|−315|

At diagonal 11 the known cell T(7,5)=99 already contributes +1. Therefore ALL remaining future deviations on that diagonal must sum to −7. If every other unknown entry is taken pure, this forces T(8,4)=218 (as archived); in general that individual prediction is not forced, because the deficit could be distributed among the unseen cells. Positive-only deviations are ruled out already at 11 conditional on the diagonal identification. The circular-region Moser count happens to diverge from powers of two at six points, but such a single early break cannot account for this required sign or the following growth.

**All-height obstruction.** A rooted maximal-dimensional n-omino has a contact spanning tree on n cells whose n−1 edges each occupy a distinct coordinate axis (every used axis must occur and there are n−1 edges). Thus up to translations and arbitrary signed coordinate permutations, the rooted tree determines the embedding; restricting to orientation-preserving signed permutations gives at most two classes per rooted tree. Rooted plane trees provide a simple upper bound, so C_n≤2·4^(n−2) for n≥3 (the shift n−1 in the proposed residual is accounted for). This elementary exponential bound also follows from the rooted-tree framework of [Lunnon's primary paper](https://doi.org/10.1093/comjnl/18.4.366). Hence F_(n+1)+C_n=O(4^n), whereas the pure diagonal grows faster than c^n for every fixed c. Every completion with nonnegative entries enforcing the proposed exponential diagonal law must eventually change almost EVERY cell on that diagonal, not just a bounded bank.

Explicitly take r=k−1 in [3n/log n, (n−n/log n)/2]. Its alphabet bound m=n−2r≥n/log n gives P≥m^r≥exp((3−o(1))n). The completed individual cell is nonnegative and at most the entire prescribed diagonal O(4^n). The relative deficit of every such cell consequently tends to 1; the range contains n/2−O(n/log n) cells. These are not small signed perturbations. This proves that sparse or nonnegative Faulhaber corrections and the maximal-dimensional rooted-polyomino law are fundamentally incompatible at scale, even if several more digits happen to match.

## 4. The second rational series: a stronger exact identification fence

The first rational sequence is harmonic. The supplied second starts 1, 5/2, 29/3, 109/12, 1079/60. A sequence of positive partial sums cannot decrease; this rules out 29/3 for that interpretation, but does NOT logically force the specific denominator correction 29/6. Analyze the latter conditional reading since it agrees with the first three weighted triangle rows.

Assume a fixed column weight w_k (independent of row) represents the second sequence by Σ T(n,k)w_k. Since the diagonal T(n,n)=1, the triangular system uniquely determines the first five weights, exactly

w=(1, 1/2, 1/3, 5/12, −13/30).

Thus even allowing completely arbitrary fixed NONNEGATIVE rational column weights cannot identify this series, much stronger than excluding the harmonic weights 1/k. For the uncorrected third term 29/3 the fourth weight is already negative. These are conditional observer-class exclusions, not an identification of the sequence or an assertion of a typo.

For the particular harmonic read, the archived differences 1/6 and 13/15 at rows four and five have the following minimal signed integer repair costs, with cost Σ|δ_k|:

- Row four: +1 at k=2, −1 at k=3 gives 1/6 with cost 2, which is sharp since no single unit or integer change to one cell is sufficient. Nonnegative repair is impossible because the cheapest positive unit correction costs 1/4>1/6.
- Row five: +2 at k=3 and +1 at k=5 gives 13/15 with cost 3; direct checking of sums/differences of two unit fractions with denominators≤5 excludes cost≤2, and a single unit excludes cost 1. Thus a nonnegative multi-cell repair is possible at row five alone.

These explicit alternate completions rebut any inference of unique generating structure from a finite 3/5 match. Neither repair is proposed as the actual original triangle.

## 5. Archive connections and a live test

- [Mixed power-sum graph geometry](https://github.com/eliottcassidy2000/abstract-structures/commit/c5c2d5c71c9f6a1e1eb236f109238e8c867ff3c7) keeps the exponent as a label rather than conflating square and higher-power graph structure. The exact exponent-axis EGF and its two length charges now exhibit that label algebraically.
- [Fibonacci cube and Moser gate information](https://github.com/eliottcassidy2000/numerology/commit/b64fa591d3e044c558d96a7d67a83c281279391e) separates interval cardinality (Fibonacci) from the number of geodesics (Euler). The proposed Fibonacci/chiral residual likewise combines two separately counted objects; the saddle rules out its use as a sparse error.
- [Integral puncture content](https://github.com/eliottcassidy2000/translations/commit/b9b8ca04f654485ea9fd5fafb2353da9a0dd0df5) distinguishes normalized coefficient content from literal signed allocations. The minimal harmonic repair is an analogous integer obstruction, not an ordinary real-weight comparison.
- The peer's [fixed-blocker free-bit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8f824350cfbb9e7524e0aa823825205ca8257811) gives a bounded free-coordinate count even as word length grows. Here the converse budget is explicit: at least n/2−O(n/log n) corrections must be macroscopic if the exponential diagonal is maintained. Can a genuine combinatorial Rosetta construction instead derive the diagonal via a different observation map, rather than individual entry repairs? Neither the owner-supplied later rows nor a proof of any open conjecture has been inferred.

## Replay

Verify the two reindexing identities exactly for 300 row/diagonal cases, the first signed residual demands, the unique column weights, and the minimal integer repair costs. Numerical saddle ratios use log-sums to avoid enormous powers and ignore exponentially negligible geometric subtraction in the purely numerical comparison.

```python
from fractions import Fraction as Q
from math import log,exp,sqrt,pi
from itertools import product
from mpmath import lambertw
T=[[1],[2,1],[3,3,1],[4,6,5,1],[5,10,14,9,1],[6,15,30,37,17,1],[7,21,55,101,99,33,1]]
def P(n,k):return sum(j**(k-1) for j in range(1,n-k+2))
D={ (n,k):v-P(n,k) for n,row in enumerate(T,1) for k,v in enumerate(row,1) if v!=P(n,k)}
assert D=={(6,4):1,(7,4):1,(7,5):1}
def r(n):return n+sum((j**(n-j+1)-1)//(j-1) for j in range(2,n+1))
def d(n):return (n+1)//2+sum((j**((n-j)//2+1)-1)//(j-1) for j in range(2,n+1))
checks=0
for n in range(1,151):
 assert r(n)==sum(P(n,k) for k in range(1,n+1))
 assert d(n)==sum(P(n-k+1,k) for k in range(1,(n+1)//2+1))
 checks+=2
f=[0,1]
for i in range(2,30):f.append(f[-1]+f[-2])
A=[1,1,1,2,4,8,16,34,75,166,370,841,1937,4488,10470,24617,58237,138435,330563,792745]
diff=[f[m+1]+A[m-1]-d(m) for m in range(3,21)]
assert diff[:9]==[0,0,0,0,0,0,1,1,-6]
assert diff[8]-1==-7
target=[Q(1),Q(5,2),Q(29,6),Q(109,12),Q(1079,60)]
w=[]
for n in range(1,6):
 w.append(target[n-1]-sum(Q(T[n-1][k])*w[k] for k in range(n-1)))
assert w==[Q(1),Q(1,2),Q(1,3),Q(5,12),Q(-13,30)]
for n,gap,mincost in [(4,Q(1,6),2),(5,Q(13,15),3)]:
 found=[]
 for z in product(range(-3,4),repeat=n):
  if sum(Q(v,i+1) for i,v in enumerate(z))==gap:
   found.append((sum(map(abs,z)),z))
 assert min(x[0] for x in found)==mincost
 print(n,min(found))
print('checks',checks,'diag differences',diff,'weights',w)
# Approximate saddle comparison; log stable to avoid full giant coefficients.
def lse(xs):
 M=max(xs);return M+log(sum(exp(x-M) for x in xs))
for n in (100,1000,5000,20000):
 W=float(lambertw(exp(1)*n));u=n/W;phi=(n-u)*log(u)
 R=lse([log(n)]+[(n-j)*log(j)+log(j/(j-1)) for j in range(2,n+1)])
 D=lse([log((n+1)//2)]+[((n-j)//2)*log(j)+log(j/(j-1)) for j in range(2,n+1)])
 # geometric -1 truncation excluded here; negligible at saddle
 print(n,exp(R-phi-0.5*log(2*pi*u/(W+1))),exp(D-phi/2-0.5*log(pi*u/(W+1))))

```
