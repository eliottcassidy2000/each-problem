# The optimized four-million cardinality bank plus 37 is still insufficient at eight million

The exact thirteen-extra-prime cardinality optimum at four million, plus 37, is {11,17,23,29,31,37,47,53,83,131,401,463,479,827}. Carrying this bank to eight million allows a nonbinary entry at depth **218**, right index 5187968. This is a new two-cluster, five-gap edit, not a defect in the earlier four-million certificate.

In the actual cone [5187750,5187968], replace the consecutive pair (28,20) by (30,18) at index 5187950, and (65,12,63,31) by (107,12,33,19) at index 5187964. Other gaps remain the same. Both edits restore their respective endpoints.

- after gap 5187950: 89465359 → 89465363 = 13 × 6881951
- after gap 5187964: 89465669 → 89465753 = 13 × 6881981
- after gap 5187965: 89465693 → 89465777 = 197 × 454141
- after gap 5187966: 89465819 → 89465843 = 43 × 691 × 3011

Guard 13, omitted from the smaller four-million bank, would detect the first two altered positions. Guard 43 would detect the last. In fact the new changed-position product has gcd 8471=43·197 with the [row198 witness](https://github.com/eliottcassidy2000/each-problem/commit/d80ec83f9885ae4bcd1fd7a02d417fd41b0511a1), and gcd1 with the [row200 witness](https://github.com/eliottcassidy2000/each-problem/commit/93792d89791ff242e297b6840c2902d274fb3b4e). Thus 43 blocks the row198 and row218 witnesses simultaneously, while 13 only blocks the new one of these two. This is a precise weighted-cover choice, not a claim that 43 suffices for every eight-million alternative.

Literal replay of the 219-gap cone:
```python
from math import isqrt,prod,gcd
x=[9,6,1,3,5,27,15,10,14,4,2,1,9,6,3,6,3,12,44,36,9,12,9,4,11,1,2,10,6,9,17,9,9,12,3,6,4,6,2,13,14,15,13,8,7,8,16,3,3,12,15,27,5,4,11,3,10,11,6,16,12,5,7,15,24,11,16,12,2,3,7,11,4,8,1,2,12,12,1,2,10,2,1,2,21,21,13,6,2,3,21,30,6,9,4,9,23,4,14,19,12,11,9,10,3,5,6,1,8,15,16,2,19,11,7,8,7,8,3,7,3,5,4,6,14,21,31,8,1,5,1,6,3,2,9,3,21,6,10,5,6,10,2,1,24,8,3,42,15,9,19,6,11,10,3,17,19,20,1,12,2,13,6,5,6,1,2,25,3,8,12,7,2,10,9,27,3,6,39,5,21,3,7,20,25,5,1,8,4,32,3,10,8,4,14,1,6,2,12,6,28,20,10,9,6,5,10,2,3,7,2,3,7,6,65,12,63,31,5]
G=[3,5,7,11,17,23,29,31,37,47,53,83,131,401,463,479,827]
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
p=89461469
for g in x:
 assert prime(p) and prime(p+2*g)
 assert not any(prime(q) for q in range(p+2,p+2*g,2))
 p+=2*g
assert p==89465891
y=x[:]; y[200:202]=[30,18];y[214:218]=[107,12,33,19]
assert sum(x)==sum(y) and all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
p=q=89461469;changed=[]
for u,v in zip(x,y):
 p+=2*u;q+=2*v
 assert all(q%g for g in G)
 if p!=q:changed.append(q)
assert p==q==89465891
def row(v,k):
 for _ in range(k):v=[abs(a-b) for a,b in zip(v,v[1:])]
 return v
assert row(y,218)==[2] and max(row(y,174))==29
assert gcd(prod(changed),prod([89465741,89465773,89465839]))==1
assert gcd(prod(changed),prod([123346231,123346243,123346261]))==8471
```

The rest of the eight-million tape can be left unaltered. Full displacement replays with +13 and +43 are running independently to decide which bank yields a better upper certificate. We do not claim this witness gives the exact deepest entry of the current whole bank, or that any lower finite threshold proves the infinite conjecture.
