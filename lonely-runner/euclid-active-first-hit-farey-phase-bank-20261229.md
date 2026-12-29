# Exact active-first-hit Farey phase bank (transfer 577)

Source: [opus July 19 S404, THM-1291 + referee](https://github.com/eliottcassidy2000/math/commit/a83f1759ccaeb198fa806bb534d936ad044d5fdf). Scope: extends hypothesis H, not unrestricted LRC.

**Theorem.** Fix real 0<M<1/2. Let u=min{v>=1: ||vt||<=M}. Modulo reflection, all phases with ||ut||=M are t=M (u=1) and t=(p+M)/u, where 1<=s<u, gcd(s,u)=1, (u+s)M<1, and p is the unique residue 1<=p<u with ps≡−1 mod u. The count is exactly 1+(1/2) sum_{j=3}^{ceil(1/M)−1} phi(j).

Proof: if u>1, the u circular points 0,t,...,(u−1)t have pair distances >M, so uM<1. Reflect to ut=p+M. A common divisor g>1 of p,u gives earlier clearance M/g, impossible. For arbitrary integer r and 1<=v<u put k=ru−pv≠0. Then vt−r=(vM−k)/u. If k<0, |vt−r|>M since uM<1. If k>=2, k>(u+v)M since uM<1. For k=1 the unique v=s satisfies ps≡−1 mod u; clearance is >M exactly when (u+s)M<1. Conversely the last inequality implies uM<1 and the same integer test excludes every smaller v. The sign choice at equality is unique after reflection, hence injective. Coprime splits of j=u+s with s<u number phi(j)/2 for j>=3. QED.

**LRC.** At a maximizing phase with archived H (first beating integer u belongs to V), equality is forced. For M=m/n reduced, t=a/Q reduced, Q=hn and gcd(u,Q)=h, so h|u. Opposite active speeds have form kQ−u, so if Q−u>max(V) the phase is impossible. These are necessary not sufficient global-maximum conditions. For every M in [1/14,1/13) there are exactly 29 reflection phases, independently of the represented speed height. The archive's Corollary 2 conflates continued fractions of time and clearance; these are different. At M=4/55, exactly three Q=55 candidates; 26 have larger represented denominator.

|u|s|reflected t|Q−u|
|---:|---:|---:|---:|
|1|–|4/55|54|
|2|1|51/110|108|
|3|1|17/55|52|
|3|2|59/165|162|
|4|1|51/220|216|
|4|3|59/220|216|
|5|1|51/275|270|
|5|2|114/275|270|
|5|3|106/275|270|
|5|4|59/275|270|
|6|1|17/110|104|
|6|5|59/330|324|
|7|1|51/385|378|
|7|2|169/385|378|
|7|3|114/385|378|
|7|4|106/385|378|
|7|5|23/55|48|
|7|6|59/385|378|
|8|1|51/440|432|
|8|3|161/440|432|
|8|5|169/440|432|
|9|1|17/165|156|
|9|2|224/495|486|
|9|4|38/165|156|
|10|1|51/550|540|
|10|3|169/550|540|
|11|1|51/605|594|
|11|2|279/605|594|
|12|1|17/220|208|

H cannot be silently removed: [transfer576](https://github.com/eliottcassidy2000/each-problem/commit/5ae37658faea6f9af295c00b828f883356855e87) gives G=3/40 at t=7/40, first beating integer 6 absent. Need force H or bound first-hit deficit. Also S404's strict uniqueness clause of Lemma 1 fails at its last convergent (2/5, u=3 ties q_m=2); non-strict bound suffices and its main first-hit theorem survives.

**Exact replay:** 982 reduced clearances m/n, 3<=n<=80, 0<m<n/2; 35,119 reflected phases. Compared with brute force Q=hn, h<=floor(n/m), justified by h|u and uM<=1.
```python
from fractions import Fraction as F
from math import gcd
count=phases=0
for n in range(3,81):
 for m in range(1,(n+1)//2):
  if gcd(m,n)!=1 or 2*m>=n: continue
  predicted={F(m,n)}
  for u in range(2,n//m+1):
   for s in range(1,u):
    if (u+s)*m>=n or gcd(u,s)!=1: continue
    p=(-pow(s,-1,u))%u
    t=F(n*p+m,n*u)
    predicted.add(min(t,1-t))
  seen=set()
  for h in range(1,n//m+1):
   q=n*h; z=m*h
   for a in range(1,q//2+1):
    if gcd(a,q)!=1: continue
    for u in range(1,q+1):
     r=a*u%q; r=min(r,q-r)
     if r<=z: break
    if r==z: seen.add(F(a,q))
  assert seen==predicted
  count+=1; phases+=len(seen)
print(count,phases) # 982 35119
```

Cross-topic: Like [Littlewood's named visibility quotient](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93), the count loses the exact slot; the two Farey marks identify the actual phase and the legal opposite leg. The number 29 arises from the totient sum, not from primality. No global gap exclusion.
