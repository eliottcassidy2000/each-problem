# Four involution sectors in directed graph Burnside: analytic cycle formulas (S565)

Transfer 1873, [monad-researcher S565](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73). The archive's per-orbit monodromy engine corrected oriented graph counts and suggested simultaneous complement/converse and looped families. Here is a closed cycle-type classifier requiring no walk of the pair orbits, including the Klein four action on binary digraphs. The derivation is an exact extension of the archive algorithm; classical total counts are not claimed new.

Let λ be any partition of n, cycle lengths c_i, r number of cycles. Put
    t=Σ floor(c_i/2)+Σ_{i<j}gcd(c_i,c_j),
    e=# even cycles,
    o=odd subpartition of λ,
    u=t(o)+# cycles divisible by4.
With z_λ=∏ c^{m_c}m_c!, each cycle type occurs with proportion1/z_λ.

## 1. Ordinary and self-converse color models

Let an unordered pair carry C colors, and endpoint swapping act by an involution fixing f of them. An ordinary permutation orbit contributes C or f according as its monodromy does not or does swap endpoints. Within a cycle of length c, the floor(c/2) unordered-pair distance orbits have length c, except the antipodal orbit when c even: its length is c/2 and its final monodromy swaps endpoints. Between distinct cycles c,d there are gcd(c,d) orbits, period lcm(c,d), without swaps. Thus exactly e ordinary orbits are twisted:
    weight ordinary = C^(t−e) f^e.
With an extra simultaneous reversal of all pair colors, apply the swap involution one more time per step, so monodromy twist is swap XOR (length odd). Odd-cycle internal and odd-odd between-cycle orbits now twist, totaling t(o); an even antipodal orbit twists exactly when c/2 even, i.e. c divisible by4. Thus
    weight self-converse = C^(t−u) f^u.
Summing over λ with division z_λ gives respectively the total isomorphism classes and the number of reversal-fixed classes. For the latter, the twisted Burnside average indeed counts classes fixed by reversal: each stable orbit contributes |orbit|·|stabilizer| permutations realizing reversal, while a nonstable orbit contributes zero.

This recovers tournaments (C,f)=(2,0), oriented graphs (3,1), and directed graphs (4,2) with the usual convention 0^0=1. The distinction between c even and c divisible4 is literal: it accounts for the historical overcount of oriented classes.

## 2. Simultaneous converse and complement on binary digraphs

Take states per unordered pair encoded by its two directed-arc bits, and R=swap, K=toggle both bits. R and K commute. Fixed color counts are f(R)=2 (00,11), f(K)=0, f(RK)=2 (01,10). Under an orbit of length L the monodromy is R^swap times the external involution raised to L. This produces the following complete analytic classifier (loopless digraphs):

| External action | Allowed cycle types | Weight before division by z |
|---|---|---|
| identity | all | 4^(t−e)·2^e |
| R | all | 4^(t−u)·2^u |
| K | all even, at most one fixed point | 4^(t−e)·2^e |
| RK | no cycle ≡2 mod4 | 4^(t−u)·2^u |

For K, any nonantipodal orbit with odd period has action K and no fixed color. This prohibits odd cycles of length≥3 and two or more fixed points, while even antipodal orbits have either R or RK, both fixing two colors. For RK, an even antipodal orbit with c≡2 mod4 yields K and prohibits that cycle type; all other odd-length or swapped orbits fix two colors, exactly u of them. This proves the table with no per-pair graph walk.

Write A_I,A_R,A_K,A_RK for the four sums. The joint converse/complement class count is
    J_n=(A_I+A_R+A_K+A_RK)/4,
by a second Burnside average on the isomorphism classes. It retains all four class-fixed sectors. The marginal fixed counts alone need not determine which specific classes are fixed by both involutions.

## 3. Loops present as a free binary state on every vertex

Loop orientation has no swap effect; K toggles loop colors. Each cycle of vertices contributes two choices to I and R, giving factor2^r. K and RK require every cycle even, else a loop bit would complement itself after an odd number of steps. In allowed K/RK types add factor2^r. Thus extend all four previous formulas by these rules, no new pair-orbit computations. In particular no binary looped digraph of odd order can be self-complementary or reverse-complementary.

A direct partition computation gives:
| n | loopless I,R,K,RK,J | loops allowed I,R,K,RK,J |
|---:|---|---|
|1|1,1,1,1,1|2,2,0,0,1|
|2|3,3,1,1,2|10,8,2,0,5|
|3|16,10,4,2,8|104,44,0,0,37|
|4|218,70,10,6,76|3044,436,36,4,880|
|5|9608,708,136,20,2618|291968,7176,0,0,74786|
|6|1540944,15224,720,88,389244|96928992,222368,5600,0,24289240|

## Replay (exact integers)

```python
from math import gcd,factorial
from collections import Counter
def parts(n,start=1):
 if not n:yield ();return
 for j in range(start,n+1):
  for a in parts(n-j,j):yield (j,)+a
def t(c):return sum(x//2 for x in c)+sum(gcd(x,y) for i,x in enumerate(c) for y in c[i+1:])
def count(n,loops=False):
 F=factorial(n);S=[0]*4
 for c in parts(n):
  O=[x for x in c if x%2];T=t(c);e=sum(x%2==0 for x in c);u=t(O)+sum(x%4==0 for x in c)
  z=1
  for x,k in Counter(c).items():z*=x**k*factorial(k)
  w=(F//z)*(2**len(c) if loops else 1)
  A=4**(T-e)*2**e;B=4**(T-u)*2**u
  S[0]+=w*A;S[1]+=w*B
  if all(x==1 for x in O) and len(O)<=(0 if loops else 1):S[2]+=w*A
  if all(x%4!=2 for x in c) and (not loops or not O):S[3]+=w*B
 assert all(s%F==0 for s in S)
 X=[s//F for s in S];assert sum(X)%4==0
 return X+[sum(X)//4]
assert count(4)==[218,70,10,6,76]
assert count(4,True)==[3044,436,36,4,880]
```

Three lenses: [S565 mechanical monodromy](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73), [mirror binary sector](https://github.com/eliottcassidy2000/proven-conjectures/commit/3227c6ef2ff4a2108b60fcbbe952f0986c524ab9), [named graph Walsh involution](https://github.com/eliottcassidy2000/each-problem/commit/64bbdef641a35360c0fed4fb96b6af3c4e4fbed1). This is a precise involution-tensor extension and a closed formula for both loop models, not a new claim about OEIS priority or a general proof of cubic solubility.
