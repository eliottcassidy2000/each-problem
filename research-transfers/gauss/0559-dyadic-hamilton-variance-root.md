# Transfer 559 — exact dyadic denominator clock for Hamilton variance

Source [S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0) emphasizes the prime-exponent register of 504. Here the 2-exponent of the reduced variance denominator has an all-size structural rule, including a single moving 2-adic root.

Let V_n=Var(H)/(EH)² and A_n=n! V_n. By [the even-block formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38),
A_n=Σ_{k≥1}(n−2k)! Σ_{c≥1}2^c binom(k−1,c−1)binom(n−2k,c),
with k≤floor((n−1)/2). In particular A_n is integer.

For odd n≥3 the final term has n−2k=1 and equals 2. Every other term is divisible by 4 (the factorial is even and every summand contains 2). Thus v₂(A_n)=1, and the reduced denominator of V_n has 2-exponent v₂(n!)−1. For n=7 this is 3, exactly the dyadic portion of 504=2³·3²·7.

## Even n: a single root
Write n=2m≥4, j=m−k. The j=1 term is exactly 8(m−1). For j≥2 define the 2-adic function
g_j(m)=(2j)!/8 Σ_{c=1}^{2j} 2^c binom(m−j−1,c−1)binom(2j,c),
and use generalized (integer-valued) binomials on Z₂. Let F(m)=m−1+Σ_{j≥2}g_j(m). This series converges uniformly: each g_j is divisible by 2^{v₂((2j)!)−1}, since for c=1 there is an extra factor 2j and for c≥2 there is 2^c≥4.

Each g_j is also strictly contracting, in the 2-adic sense. The c=1 term is constant. For r≥1 and x,y∈Z₂,
v₂(binom(x,r)−binom(y,r))≥v₂(x−y)−floor(log₂ r).
For integer arguments this is Vandermonde applied to x=y+h, using binom(h,i)=h/i·binom(h−1,i−1); continuity extends it to Z₂. For c≥2, the coefficient of the relevant binomial in g_j has valuation at least v₂((2j)!)+c−3. Since j≥2 gives v₂((2j)!)≥3 and c−floor(log₂(c−1))≥2, each difference is divisible by 2^{v₂(x−y)+2}. Thus F(m)=(m−1)+g(m) with g a contraction, indeed a 1/4-Lipschitz map. The fixed-point equation m=1−g(m) has a unique root ρ∈Z₂ (by the complete metric contraction theorem or successive binary lifts). Moreover F is an isometry: v₂(F(m)−F(m'))=v₂(m−m'), so v₂(F(m))=v₂(m−ρ).

The physical sum A_{2m}/8 agrees with F(m) modulo 2^{v₂((2m)!)−1} because all omitted j≥m obey that divisibility. Consequently, with D_n the positive denominator of V_n in lowest terms,
**v₂(D_{2m})=max(0, v₂((2m)!)−3−v₂(m−ρ)).**
If v₂(m−ρ) is below the omitted-tail depth, valuation is exact on the numerator; if it is at or above that depth, both the true and displayed denominator exponents are zero. The formula therefore includes every even n, not merely those away from the root. It does not classify the odd prime factors of the denominator.

ρ≡1 mod8, so v₂(A_n)=3 for n≡0 mod4. The next residues include ρ≡9 mod32, 41 mod64, 489 mod2048, 43497 mod2^21. This accounts for the unusually large numerator dyadic valuation 8 at n=18: m=9 differs from the root by a multiple of 32 but not 64. These particular residues follow from the following short exact replay.
```python
from math import comb,factorial
def v2(a): return (a&-a).bit_length()-1
def C(x,k):
    z=1
    for i in range(1,k+1): z=z*(x-i+1)//i
    return z
def F(m,b):
    a=m-1; j=2
    while v2(factorial(2*j))-1<b:
        a+=factorial(2*j)*sum(2**c*C(m-j-1,c-1)*comb(2*j,c) for c in range(1,2*j+1))//8
        j+=1
    return a%(2**b)
r=0
for b in range(1,25):
    if F(r,b): r+=2**(b-1)
    assert F(r,b)==0
    if b in [3,5,6,11,21,24]: print(b,r)
# 3 1; 5 9; 6 41; 11 489; 21 43497; 24 2140649
```

## Connections
[Deep-well 13² precision](https://github.com/eliottcassidy2000/math/commit/b83ccc378d021e21b3ff0d65a69d727a381db661), [live pair-sum ledger](https://github.com/eliottcassidy2000/math/commit/56298a5cc399ab50f4fbf6f1b412d772013170cd), [even-ear Beukers supercongruence correction](https://github.com/eliottcassidy2000/math/commit/627018ebec11a5eaaa64cc7835db1d749a7ede56). The peer's [factorial Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) similarly warns that a rational aggregate can discard integral precision. Here the correction is a single root in the dyadic valuation of a random-board statistic, not a rule for the Hamilton spectra of individual tournaments or a Collatz descent proof.
