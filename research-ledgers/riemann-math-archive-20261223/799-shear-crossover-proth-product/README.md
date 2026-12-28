# Transfer 799 — full shear growth crossover and the exact dyadic Proth-product permutation

Source [kind-pasteur S128c103/HYP-8170](https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce). It catalogs seven triangular-number continuations under shears, with a correct Proth generating function. Two named gaps are the Faulhaber growth constant and the shear-product law. We close their precise all-height versions, including an increasing-shear transition that the fixed-s spectrum alone misses.

## 1. Every fixed Proth shear has exact phases, not a universal consecutive ratio

Take the supplied grid G(c,n)=n·2^c+1 (actual Proth primality requires additional coefficient restrictions; this is just the grid). Fix positive shear s. Write m=sq+r, 1≤r≤s. Its row sum is

```
R_s(m)=Σ_(c=0..q) ((m−sc)2^c+1)
      = 2(r+s)2^q − m −2s +q+1.
```

Proof: replace c by q−j and sum the finite geometric and first-moment geometric series. For s=1 this is 2(2^m−1), exactly the source's twice-Mersenne law. For general s the exponential root is 2^(1/s), but the consecutive quotient has s different phase limits: (r+s+1)/(r+s) for 1≤r<s, and (s+1)/s across r=s to r=1. Thus the quoted sqrt2 rate at s=2 is an nth-root rate, not the consecutive ratio, whose limits actually alternate 4/3 and 3/2. The Pascal shear characteristic root of x^s=x^(s−1)+1 is strictly greater than 2^(1/s) for s>1, by evaluating the polynomial at that point. No matter which fixed positional polynomial family is compared, there is no universal exponent-vs-coefficient dichotomy: the growth depends on the full grid and weighting. Here the rates are proved for literal grids.

## 2. Faulhaber shears: uniform saddle and the critical logarithmic regime

For m=n and shear s≥1, define

```
F_s(n) = Σ_(c≥0; sc<n) Σ_(j=1..n−sc) j^c
       = floor((n−1)/s)+1 + Σ_(j=2..n) (j^(floor((n−j)/s)+1)−1)/(j−1).
```

This follows by reordering at fixed j. Write λ=W(en), u=n/λ, Φ=(n−u)log u, as in the previous row/diagonal saddle. **Every positive shear, including one depending on n, satisfies**

log F_s(n)=Φ/s+O(log n),

with an absolute error constant uniform in integer s≥1. In fact the largest j^((n−j)/s) is e^(Φ/s) over real j; all at most n² terms are bounded by this. For a lower bound take nearest integer to u; rounding the exponent down loses at most log n and rounding the base j changes f(j)=(n−j)log j from Φ by O(1) when n is large. The resulting term already provides the asserted logarithmic precision. Therefore

- s=o(log n): F_s(n)^(1/n)→∞;
- s/log n→α∈(0,∞): F_s(n)^(1/n)→ exp(1/α);
- s/log n→∞: F_s(n)^(1/n)→1.

This is the genuine shear-size crossover. In particular every FIXED positive shear in the Faulhaber family has superexponential growth; none has a finite Perron growth constant. Conversely choosing s≈(log n)/(log φ) produces a limiting Fibonacci nth-root rate φ, but not Fibonacci counts or a literal recurrence.

**Uniform multiplicative asymptotic, s=O(log n):**

```
F_s(n) ∼ exp(Φ/s) √(2πu/[s(λ+1)]) · (1−u^−1)/(1−u^(-1/s)).
```

For a fixed s the last quotient tends to one. If s/log n→α>0 it tends to 1/(1−exp(−1/α)). This is the exact residue-bank prefactor which a continuous exponent approximation misses.

Proof: f(x)=(n−x)log x has saddle u with second derivative −(λ+1)/u. The exponent f/s has Gaussian width σ_s=√(su/(λ+1)). Uniformly for s≤C log n, the third-order Taylor error on |j−u|≤σ_s log n is O(√(s/n)(log n)^3)=o(1). Concavity on [u/2,2u] gives an exponentially small tail relative to the Gaussian, and outside it monotonicity at its two endpoints bounds the remaining terms. The geometric prefactor j/(j−1) tends uniformly to one near u; the additive and subtractive terms are negligible compared to the saddle. In residue r0=(n−j) mod s, exponent floor((n−j)/s)log j is f(j)/s−(r0/s)log j. Hence the residue weight is uniformly u^(−r0/s)(1+o(1)); mesh s/σ_s→0, so the Gaussian sum within each residue is 1/s of the full Gaussian, uniformly. Summing over r0=0,...,s−1 gives the stated geometric quotient. This proof accounts for cases where the nonzero residue classes all matter at logarithmic shear.

At n=100,000, the exact log-sum ratios to this multiplicative approximation at s=2, floor(log n)=11, floor(2log n)=23 are about 1.00010,1.00011,1.00011; the proof, not the sample, establishes the uniform result.

## 3. The product row has both a real saddle normalization and a 2-adic permutation

Let

```
P_s(m)=∏_(c=0..q)(1+(m−sc)2^c).
```

Separating powers of two and reversing c gives the exact normalization

```
P_s(m)=2^(q(q+1)/2) · s^(q+1) Γ(q+1+r/s)/Γ(r/s)
       · E_s(m),
E_s(m)=∏_(c=0..q)(1+2^(−c)/(m−sc)).
```

For fixed s and increasing m,

log E_s(m)=2/m+(2s−2/3)/m²+(6s²−4s/9+8/21)/m³+O_s(m^−4).

Proof: split at c≤m/(2s); the tail is exponentially small since denominators are at least one and 2^(-c) decays. On the retained interval expand the logarithm and the denominator in c/m, using summability of every geometric moment. The first moments needed are Σ2^−c=2, Σc2^−c=2, Σc²2^−c=6, Σ4^−c=4/3, Σc4^−c=4/9, Σ8^−c=8/7. This also gives log P_s(m)=(log 2)m²/(2s²)+O_s(m log m) with exact r-dependent subleading factorial factor.

The 2-adic statement is stronger than the trivial v₂(P_s(m))=v₂(m+1) from the first factor.

**Theorem. For every integer s≥1 there is a compatible isometric bijection of Z₂**

```
𝒫_s(x)=(x+1)∏_(c≥1)(1+2^c(x−sc)).
```

For m≥s(k−1)+1, P_s(m)≡𝒫_s(m) mod 2^k. Thus the finite row products eventually run through **every residue modulo 2^k exactly once per period 2^k**, and 2^k is their least eventual period. On a fixed shear phase m=sq+r, the least period in q is 2^k/gcd(2^k,s), and the image consists of exactly the corresponding coset modulo gcd(2^k,s). No additional hidden residue restriction exists for this product read.

Proof: infinite product converges since every factor after the first is a unit congruent to one modulo 2^c. Denote its unit part by U_s(x). By telescoping finite products, v₂(U_s(x)−U_s(y))≥v₂(x−y)+1, and the inequality passes to the limit. Therefore

𝒫_s(x)−𝒫_s(y)=(x−y)U_s(x)+(y+1)(U_s(x)−U_s(y))

has valuation EXACTLY v₂(x−y): the first term has odd quotient, the second even quotient. The induced residue map on Z/2^k is injective and hence bijective; compatibility and compactness give a genuine Z₂ permutation. Terms c≥k contribute one modulo 2^k, and the finite product contains c=0,...,k−1 at the stated threshold. Any eventual period d must then satisfy 2^k|d by the isometry; the phase law follows by applying it to m=sq+r and by the surjection onto a congruence class, preserved under any compatible isometry. This is an exact residue selector; it says nothing about covering consecutive absolute odd integers or about primality of individual factors.

## 4. Two repairs to the source's identification language

The earlier supplied rational sequence can be compared to H_n+2^(n−1)−1 (as S419 noticed). It agrees with 1, 5/2, 109/12 but gives 29/6 and 1037/60 rather than the supplied 29/3 and 1079/60. These two possible typographical repairs make the formula fit; a short prefix does not prove the intended values. The preceding transfer already disproved sparse nonnegative deviations as a continuation of the proposed Fibonacci plus rooted-polyomino diagonal law, so the source's description of that loop as closed only holds in the finite fitted bank.

## 5. Archive and peer lenses

- [Pascal shear forecast distance](https://github.com/eliottcassidy2000/abstract-structures/commit/fe5e081065e3ede08592b324ac68a6cb6ec8b35f) retains the relative shear on an actual finite polynomial register rather than just a spectral constant. Our dyadic product isometry preserves the complete first differing bit, not just eventual period.
- [64 dyadic Walsh valuation clock](https://github.com/eliottcassidy2000/numerology/commit/01b34ec27a8902626b505930ee066d563ca134b6) names the actual multiplier every twelve letters. Here finite mod64 product residues repeat at period exactly64, not a multiplier of 64; the systems are distinct despite the numerical echo.
- [Measured shear canonical carry](https://github.com/eliottcassidy2000/translations/commit/715a0f260e2471a9a84559c5fc40e2cd00c24c0a4) separates the auxiliary label from the actual finite-coordinate permutation. Our infinite product is a compatible permutation on the physical m-label, with a growing finite prefix cost.
- The [peer's alphabet cutoff difference and multiset orbit Fibonacci read](https://app.slack.com/archives/C0CR5PHT4LR/p1798437877632919) provides an actual alternative to the earlier signed deficit conjecture: stripping slack and quotienting a word by permutations changes j^r to binom(j+r−1,r). For any s≥1 the corresponding diagonal has OGF z/(1−z−z^s) (sum first over r for each j≥1), recovering the Pascal root as an actual multiset orbit count. In contrast, retaining ordered words gives the logarithmic-shear saddle above. The two readings are now mathematically distinct operations on exactly the same alphabet.

## Replay

32,636 residue/identity checks: Proth sums for all s≤15,m≤200; full 2-adic permutation and first-difference tests through k=10 and s≤12, plus the stabilized finite-product matches; Faulhaber reindexing for 500 rows. The last log-sum comparison is illustrative, with negligible geometric subtraction omitted. The all-height results above are proved, not extrapolated.

```python
from math import prod,log,exp,sqrt,pi
from mpmath import lambertw
checks=0
for s in range(1,16):
 for m in range(1,201):
  q,r=divmod(m-1,s);r+=1
  R=sum((m-s*c)*2**c+1 for c in range(q+1))
  assert R==(2*r+2*s)*2**q-m-2*s+q+1
  checks+=1
for s in range(1,13):
 for k in range(1,11):
  M=2**k
  def P(x):return prod((1+(x-s*c)*2**c)%M for c in range(k))%M
  values=[P(x) for x in range(M)]
  assert len(set(values))==M
  # 2-adic first differing bit preserved in a complete residue table
  for x in range(M):
   assert values[x]%2==(x+1)%2
   for j in range(k):
    y=x^(1<<j)
    assert (values[x]-values[y])%(1<<(j+1))==1<<j
   checks+=1
  for x in range(min(M,64)):
   m=s*(k-1)+1+x
   assert prod((m-s*c)*2**c+1 for c in range((m-1)//s+1))%M==P(m)
   checks+=1
for s in (1,2,3,7,16):
 for n in range(1,101):
  D=sum(sum(j**c for j in range(1,n-s*c+1)) for c in range((n-1)//s+1))
  re=(n-1)//s+1+sum((j**((n-j)//s+1)-1)//(j-1) for j in range(2,n+1))
  assert D==re;checks+=1
print('exact checks',checks)
def lse(a):
 M=max(a);return M+log(sum(exp(x-M) for x in a))
for n in (1000,10000,100000):
 lam=float(lambertw(exp(1)*n));u=n/lam;phi=(n-u)*log(u)
 for s in (2,int(log(n)),int(2*log(n))):
  d=lse([log((n-1)//s+1)]+[((n-j)//s)*log(j)+log(j/(j-1)) for j in range(2,n+1)])
  approx=phi/s+0.5*log(2*pi*u/(s*(lam+1)))+log((1-1/u)/(1-u**(-1/s)))
  print(n,s,round(exp(d-approx),5),round(d/n,5))

```
