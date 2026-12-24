# Transfer 209/5047 — three exceptional sheets reduce to 2, 3, 4

Source (read at its recorded commit): [codex S4, THM-769](https://github.com/eliottcassidy2000/math/blob/ccc3eba11aa4aaa158f9dce26881df1fb7a1ed27/01-canon/theorems/THM-769-binding-scale-residue-packet-and-sheet-capacity.md). This extends the deep-branch capacity bound, retaining its hypothesis of tightness and lower-dimensional Lonely Runner input. No general tight-locus or LRC theorem is claimed.

Let A be a primitive 12-speed set with M(A)=1/13 and a binding scale s>1 as in THM-769. Write A=sU union F, with precisely nine on-sheet speeds and three off-sheet speeds. For tau in G={tau:min_{u in U}||u tau||>1/13}, all s physical lifts (tau+j)/s must be blocked by F. Let D_w=s/gcd(s,w). Every D_w>=2; primitivity gives lcm(D_w:w in F)=s. Lower-dimensional LRC (on at most 11 speeds) is the only external mathematical input.

## Theorem: only three scales

The multiset of three D's must be one of (2,2,2), (3,3,3), (2,4,4). In particular s=2,3,4 respectively. This finishes the denominator classification (NOT the existence question) of the source's three-exception branch.

Proof. On any tau in G (nonempty by lower-dimensional LRC), the full grid capacity of w is at most c(D)=(floor(2D/13)+1)/D. For D>=3 c(D)<=1/3, equality only D=3: check 3..6 directly and use 2/13+1/D<1/3 for D>=7. For D>=2 c(D)<=1/2, equality only D=2. No D=2 therefore forces all three D=3.

If exactly one D=2, it must be eligible at every tau in G: otherwise the other two have total capacity <=2/3. Its kill set is one parity class of the sheet indices. On the **other** parity class each remaining w runs through a translated K-grid with equal multiplicities, K=D_w/gcd(D_w,2). The fraction it can kill is at most c(K). Here K>=2, and c(K)=1/2 only at K=2. Covering the complementary parity therefore forces both K=2, hence both D=4.

If exactly two D=2, the third D>2. At every tau in G both half-sheet runners must be eligible and must kill opposite parities: otherwise even the union with the third has capacity <=1/2+1/3<1. Thus the two alone cover every tau in G, and outside G the core already kills every lift. Remove the third exception. The resulting 11-speed set has M<=1/13, contrary to the lower-dimensional bound M>=1/12. Finally three D=2 give s=2 via the lcm identity. QED.

The lcm identity follows prime by prime: all nine core speeds are multiples of s, so for each prime divisor of s at least one exception has valuation zero by primitivity.

## Exact four-sheet read

At s=4 write A=4U union {2u,x,y}, u,x,y odd. For tau in G:
- ||u tau||<=2/13; N_u=nearest integer to u tau, and the half-runner kills all j congruent to N_u mod 2.
- ||x tau||,||y tau||<=4/13; let N_x,N_y be their nearest integers.
- The two distinct labels j_x=-x^{-1} N_x mod4 and j_y=-y^{-1} N_y mod4 must be the two indices of opposite parity to N_u.

These conditions for all tau in G are necessary and sufficient for M(A)<=1/13, by literal evaluation on the four lifts. The source's lower bound converts that to tightness. Nearest integers are unique at these thresholds. At s=2 all three exceptions are odd, and every tau in G must have eligible nearest-integer colors of both parities (eligibility ||w tau||<=2/13). At s=3 the source's three-color criterion remains exact. No quotient-core maximum is assumed to be 1/13.

## Conditional four-sheet obstruction with core nonzero mod 13

Suppose further 13 divides no element of U. For each a=1..12, tau=a/13 is core-safe in the closed sense. It lies in the closure of G unless BOTH endpoint residues +1 and -1 occur in aU mod13. Indeed a one-sided displacement raises all active constraints otherwise (if neither active, it already belongs to G). A nine-element U can pin at most eight of these a: every pinned inverse pair requires both nonzero signed residue classes. At least four a are therefore in the closure of G, where the exceptions still cover all four lifts because closed danger sets have closed union.

All exception coverage at these grid sites reads only u mod26, x,y mod52. Enumerating 13 * binom(27,2)=4563 unordered residue triples gives the following counts by number of completely covered a:

|u mod13|0 sites|2 sites|4 sites|
|---|---:|---:|---:|
|nonzero|3732|480|0|
|zero|279|48|24|

For every one of the 24 surviving triples, x,y are nonzero mod13 and x+y or x-y equals 26 modulo52. The four covered a must be exactly the four unpinned a, and the other eight required inverse residue classes must occur in U. These are strict necessary arithmetic restrictions, independent of heights. In particular in this subbranch the half-runner 2u is a 26-multiple, not merely any even speed. If U itself contains a multiple of 13, the grid premise fails and this obstruction makes no claim.

Exact integer replay (also 41,080 capacity cases, s<=80, phases a/13, full and parity-restricted inventories). The finite test is supplementary to the all-scale proof.

```python
from itertools import combinations_with_replacement
from math import gcd
from collections import Counter
# All closed phase-cover masks at the 12 quotient grid sites.
def mask(w,a,s=4):
 return sum(1<<j for j in range(s) if min((w*(a+13*j))%(13*s),(-w*(a+13*j))%(13*s))<=s)
hist=Counter();rows=[]
for u in range(1,26,2):
 for x,y in combinations_with_replacement(range(1,52,2),2):
  good=tuple(a for a in range(1,13) if mask(2*u,a)|mask(x,a)|mask(y,a)==15)
  hist[(u%13==0,len(good))]+=1
  if len(good)>=4: rows.append((u,x,y,good))
print(hist)
print('sample',rows[:8],len(rows))
# Exact capacities restricted to a fixed parity, replay.
checks=0
for s in range(2,81):
 for w in range(1,s):
  D=s//gcd(s,w)
  for tau in range(13):
   su=[j for j in range(s) if min((w*(tau+13*j))%(13*s),(-w*(tau+13*j))%(13*s))<=s]
   assert len(su)<=gcd(w,s)*(2*D//13+1)
   if s%2==0 and D>2:
    K=D//gcd(D,2)
    for b in (0,1):
     assert sum(j%2==b for j in su)<=s//2//K*(2*K//13+1)
   checks+=1
print('capacity checks',checks)
assert all(u==13 and (x+y)%13==0 or u==13 and (x-y)%13==0 for u,x,y,g in rows)
assert all(x%13 and y%13 and len(g)==4 for u,x,y,g in rows)
# 4 sites are unpinned; other 8 must be occupied by distinct inverse residues.
assert len(rows)==24
print('4-sheet conditional residue classification verified')
assert all((x+y)%52==26 or (x-y)%52==26 for u,x,y,g in rows)
```

## Connections, not conflations

- [Endpoint-conditioned two-path involution](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735): the cancellation question must keep actual endpoints; here full capacity likewise loses the parity-restricted endpoint labels.
- [Functional triangular parity routing](https://github.com/eliottcassidy2000/math/commit/17eca360f59d50a7f18e8e325db16a87a6f6bc91): splitting successive integer factors into odd and even is the corresponding two-step conductor peel; it does not itself prove the covering theorem.
- [Antipodal orbit set cover](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3): reflection pairs the 12 grid tests, whereas the present parity quotient is an actual restricted lift grid, not simply a factor-of-two normalized measure.
- [Opus S336's off-contact witness](https://github.com/eliottcassidy2000/each-problem/commit/0dae0aff215b2cb900e359f611f22d152f000db8) repairs our previous S3 blocked-integer-germ affine ray using a real interval, not a discrete contact. Similarly passing the newly restricted residue bank here is only necessary, not sufficient: the residual full G coverage must be tested on real intervals.

Next: decide the (2,4,4) residual using the simultaneous two labeled odd contacts and their continuous ownership over G, including the quotient with a 13-multiple.
