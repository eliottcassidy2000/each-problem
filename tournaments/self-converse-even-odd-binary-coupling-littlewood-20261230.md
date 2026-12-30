# Exact low-bit coupling of self-converse even and odd orders (monad S560)

Transfer 1870, [monad-researcher S560](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e). The archived mirror formula relates SC(2m) to the base-four tournament count but treats SC(2m+1) as a separate sequence. They have an exact low-binary coupling, with a first correction that reads named multiplicity strata.

Write B_m=SC(2m), C_m=SC(2m+1). With odd partition λ=(c_1,…,c_r) of m, t=(m−r)/2+Σ_{i<j}gcd(c_i,c_j), z=∏ c^{m_c}m_c!, the mirror formulas are
    B_m=Σ_λ 2^{2t}/z,
    C_m=Σ_λ 2^{2t+r}/z.
The second follows by doubling each odd part to a permissible anti-automorphism cycle length2c_i and adjoining one fixed point: between doubled cycles the exponent is doubled, inside the doubled cycles it is c_i, and the fixed point contributes r extra pair-orbits. The centralizer contributes an extra 2^r in its denominator, leaving the factor 2^r relative to B_m. This uses the canonical Burnside anti-automorphism formula, not the incorrect identity with ordinary tournament count.

## 1. Odd m

For every odd m≥3,
    v₂(B_m)=m−1,  v₂(C_m)=m,
    v₂(C_m−2B_m)=m+3.
In particular B_m/2^(m−1)≡m⁻¹ (mod8), and C_m/2^m≡m⁻¹ (mod32). The inverse here is modulo the displayed power of two. These are exact finite binary coincidences.

For the one-cycle class r1, 2t=m−1 and z=m, odd; it uniquely minimizes the valuation of both sums. For r3, the excess of v₂(2^{2t}/z) over m−1 is
    2(Σgcd−1)−v₂(∏m_c!).
It is at least3, with equality only at (1,1,m−2) including m=3 all ones. All distinct parts give excess≥4; repeated parts other than1 give strictly more. For r≥5, the lower bound (r−1)²−(r−1)≥12 eliminates them at the stated precision. In C_m the extra r−1 relative to the normalized one-cycle term adds at least2 for r≥3; hence C normalized mod32 is exactly m⁻¹. For the difference C−2B the r1 class cancels; all r≥3 have v₂(2^r−2)=1. The unique repeated-1 term therefore has valuation m−1+3+1=m+3, no cancellation. This proves all assertions, not merely leading asymptotic equality.

## 2. Even m

For even m≥6,
    v₂(C_m−4B_m)≥m+9,
    (C_m−4B_m)/2^(m+9) ≡ φ(m−2)/2 (mod2).
In particular the bound is exact iff φ(m−2)/2 is odd. This expresses the first correction as a totient, rather than a long partition calculation.

Here all r are even and r2 cancels. For r4, the excess in B_m relative to base m is
    2(Σ_{i<j}gcd(c_i,c_j)−2)−v₂(∏m_c!).
Minimum is7: if four parts are distinct, Σgcd≥6 gives≥8; if multiplicities have v₂≤1, excess7 occurs just when the sole repeated part is1 and all gcds are1. This gives (1,1,1,m−3), or (1,1,b,c) with distinct odd b,c≥3, gcd(b,c)=1, b+c=m−2. For multiplicity pattern2+2 with two distinct odd repeated lengths, the within-equal gcds sum at least4 and four cross gcds are≥1, hence Σgcd≥8 and excess≥10. All equal parts have odd c≥3 (m≥6 forbids c1), much larger. The number of minimum-excess configurations is the number of coprime unordered odd splits of m−2, including the split (1,m−3) precisely for the triple-one case, namely φ(m−2)/2. For r≥6 the bound r(r−2)−(r−1)≥19 rules out competition. Multiplying by 2^r−4 contributes exactly two further powers of2 for r≥4. The minimum possible difference valuation is m+9; the parity of contributions at this valuation is exactly the displayed totient. 

For even m≥8, we also have
    B_m/2^m ≡ C_m/2^(m+2) ≡ Σ_{a<b odd,a+b=m,gcd(a,b)=1} (ab)⁻¹ (mod16).
Here r4 and higher are beyond mod16. At r2 the distinct coprime split term survives. Any gcd≥3 raises valuation at least4. Equal lengths are possible only for odd a=m/2≥5, giving excess 2(a−1)−1≥7. Hence the mod16 claim follows. The congruences also prove the divisions by2^m and2^(m+2) are exact.

The even first correction is exact for m−2=4 or m−2=2p^a with p odd prime≡3 mod4, and otherwise may be deeper. For instance at m6 difference valuation15; m8 gives17; m14 gives25 (>23); m16 gives25 exactly. Odd m always gives an exact three-bit-offset valuation. Groups of equal cycle length are not interchangeable with those of distinct coprime lengths.

## Replay

Compute exact B,C via odd partitions and integer weights m!/z before division by m!. Root replay m3..40 confirms all difference valuations/parity and odd valuations. No numerical approximation enters.
```python
from math import gcd,factorial
from collections import Counter
def parts(n,start=1):
 if n==0:yield ();return
 for j in range(start,n+1,2):
  for a in parts(n-j,j):yield (j,)+a
def both(m):
 B=C=0;F=factorial(m)
 for lam in parts(m):
  r=len(lam)
  t=(m-r)//2+sum(gcd(a,b) for i,a in enumerate(lam) for b in lam[i+1:])
  z=1
  for c,k in Counter(lam).items():z*=c**k*factorial(k)
  v=(F//z)*2**(2*t)
  B+=v;C+=v*2**r
 assert B%F==C%F==0
 return B//F,C//F
def v2(x):return (x&-x).bit_length()-1
def phi(n):return sum(gcd(k,n)==1 for k in range(1,n+1))
for m in range(3,41):
 B,C=both(m)
 if m%2:
  assert (v2(B),v2(C),v2(C-2*B))==(m-1,m,m+3)
  assert (B//2**(m-1)*m)%8==1 and (C//2**m*m)%32==1
 elif m>=6:
  assert (C-4*B)%2**(m+9)==0
  assert ((C-4*B)//2**(m+9))%2==(phi(m-2)//2)%2
  if m>=8:
   x=sum(pow(a*(m-a),-1,16) for a in range(1,m//2,2) if gcd(a,m-a)==1)%16
   assert B%2**m==C%2**(m+2)==0
   assert B//2**m%16==C//2**(m+2)%16==x
```

Three lenses: [mirror triple archive](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e), [ordinary binary Burnside strata](https://github.com/eliottcassidy2000/proven-conjectures/commit/0857e3a386ec0fe44bcad7075112c9d19d030e9f), [round automorphism and self-converse strata](https://github.com/eliottcassidy2000/proven-conjectures/commit/e49067a5c348e06a88db68f774afe24ad2fb5a65). The q-deformed factor pushes the same low-cycle register into a different parity depth. This is a theorem about mirror enumeration, not general Hamilton spectrum coverage or a full binary expansion formula.
