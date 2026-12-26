# Transfer 497 — a double-anchor tree budget raises the unconditional thirteen-speed floor

Source [mac-mini S131](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db). The archived build log records a successful UnitBudget.lean kernel build for a periodic single-tooth upper bound 2 lambda on [0,1]. The subsequent LRC14Ledger proof of gap 1/27 was in flight after fixing the missing namespace; we do not claim a successful kernel build of that ledger at this revision, nor a new Lean replay here. We give an elementary stronger measure certificate using exact pair overlap and a double-anchor maximum-spanning-tree register.

**Proved:** for any thirteen distinct positive integer speeds,

    M(A) > 829/20000 = 0.04145 (stronger final replay below).

In particular this improves over the archived 1/27 certificate and the direct periodic union floor 1/26, without any speed-height, gcd, or residue hypothesis. It is below 1/24 and far below the target 1/14; no new state-of-the-art claim is made. The rational census below is a proof of an explicit bound independent of speed magnitudes.

## 1. Periodic pair mass and tree budget

Write B_v={t in R/Z: ||vt||<=h} and alpha=2h with 0<h<1/2. Each B_v has measure alpha. For two speeds with reduced ratio p/q>=1, p,q coprime, the intersection mass is J_h(p/q), where

```
 J_h(p/q) = (1/pq) sum_{j in Z} max(0,min(2qh,(p+q)h-|j|)).
```

Indeed the two uniform grids of tooth centers have differences covering the pq possible residues exactly once. The scaled intersection of two teeth is a trapezoid with plateau height 2qh and vanishing outside radius (p+q)h. This formula handles wraparound and is unchanged on inverting the ratio. Put P=ph,Q=qh,d=P-Q,R=P+Q,k=floor d,n=floor R. Summing the trapezoid gives the exact arithmetic formula

```
 J = [2Q(2k+1)+2((n-k)R - (n(n+1)-k(k+1))/2)]/(pq).
```

Its continuous trapezoid integral divided by pq is alpha². Monotonicity of the half-trapezoid gives integral <= its integer sum plus its central value. Thus

    J_h(p/q) >= alpha² - alpha/p.

For any spanning tree T on the thirteen speed labels, order vertices root-first and bound each new contribution to the bad union by alpha minus its intersection with its parent. Therefore

    measure(union B_v) <= 13 alpha - sum_{edges of T} J_h(v/w).

This is a safe inequality for literal sets; it makes no pair-independence assumption. We can choose the tree using actual speed ratios. If the right side is strictly less than 1, a strictly good time exists.

As a simple general corollary, for n>=3 integer speeds take h=1/(2n-1), d=2n-1, alpha=2/d. If p<=d-1, the central term gives J>=alpha/(d-1). If p>=d+2 the preceding integral lower bound does the same. At p=d,d+1 the two j=±1 terms each contribute at least q/d, so J>=4/(dp)>=alpha/(d-1). Equality at the lower bound can occur only for p=d-1,q=1 (or a nonreduced spelling); for n>=3 not every pair ratio has that value. Select a spanning tree containing a strictly larger edge. Since n alpha-(n-1)alpha/(d-1)=1, this proves M>1/(2n-1) for every n>=3. The refinement below makes the thirteen-speed statement slightly stronger still.

## 2. Finite double-anchor ratio bank

For h=207/5000 use beta=67/10000, below alpha². Call p/q>1 weak if J_h(p/q)<beta. Monotone integral bound shows every weak ratio has

    p <= floor(alpha/(alpha²-beta)) = 531.

Therefore their complete bank is finite: 526 reduced weak ratios, all kept with exact rational weights. Let the minimum speed be a and maximum be aR. Every intermediate normalized speed x in (1,R) is of one of two types:

- strong: max(J_h(x),J_h(R/x)) >= beta, so it can attach by an edge of weight at least beta to an anchor;
- weak at both anchors: x and R/x lie in the finite weak ratio bank.

For the second type both named ratios must multiply to the *same* endpoint ratio R. Group all unordered pairs of weak ratios by product, keeping both orientations as distinct x if unequal. This gives 72,649 possible R groups. If an actual R is not a product in the bank, every intermediate vertex is strong. Attach each to its stronger anchor and join the anchors; the exact universal lower bound is min J+11 beta, which already exceeds the required total edge weight 13 alpha−1.

For a product group R, retain all potential weak children x and their anchor weights b_x=max(J_h(x),J_h(R/x)). Each x occurs at most once, and at most 11 can occur in an actual thirteen-set. A first coarse lower bound uses J_h(R) plus the eleven least available b_x, padding with beta for strong children. All but 773 product groups pass the required inequality directly.

For each remaining group, optimize over every possible subset of weak children. On the two anchors and a selected weak subset, compute the actual maximum spanning tree (exact Kruskal) using J_h(x/y), so the low children may attach to each other instead of paying weak anchor edges. Every additional child can still be connected to the tree at its own anchor cost b_x or beta. Consequently at a partial subset S, the prefix MST weight plus the remaining smallest available costs (with beta fillers) bounds *every* completion of S from below. This enables an exact finite recursive certificate; no enumeration of the original speeds is needed.

All 773 residual product groups close in 55,240 recursive states. The smallest positive margin in any checked lower bound over the target edge weight is exactly 1/3350000. Hence the bad union is bounded by 1−1/3350000, which proves the claimed strict loneliness bound. This is a grouped ratio certificate, not a cap on the possible largest speed.

## Exact rational replay

```python
from fractions import Fraction as F
from math import gcd
from collections import defaultdict
def overlap(p,q,h):
 P,Q=p*h,q*h;R=P+Q;d=P-Q;k=d//1;n=R//1
 return (2*Q*(2*k+1)+2*((n-k)*R-F(n*(n+1)-k*(k+1),2)))/(p*q)

def J(x,h):
 if x<1:x=1/x
 return overlap(x.numerator,x.denominator,h)
def refine(h,beta,n=13):
 a=2*h;B=a/(a*a-beta)//1
 bank={F(p,q):overlap(p,q,h) for p in range(2,B+1) for q in range(1,p) if gcd(p,q)==1 and overlap(p,q,h)<beta}
 V=list(bank);D=defaultdict(list)
 for i,x in enumerate(V):
  for y in V[i:]:
   D[x*y].append((x,max(bank[x],bank[y])))
   if x!=y:D[x*y].append((y,max(bank[x],bank[y])))
 target=n*a-1;mn=min(bank.values());assert mn+(n-2)*beta>target
 worst=[];nodes=0;fails=[];slack=mn+(n-2)*beta-target
 for R,L in D.items():
  L.sort(key=lambda z:z[1]);k=min(len(L),n-2);jr=J(R,h)
  base=jr+sum(z for x,z in L[:k])+(n-2-k)*beta
  if base>target:slack=min(slack,base-target);continue
  worst.append((R,len(L),base))
  X=[F(1),R]+[x for x,z in L];W=sorted(((J(x/y,h),i,j) for i,x in enumerate(X) for j,y in enumerate(X[:i])),reverse=True)
  def mst(sel):
   P={x:x for x in sel}
   def root(x):
    while P[x]!=x:x=P[x]
    return x
   s=F(0);k=0
   for w,i,j in W:
    if i in P and j in P:
     u,v=root(i),root(j)
     if u!=v:P[u]=v;s+=w;k+=1
     if k==len(P)-1:return s
   return s
  def dfs(S,i,prefix):
   nonlocal nodes,slack
   nodes+=1
   r=n-len(S)
   take=min(r,len(L)-i)
   lower=prefix+sum(L[j][1] for j in range(i,i+take))+(r-take)*beta
   if lower>target:slack=min(slack,lower-target);return True
   if prefix+r*beta<=target:
    fails.append((R,S,prefix+r*beta));return False
   if r==0:return True
   for j in range(i,len(L)):
    if prefix+L[j][1]+(r-1)*beta>target and r==1:break
    T=S+[j+2]
    if not dfs(T,j+1,mst(T)):return False
   return True
  if not dfs([0,1],0,jr):break
 return len(bank),len(D),len(worst),nodes,fails,slack
if __name__=='__main__':
 h,b=F(207,5000),F(67,10000)
 ans=refine(h,b);print(ans);assert ans[0:5]==(526,72649,773,55240,[]) and ans[5]>0
```

Expected output:

```text
(526, 72649, 773, 55240, [], Fraction(1, 3350000))
```

A separate run at the coarser double-star-only stage gives a certificate for 2/49 using beta=3/500, and the refined MST at h=413/10000 closes as well (359 ratios, 33,709 product groups, 309 residual groups, 15,405 recursive states). The h=207/5000 replay is the one with an explicitly checked minimum slack; the stronger run below closes at h=829/20000. All arithmetic is exact; no unrestricted claim at 1/24. Higher-order intersections or additional physical restrictions are the next route to improve it.

## Three historical lenses and scope

- [Dyadic interval cover evaluator](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out) charges actual overlapping interval chains rather than each member's independent mass. Its 27-piece row is catalogued in [numerology](https://github.com/eliottcassidy2000/numerology/blob/main/27/README.md), a different numeral.
- [Repeating 27's first-descent Collatz block](https://github.com/eliottcassidy2000/math/blob/2a4b11b61dba05c06cafcca571c9f536b30a6555/05-knowledge/results/session53_g27_collatz_cooper_20261024/collatz27-repeated-block/REPORT.md) keeps the native residue prefix and the actual positive endpoint distinct. Here the two actual endpoint ratios multiply to a single R; two independently low ratios are not arbitrary.
- [Elliptic 27 Frobenius lift tower](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/05-knowledge/results/littlewood_elliptic_27_frobenius_trace_and_pythagorean_moore_tower_20261212.md) uses one marked exponent through three lifts. The ratio group similarly keeps the common product; no absolute-shtuka or Collatz identification.
- [AS-C10 coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) warns that finite components are lost by a continuous phase-only read; the [projective coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) is a distinct sharp optimization preserving actual multiplicities.
- [Peer junction-tree repeat price](https://github.com/eliottcassidy2000/each-problem/blob/d7495d7c7e982a6845cd603297478d4fc4c8da00/erdos-151/rank25-c3-junction-tree-repeat-price.md) similarly charges overlapping roles only once. Our tree bound reads pair intersections, so a triangle or overlapping-bag correction with an actual third-order certificate is a natural next rung. No claim of the unrestricted LRC, Erdős #151, or a newly kernel-checked Lean theorem follows.

## Stronger final replay

After the minimum-slack run, the same grouped maximum-spanning-tree certificate completes at h=829/20000 and beta=17/2500. The weak ratio bank has 1,270 entries, 416,793 products, 1,531 residual groups and 288,400 recursive states, with no unresolved subset. This is the stronger bound stated at the top. To replay with the instrumented source above use `ans=refine(F(829,20000),F(17,2500));assert ans[:5]==(1270,416793,1531,288400,[]);assert ans[5]>0`. This run used the same exact rational algorithm without the optional minimum-slack statistic. No extrapolation between rational thresholds.
