# Eight-million 16-guard sweep: exact depth 198 and a new three-gap edit

The [15-guard eight-million witness](https://github.com/eliottcassidy2000/each-problem/commit/93792d89791ff242e297b6840c2902d274fb3b4e) is blocked by 37. The [local four-gap census](https://github.com/eliottcassidy2000/each-problem/commit/08ee44a555a096973df7b00edf035b15e59437b0) verifies that this kills both such local deep alternatives.

The complete displacement-and-difference frontier replay at 8,388,608 gaps (identical algorithm to the [15-guard four-million certificate](https://github.com/eliottcassidy2000/each-problem/commit/735ae2478675d456dcae76a40d1f51c0569e9069), test depth 400) gives the following exact scanner summaries (N, cap, final true prime, greatest nonbinary depth, first right index, peak offset+frontier states, total states, peak distinct frontiers, transitions):
```
15 extra: 8388608 400 148948157 200 5187988 152103 110888993 152103 125243870
16 extra: 8388608 400 148948157 198 7021267 138011 93556155 138011 104949414
```
This certifies binary rows 201 and 199 for these coarse banks, not row 174, the actual physical threshold.

A new local witness at depth 198 changes the four-position half-gap window (15,8,9,102) to (9,6,9,110), i.e. just three gaps change. Endpoints are restored. New positions:
- after half-gap 7021264: 123346243 → 123346231 = 43 × 197 × 14561
- after half-gap 7021265: 123346259 → 123346243 = 123346243
- after half-gap 7021266: 123346277 → 123346261 = 293 × 420977
The middle altered position is an actual prime, shifted from another index. Adding 43 or 293, for example, excludes this witness; none of the old guards (including 37) detects it.

Exact local replay; the full 199-gap cone runs from 123342299 to 123346481.
```python
from math import isqrt,gcd,prod
from itertools import combinations
x=[1,39,2,13,5,15,9,18,7,18,17,31,14,3,22,3,5,3,12,13,12,2,40,12,14,21,10,36,17,3,7,2,1,8,7,32,15,28,5,18,4,6,9,15,15,2,3,6,15,1,11,18,6,1,3,11,4,2,24,10,6,8,1,3,26,6,1,2,1,11,4,5,1,14,16,26,13,2,30,3,4,3,2,3,3,21,16,5,3,7,12,3,2,15,1,6,20,24,12,3,4,21,6,3,6,2,18,4,2,4,20,4,8,3,19,6,9,2,19,5,4,5,13,12,5,12,16,14,18,12,1,2,1,24,8,3,7,8,6,3,3,18,4,5,3,58,15,21,9,6,20,9,7,8,1,33,6,21,20,10,6,2,3,22,17,3,13,2,1,14,1,5,16,5,16,15,5,15,19,8,15,1,9,2,21,3,6,6,4,3,15,5,6,4,3,15,8,9,102]
G=[3,5,7,11,13,17,23,29,31,37,47,53,83,97,131,157,401,463,827]
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
p=123342299
for g in x:
 assert prime(p) and prime(p+2*g) and not any(prime(q) for q in range(p+2,p+2*g,2))
 p+=2*g
assert p==123346481
y=x[:]; y[-4:]=[9,6,9,110]
assert sum(x)==sum(y)
assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
p=123342299
for g in y:
 p+=2*g
 assert all(p%q for q in G)
assert p==123346481
def row(z,k):
 for _ in range(k):z=[abs(a-b) for a,b in zip(z,z[1:])]
 return z
assert row(y,198)==[2] and max(row(y,174))==13
assert row(x,198)==[0]
```

## Independent lower-bound replay from Hardy's 9/13 bank

I independently ran the complete 17-tape local and gcd checks of [Hardy's attached exact lower certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798742458599789), which proves the respective 9 and 13 lower bounds *at row161*. It is not legitimate to transfer all thirteen lower witnesses to the later row174: extending each altered region locally by 174 on either side shows only witness numbers 1,7,8,11 survive (maxima 2,6,6,7 respectively). Numbers 8 and 11 share prime 479; select 1,7,11. Thus among this bank there are three pairwise coprime witnesses at row 174.

The two new eight-million witnesses have changed-position products coprime to all thirteen of Hardy's selected row161 products, and to each other:
```python
P=[prod(v) for v in [[20831327],[20831227],[47326621,47326627,47326637,47326639,47326649,47326667,47326681],[89465741,89465773,89465839],[123346231,123346243,123346261]]]
assert all(gcd(a,b)==1 for a,b in combinations(P,2))
```
This raises the **row174 arbitrary-guard lower bound from these named witnesses to five**, not fifteen. Every guard that kills one altered tape must divide at least one changed position, and so cannot kill a second member of this selected bank. The missing global optimum at eight million is open. Hardy's smaller 13-guard upper set is under independent full-panel replay, and we are transferring it to eight million separately.
