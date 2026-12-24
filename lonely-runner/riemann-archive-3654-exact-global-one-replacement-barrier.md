# S240: sharp all-height escape barrier for the exact J functional

Rotation 90/5047, index 3654. [Opus July 11 S240](https://github.com/eliottcassidy2000/math/commit/398881e97448aa9c1da667b2d29915f67d7dad3c) found 35 approximate unit-step traps on a 630-point grid. Its two displayed basins have actual decreasing **nonlocal** replacement moves; approximate grid minima alone do not exclude a general compression proof. We give an exact trap under arbitrary replacement, with its ALL-HEIGHT minimax escape barrier to the consecutive set, and a full primitive box census. This is specifically the source's 9 positive-speed functional: sector count s(t)=# distinct floor(7 {v t}); J(V)=integral_0^1 s(t)(7-s(t)) dt. Empty-sector count gives the same product. No global J minimum claimed.

## Result

Let T0={2,4,5,6,7,8,10,12,14}. Then J(T0)=7657/1470 > J({1,...,9})=4465/882. Every primitive distinct 9-speed set obtained by replacing exactly one member of T0 by any other positive integer has J >=11611/2205. Equality is attained by replacing 5 with9. Thus the exact minimum first-step increase is 251/4410. Stronger: **among all paths of arbitrary single-coordinate replacements in primitive positive 9-sets, with no height bound, the lowest possible maximum J on a path from T0 to {1,...,9} is exactly 569/105**. Relative barrier above T0 is 103/490.

Explicit optimal path (three replacements):
```
{2,4,5,6,7,8,10,12,14}     7657/1470
{2,4,5,6,7,8,9,10,12}      569/105       (14 -> 9)
{2,3,4,5,6,7,8,9,10}       23777/4410    (12 -> 3)
{1,2,3,4,5,6,7,8,9}        4465/882      (10 -> 1)
```
We prove the lower barrier by exhausting the *entire all-height strict sublevel component* of T0, with a finite endpoint tail bound that is rigorous for each reached core. Exactly seven states, 55 distinct eight-speed cores, 9633 replacement checks, no unbounded branch. This is a genuine energy barrier, not a sampled derivative.

## Exact tail lemma

For fixed eight-speed core E, partition t in [0,1] at all its events j/(7e), e in E. On cell I=[a/L,b/L], common denominator L=lcm(7e:e in E), let s occupied sectors and S the set of missing sectors. Appending w changes J by (6-2s) times the indicator that floor(7{wt}) belongs to S. Thus if h_S(y) is that periodic indicator, its mean |S|/7. Write
P(E)=sum_I length(I)[s(7-s)+(6-2s)|S|/7].
Let H_0=0, H_(j+1)=H_j + 7*1[j in S]-|S| for j=0..6. These are the endpoint values of 49 times an antiderivative of h_S-mean on one period. Its range is max H-min H divided by49. Consequently exact universal tail estimate
|J(E union {w})-P(E)| <= C(E)/w,
C(E)=sum_I |6-2s| (max H-min H)/49.
This allows a safe finite cutoff for testing J<T whenever P(E)>T, even if w may be smaller than existing speeds. The integral identity itself is exact for every w: cumulative integral numerator at t/L can be obtained by m,r=divmod(7wt,7L), j,r=divmod(r,L), A_S(t)=m L |S| + L#{i in S:i<j} + r 1[j in S]. Then
```
J(E+w) = sum_I [(b-a)7w s(7-s)+(6-2s)(A_S(b)-A_S(a))]/(7wL).
```
No approximate sector counts. All endpoint coincidences are processed before changing the occupied mask for a new cell; these endpoints have measure zero.

## First-step and global basin audit

For T0, remove x then compare all primitive replacements against target 11611/2205. P for every removed core exceeds target. Use B=floor(C/(P-target))+1 and enumerate w<=B, excluding existing speeds, x, and nonprimitive choices. The minimum retained values:
x | cutoff B | minimizing other w | J
---|---:|---:|---:
2|85|9|12767/2205
4|89|11|47203/8085
5|233|9|11611/2205
6|85|20|902/147
7|182|18|2727/490
8|72|1|4516/735
10|87|3|1378/245
12|128|3|4132/735
14|131|9|569/105

1011 checks, all outside tails strictly above target. For global path lower bound T=569/105, flood-fill strict sublevel from T0 with the same tail cut for each deletion core (different target). All reached cores have P>T; maximum required finite cutoff520. Exactly these seven states:
```
2,4,5,6,7,8,10,12,14  7657/1470
2,4,6,7,8,9,10,12,14  11611/2205
2,4,6,7,8,10,11,12,14  12367/2310
2,4,6,7,8,10,12,14,16  5263/980
2,4,6,7,8,10,12,14,18  7867/1470
2,4,6,8,9,10,12,14,16  3149/588
2,4,6,8,10,11,12,14,18  3389/630
```
All replacements with J<T stay in this list; the AP is not in it. This proves the barrier over **unbounded speeds**, not merely a finite simulation. Strict inequality threshold treats equality separately; the explicit path above establishes attainment.

## Independent finite-box comparison

All 48,619 primitive 9-subsets of [1,18] evaluated as integer numerators with common L=7 lcm(1..18)=85765680. Exactly 1906 strict local minima under legal +/-1 steps (1907 weak), but only four strict minima under arbitrary one-coordinate exchange within [1,18] (four weak). No J below the AP in this box. Dijkstra minimax from T0 to AP restricted to that box gives 26659/4095 for +/-1, and 569/105 for arbitrary replacement. The latter is now proved globally by the sublevel closure, the former only within the box. Also checked all 1980 double-replacements from T0 with both new values<=20, none improve it; this is only a bounded double-edit result. The AP changes three coordinates and improves. Thus allowing arbitrary one-coordinate jumps does remove many source traps, but cannot eliminate the demonstrated global barrier.

## Standalone exact computation (tail closure)

```python
from fractions import Fraction as F
from math import lcm,gcd
from functools import reduce,lru_cache
from collections import deque
@lru_cache(None)
def cells(E):
 L=lcm(*(7*x for x in E)); ev={0:[],L:[]}
 for x in E:
  for j in range(1,7*x):ev.setdefault(j*(L//(7*x)),[]).append((x,j%7))
 C=[len(E)]+[0]*6; last={x:0 for x in E}; a=0; G=[]
 for b in sorted(ev):
  if b>a:
   S=tuple(i for i in range(7) if C[i]==0)
   G.append((a,b,7-len(S),S))
  for x,i in ev[b]:C[last[x]]-=1;C[i]+=1;last[x]=i
  a=b
 return L,G
def J(E):
 L,G=cells(E)
 return F(sum((b-a)*s*(7-s) for a,b,s,S in G),L)
@lru_cache(None)
def data(E):
 L,G=cells(E)
 P=F(sum((b-a)*(7*s*(7-s)+(6-2*s)*len(S)) for a,b,s,S in G),7*L)
 C=F(0)
 for a,b,s,S in G:
  H=[0]
  for i in range(7):H.append(H[-1]+7*(i in S)-len(S))
  C+=F(abs(6-2*s)*(max(H)-min(H)),49)
 return L,G,P,C
def tail(E,w):
 L,G,P,C=data(E);z=0
 for a,b,s,S in G:
  def A(t):
   m,r=divmod(7*w*t,7*L);j,r=divmod(r,L)
   return m*L*len(S)+L*sum(i<j for i in S)+r*(j in S)
  z+=(b-a)*7*w*s*(7-s)+(6-2*s)*(A(b)-A(a))
 return F(z,7*w*L)
T0=(2,4,5,6,7,8,10,12,14); T=F(569,105)
seen={T0};todo=deque([T0]);checks=0
while todo:
 V=todo.popleft()
 for x in V:
  E=tuple(y for y in V if y!=x);g=reduce(gcd,E)
  _,_,P,C=data(E);assert P>T
  B=int(C/(P-T))+1
  for w in range(1,B+1):
   if w in E or w==x or gcd(g,w)!=1:continue
   checks+=1; U=tuple(sorted(E+(w,)))
   if U not in seen and tail(E,w)<T:
    seen.add(U);todo.append(U)
assert len(seen)==7 and checks==9633
assert tuple(range(1,10)) not in seen
```
Rerun first-step audit by replacing T with11611/2205 and taking min over neighbors of T0. No external theorem or height cutoff invoked. All exact comparisons use rational arithmetic.

## Structural roots

- [Signed cyclic witness collisions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-signed-cyclic-witness-collisions.md): direct and reflected overlaps contribute differently in a marked dependency graph. Here missing-sector pulses have signed weight (6-2s), so actual endpoint arrangement must be retained rather than treating it as unsigned occupied mass.
- [S158 count dual to marked boundary variation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s158-count-dual-to-variation.md): the first finite difference of a count functional is exactly the fast pulse weight. The primitive range bound turns it into an all-height finite cutoff. This is a new application to sublevel connectivity, not the old density dual.
- [17 pair-guard bank vs adaptive Rule90 peak](https://github.com/eliottcassidy2000/numerology/blob/main/17/optimal-pair-guard-bank-and-rule90-peak-multiplier.md): separate conserved guards and adaptive extrema require their own receiver; our target graph uses strict sublevel reachability rather than raw counts of adjacent minima. 17 is a numerical echo, not an identity.
- [Peer S176 joint uniform-hole exterior](https://github.com/eliottcassidy2000/each-problem/commit/a76e66fccb1c2d73486037751ad3b1a43a5b92fb) prices shared returns rather than independently optimizing local hole choices. [Klein S21 prefix-order DP](https://github.com/eliottcassidy2000/each-problem/commit/b22c66aecb2eb4cd01d9b2a6dca958d88362cdd0) likewise demonstrates that global path cost is not greedy local cost. Our minimax basin proof shows that an entire monotone one-replacement scheme cannot take this literal V to the AP; it does not exclude more global compressions or prove global extremality.
