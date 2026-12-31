# Physical minimum-seed compiler: independent all-height replay through sixteen negative-rail blocks

This complements, rather than supersedes, the stronger [Lagrange ranked-height, 45-block classification](https://github.com/eliottcassidy2000/each-problem/commit/bc3d634e7127d161cca2e6de8f833f34eab9ca3d). The novelty is a small direct physical seed bank instead of enumerating block words or verifying every start through 2^36. This independently classifies the ≤16-long-valuation regime using only 2,202,361 as the largest candidate start. No claim on unrestricted cycles or divergence.

For the notation and exact transfer see [two-sided wedge cylinders](https://github.com/eliottcassidy2000/each-problem/commit/84e5284e869ec5cd4b8054cebc19ffac8826218e). If a nontrivial cycle contains k blocks with total m odd steps and L exponents, put α=log₂3 and S_k=Σ_{j<k}α^j. At ANY block start x, set z=log₂(x−1). The block recurrence gives z' < αz−b<αz, and r≤z. Thus m≤S_k z for each start, yielding the fixed-k exponential height bound x−1≥2^(m/S_k). Conversely the exact telescoped multiplier gives

    0<Λ=m log3−L log2<Σ_i 1/(x_i−1)≤k/(x_min−1)
    and Λ≤k log(9/8)<k/8.

Since D/A=(3^m−2^L)/3^m<Λ, the *upper* constraint is
    x_min < 1+k/Λ < 1+k A/D.
The cycle minimum occurs at a block start, because all exponent-one steps strictly increase x>1. This removes every combinatorial enumeration of r and b compositions: once m,L are bounded, check only actual odd minimum seeds at or below this small upper cap, skipping multiples of 3. Follow the accelerated map until returning to the seed, falling below it, exceeding k long valuations, or reaching the maximum remaining odd length. If the first return occurs after a primitive period, its repeats are the only other return words. This is exact deterministic arithmetic.

## All-height cutoff

For any fixed k with S an integer ≥S_k, the exponential bound gives Λ<k·2^(−m/S). The standard explicit real Matveev inequality on 1−2^L/3^m (nonzero, rational algebraic numbers 2 and 3, degree 1, coefficient height bound 2m) gives log Λ>−7·10^8(1+log(2m)); see [Matveev's explicit theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314) and the [explicit real version, Theorem 3](https://link.springer.com/content/pdf/10.1007/s40590-021-00312-8.pdf#page=5). The constant 1.4·30^5·2^4.5·log2·log3 <7·10^8. For the tested k≤16, S≤2710. At m=10^16 the two bounds contradict by direct coarse inequalities log2>.69, log(2m)<40, log k<4; the upper bound decreases faster thereafter (derivative comparison). This is an all-height reduction, not a bounded numerical claim.

Choose T=eS with integer e so that 2Tk·2^(−e)<log2. For m≥T, monotonicity of m·2^(−m/S) ensures Legendre's condition |α−L/m|<1/(2m²), hence the reduced L/m is a continued-fraction convergent p/q lying below α. Exact rational interval computation checks all convergents through 10^16 (first beyond: 206745572560704147/130441933147714940). For each below convergent, λ_q=q log3−p log2 > k·2^(−floor(max(T,q)/S)), with a conservative cap at exponent 140. A multiple of the convergent has Λ≥λ_q and m≥max(T,q); hence impossible. All arithmetic in the finite screening code below uses outward rational bounds. No floating point gap comparisons.

For m<T, let a=floor(mα). The exact Λ<k/8 implies L≥a−k (a conservative range), and L≥m+k. Use the lower enclosure for Λ to filter with the coarser k·2^(−floor(m/S)) and the k/8 bound and safely cap x_min. A further coarse feasibility test uses x_min≥1+2^(m/S), hence x_min>2^floor(m/S). Replay ALL minimum seeds up to the maximum of the pairwise caps. A cycle of exactly k blocks must return within the largest surviving m. The six output fields below are k, S, T, surviving pairs, largest m, largest seed; the other two are counts of seeds and accelerated steps.

## Runnable independent certificate

```python
from fractions import Fraction as F
from math import ceil
def log_bounds(p,N=100):
 z=F(p-1,p+1);s=2*sum((z**(2*j+1)/(2*j+1) for j in range(N)),F(0));return s,s+2*z**(2*N+1)/((2*N+1)*(1-z*z))
l2,u2=log_bounds(2);l3,u3=log_bounds(3)
# fixed-point outward rounded rational bounds
Q=10**70
lo2=int(l2*Q); hi2=ceil(u2*Q)
lo3=int(l3*Q); hi3=ceil(u3*Q)
alpha_lo=F(lo3,hi2);alpha_hi=F(hi3,lo2)
M=10**16
p0,p1,q0,q1=0,1,1,0;cf=[]
low,high=alpha_lo,alpha_hi
while True:
 a=low.numerator//low.denominator; assert a==high.numerator//high.denominator
 p=a*p1+p0;q=a*q1+q0
 if q>=M:break
 gap=q*lo3-p*hi2
 assert gap>0 or q*hi3-p*lo2<0
 if gap>0:cf.append((p,q,gap))
 p0,p1,q0,q1=p1,p,q1,q
 low,high=1/(high-a),1/(low-a)
print('next CF',p,q,'lower count',len(cf),flush=True)
def T(x):
 y=3*x-1;a=(y&-y).bit_length()-1;return y>>a,a
for k in range(1,17):
 S=ceil(sum(alpha_hi**j for j in range(k)))
 # certify Matveev M upper by ln2/S * M > ln(2k) + 7e8*(1+ln(2M)) using elementary coarse 0.69, ln(2M)<40, ln(2k)<4
 assert M*69 > 100*S*(4+700000000*41)
 # choose first integer multiple of S with rigorous CF exclusion
 e=20
 while (any(gap*2**min(140,max(e,q//S))<=k*Q for _,q,gap in cf) or 2*e*S*k*Q>=lo2*2**e):e+=1
 T0=e*S
 # Legendre for m>=T0; m*2^(-m/S) decreasing for m>S/ln2
 assert 2*T0*k*Q < lo2*2**e
 cand=[]
 for m in range(k,T0):
  a=m*lo3//hi2
  assert a==m*hi3//lo2
  # Λ<k/8 excludes L smaller than a-k (coarse)
  for L in range(max(m+k,a-k),a+1):
   gap=m*lo3-L*hi2
   assert gap>0
   if 8*gap>=k*Q or (gap<<(m//S))>=k*Q:continue
   H=1+k*Q//gap
   if H<=1<<(m//S):continue
   cand.append((m,L,H))
 maxH=max((c[2] for c in cand),default=0);maxm=max((c[0] for c in cand),default=0)
 cset={(m,L) for m,L,H in cand}
 # least vertex of a cycle occurs at block start: an exponent-one odd edge increases.
 hits=[];steps=0;seeds=0
 for x in range(3,maxH+1,2):
  if x%3==0:continue
  seeds+=1;y=x;L=0;b=0
  for m in range(1,maxm+1):
   y,a=T(y);L+=a;b+=a>1;steps+=1
   if y<x or b>k:break
   if y==x:
    if b and k%b==0:
     r=k//b
     if (m*r,L*r) in cset:hits.append((x,m,L,b,r))
    break
 print('k',k,'S',S,'cutoff',T0,'pairs',len(cand),'maxm',maxm,'maxH',maxH,'seeds',seeds,'steps',steps,'hits',hits,flush=True)
```

Actual results (all assertions enabled):

| k | S | T | pairs | max m | max seed | tested seeds | odd steps |
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|1|20|1|2|9|2|3|
|2|3|60|4|12|148|48|129|
|3|6|120|16|53|1437|478|1446|
|4|10|200|32|77|1916|638|1982|
|5|16|320|64|159|2395|798|2513|
|6|26|520|131|224|2874|957|3074|
|7|42|840|249|665|160352|53450|178711|
|8|67|1340|462|718|183259|61086|206277|
|9|107|2140|841|1383|206167|68722|233708|
|10|170|3400|1502|2660|229074|76357|261220|
|11|270|5400|2643|3990|251981|83993|288955|
|12|428|8560|4587|5985|274889|91629|316498|
|13|680|13600|7916|9975|297796|99264|343796|
|14|1078|21560|13543|18261|549893|183297|636261|
|15|1709|35889|23042|31867|2064713|688237|2389422|
|16|2710|59620|39009|48133|2202361|734120|2552848|

For every one of these k the first-return minimum 5 occurs (primitive m=2,L=3,k=1), repeated k times. For even k the first-return minimum 17 also occurs (primitive m=7,L=11,k=2), repeated k/2 times. There are no other hits. Fixed point 1 is direct. This provides an independent restricted proof, not a claim of priority or improvement on the already reported 45-block bound.

A future useful target is improving Lagrange's high-k height envelope rather than rerunning a huge carry join. Three structural lenses: [named local return displacement](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [finite height gap](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). An upper bound on the actual minimum seed pays for all unobserved continuations at once.
