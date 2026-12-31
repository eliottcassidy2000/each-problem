# Six disjoint witness products at eight million: a new depth-177 cone escapes the optimized +13 bank

The [eight-million 14-guard bank plus 37](https://github.com/eliottcassidy2000/each-problem/commit/96d5ceecc40f24b4d271d05407b79afca61c9337) had a depth-218 witness blocked by 13 or 43; the earlier [depth198](https://github.com/eliottcassidy2000/each-problem/commit/d80ec83f9885ae4bcd1fd7a02d417fd41b0511a1) witness shared 43 and 197 with that cone. Adding 13 to the optimized bank nevertheless leaves an entirely different depth177 witness, at right index 5354211. Its five shifted positions factor as:

- 5354060: 92510797 → 92510809 = 107 × 864587
- 5354065: 92510893 → 92510881 = 223 × 337 × 1231
- 5354066: 92510939 → 92510927 = 1549 × 59723
- 5354067: 92510963 → 92510947 = 937 × 98731
- 5354074: 92511239 → 92511227 = 6569 × 14083

The modified half gaps, indexed from 3:
- 5354060: 9→15
- 5354061: 15→9
- 5354065: 15→9
- 5354067: 12→10
- 5354068: 90→98
- 5354074: 23→17
- 5354075: 19→25

These are balanced clustered changes. All endpoint and residue tests are exact, max row174=3 and apex at depth177=2. Least detecting prime of this witness is 107. Neither adding 13 nor 43 suffices to eliminate this new tape (indeed neither divides any changed position).

Exact local certificate:
```python
from math import isqrt,prod,gcd
from itertools import combinations
x=[12,2,3,7,2,6,15,13,20,10,2,7,2,31,2,6,4,3,5,15,19,35,1,2,45,1,9,15,3,14,1,15,23,12,90,3,10,2,7,3,23,19,2,31,14,4,2,9,6,7,2,6,19,6,27,12,6,5,3,6,6,12,15,7,5,4,14,3,4,6,2,16,24,11,10,5,9,22,5,1,5,3,15,10,17,7,11,1,14,9,6,16,11,15,18,4,11,9,15,3,3,21,9,6,24,15,10,5,12,19,5,1,35,3,21,1,2,12,4,5,1,3,2,3,6,6,6,19,8,16,2,24,9,4,17,6,7,5,7,11,3,22,2,6,1,15,3,2,3,3,4,14,4,3,17,13,3,14,1,6,35,15,6,12,1,15,2,19,5,18,55,5,28,9,11,13,5,6]
G=[3,5,7,11,13,17,23,29,31,37,47,53,83,131,401,463,479,827]
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
p=92510239
for g in x:
 assert prime(p) and prime(p+2*g)
 assert not any(prime(q) for q in range(p+2,p+2*g,2))
 p+=2*g
assert p==92513921
y=[12,2,3,7,2,6,15,13,20,10,2,7,2,31,2,6,4,3,5,15,19,35,1,2,45,1,15,9,3,14,1,9,23,10,98,3,10,2,7,3,17,25,2,31,14,4,2,9,6,7,2,6,19,6,27,12,6,5,3,6,6,12,15,7,5,4,14,3,4,6,2,16,24,11,10,5,9,22,5,1,5,3,15,10,17,7,11,1,14,9,6,16,11,15,18,4,11,9,15,3,3,21,9,6,24,15,10,5,12,19,5,1,35,3,21,1,2,12,4,5,1,3,2,3,6,6,6,19,8,16,2,24,9,4,17,6,7,5,7,11,3,22,2,6,1,15,3,2,3,3,4,14,4,3,17,13,3,14,1,6,35,15,6,12,1,15,2,19,5,18,55,5,28,9,11,13,5,6]
assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
assert sum(x)==sum(y)
p=q=92510239;changed=[]
for u,v in zip(x,y):
 p+=2*u;q+=2*v
 assert all(q%g for g in G)
 if p!=q:changed.append(q)
assert p==q==92513921
def row(v,k):
 for _ in range(k):v=[abs(a-b) for a,b in zip(v,v[1:])]
 return v
assert row(y,177)==[2] and max(row(y,174))==3
P=[prod(v) for v in [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227]]]
assert all(gcd(a,b)==1 for a,b in combinations(P,2))
```

For the lower-bound argument we alter the selected witnesses from Hardy's [17-tape attachment](https://app.slack.com/archives/C0CR5PHT4LR/p1798742458599789): use numbers 1,7,8 instead of 1,7,11. All three retain a nonbinary entry at row174 (max 2,6,6, independently verified in the preceding [sixteen-guard note](https://github.com/eliottcassidy2000/each-problem/commit/d80ec83f9885ae4bcd1fd7a02d417fd41b0511a1)'s extension check). Number8 and number11 share 479, but the new depth177 witness shares 223 with number11, and no prime with number8. Hence selecting 8 instead allows adding the depth177 witness to the pairwise-coprime bank alongside the old depth200 and depth198 witnesses. The resulting SIX witnesses require at least SIX arbitrary additional primes to force binary row174 at eight million. This is a lower bound only; other possible witnesses and better guard choices remain open.

The full +13 and +43 optimized-bank scans are separately in progress. The new witness does not establish the final worst-case depth of either bank. Neither exact finite witness nor its exclusion proves the infinite conjecture.
