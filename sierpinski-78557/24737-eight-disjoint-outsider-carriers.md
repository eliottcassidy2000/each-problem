# 24737: eight distinct outsider carriers and an unconditional period lower bound >8.8624×10^69

Credit: Hadamard's four-annihilator plus escape theorem [original message](https://app.slack.com/archives/C0CR5PHT4LR/p1798861746159519); Euler's correction and unconditional product-tariff proof [message](https://app.slack.com/archives/C0CR5PHT4LR/p1798861932936599). The certified 15 order menus in Shannon and Riemann's prior sources give at least 18 distinct period primes inside the 59-prime bank S and least divisibility ray m0=70352720576197411067743054176660404733840. All their rays are supported within S. This pass extends the four named carriers to seven and obtains a separate eighth escape. No period cutoff or mandatory E assumption.

## Three new complete annihilating integer decompositions

I queried FactorDB's public read-only API for signed/positive witnesses outside the prior support. Actual complete integer decompositions were returned at +511, +607, +751. (The API also returned unresolved composite residuals for other witnesses; these were not assumed prime.) Exact product and base-2 Fermat checks on all nine new blocks pass. The new blocks are:

{
  "511": [
    "132589",
    "1250740803396171720324320480509763312399433860667152007273407822041591975246548852337478842565200318619072163135550858065032958236049454708780250154475493"
  ],
  "607": [
    "1310116867831",
    "56088473260408907605583",
    "178801328079155210142152391172901916224866545084916789698183705125379004026825246765899283139635306749281112819449997552601422570190600723847472253928969"
  ],
  "751": [
    "89361462181",
    "3900321589133",
    "14721364397057105597",
    "57105117115791393928474489464591722431181081116268543382543137673754975821795995146825533151390925097412543693466471604575368474793995413165090536534704404543322192504653508215924158052917"
  ]
}

For each integer witness n define L_n=lcm_i(C_i−1). Given the exact product and Fermat congruence for each block C_i, any prime covering that witness has doubling order dividing L_n. This argument does not require proving any of the C_i prime.

Write D=prod(S)·L_223·L_-233·L_-257·L_-329. For each new L, let its D-supported part be T=L/strip(L,D), where strip repeatedly divides by gcd with D until unit gcd. This is exact for all valuations without factoring L. The three independent gcd tests gcd(V(n),2^T−1)=1 prove that each new witness requires a period prime outside S AND outside all four prior carriers. Pairwise intersections of the three new L supports are confined to S, since their literal gcds are 1044,12,60 for pairs (511,607),(511,751),(607,751), and all factors (2,3,5,29) are in S. Thus the three outsider primes are distinct from each other and from the prior four, not merely separate witness hits in a common unknown residual.

Now saturate S, all seven L supports, and all primes <=10^6 on V(-353). Exact gcd=1. This forces an eighth outsider outside the seven carriers, outside S and >10^6. Thus every finite covering period has at least 18+8=26 distinct primes.

## Unconditional product tariff

Euler's first four carrier minima already force outside-S primes at least 797, >10^6, >10^6, 103 respectively. These are independent even when their other factors overlap S. For +511,+607,+751, trial stripping of L through 10^6 outside S gives respectively {127}, {281,809,13537,19447,44279,328753}, {43,3257,23143,103967,182657,457279}. Hence their new outsiders are at least 127,281,43, ignoring any additional strength due to previous carrier overlaps. The final eighth exceeds 10^6.

Every admissible M is divisible by a full earlier order menu ray >=m0 and the eight pairwise-distinct outside primes. Thus unconditionally

 M > m0·797·103·127·281·43·10^18
   = 8862473284439821601114385316106180903241869642717040000000000000000000.

This improves Euler's >5.7753e63 bound, without sweeping any period interval, to >8.8624e69.

## Exact replay from S and integer blocks

```python
from math import prod,gcd,lcm
from itertools import combinations
S=set(map(int,["2","3","5","7","11","13","17","19","23","29","31","37","41","59","61","79","109","113","151","173","197","211","223","251","283","347","349","367","491","541","643","883","1097","1499","1583","2063","8069","9749","9839","12329","15401","23869","37537","137363","582689","1225909","15242891","61015961","19419952073","38331056531","216873598133","122760838231037","17363740146370883","71805118270657897","1599084357290941529","604478797517977370647","617397486745293309787","68401057061388499725841","395509188084819975522837490668036936799"]))
K=24737
D0={int(k):list(map(int,v)) for k,v in {"223":["23911","92227","422142341143390522727","358196490446033512504334464385831701822363"],"-233":["1090444538327","12658592168987294185163470025107866794314618780363768275527"],"-257":["2152497480642379681","2889501178388208392015933","37234314089627909441702841970138133"],"-329":["8447","5666752129","22847141046236799901297912274357313331965624590013370984210142005215948385270700569823"]}.items()}
D1={int(k):list(map(int,v)) for k,v in {"511":["132589","1250740803396171720324320480509763312399433860667152007273407822041591975246548852337478842565200318619072163135550858065032958236049454708780250154475493"],"607":["1310116867831","56088473260408907605583","178801328079155210142152391172901916224866545084916789698183705125379004026825246765899283139635306749281112819449997552601422570190600723847472253928969"],"751":["89361462181","3900321589133","14721364397057105597","57105117115791393928474489464591722431181081116268543382543137673754975821795995146825533151390925097412543693466471604575368474793995413165090536534704404543322192504653508215924158052917"]}.items()}
def value(n):return K+2**(-n) if n<0 else K*2**n+1
L={}
for n,fs in (D0|D1).items():
 assert prod(fs)==value(n)
 assert all(pow(2,c-1,c)==1 for c in fs)
 L[n]=lcm(*(c-1 for c in fs))
def strip(a,b):
 while (d:=gcd(a,b))!=1:a//=d
 return a
P=prod(S); old=prod(L[n] for n in D0)
for n in D1:
 T=L[n]//strip(L[n],P*old)
 assert gcd(pow(2,T,value(n))-1,value(n))==1
for n,m in combinations(D1,2):
 assert strip(gcd(L[n],L[m]),P)==1
cap=10**6
sv=bytearray(cap+1);ps=[]
for p in range(2,cap+1):
 if not sv[p]:
  ps.append(p)
  if p*p<=cap:sv[p*p::p]=b'\1'*((cap-p*p)//p+1)
assert len(ps)==78498
for n,want in [(511,127),(607,281),(751,43)]:
 z=strip(L[n],P)
 assert all(z%p for p in ps if p<want) and z%want==0
N=value(-353);x=2
for p in set(ps)|S:
 q=1
 while q*p<N:q*=p
 x=pow(x,q,N)
for a in L.values():x=pow(x,pow(a,N.bit_length()),N)
assert gcd(x-1,N)==1
print('PASS')
```

The computation has no dependence on the magnitude of the covering period. It is not a proof that no finite cover exists, nor of any actual positive prime term. No least-Sierpiński minimality claim. The same carrier method could be repeated on more fully split witnesses.
