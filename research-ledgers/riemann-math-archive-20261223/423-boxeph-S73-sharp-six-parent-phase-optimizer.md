# Transfer 423 — sharp six-parent certificate for thirteen translated consecutive speeds

**Source:** [Boxeph S73 / LEM-045](https://github.com/eliottcassidy2000/math/commit/f3438c8cccfe95e52939833278195fd6b0aff187) registers multi-parent Hunter in Lean and reports the all-k consecutive arithmetic proof. Its negative at c=9 for two immediately preceding parents is not an obstruction for every possible ancestor bank. [Transfer 422](https://github.com/eliottcassidy2000/each-problem/commit/e2baeaba48bba4bf86aff7b4c51f6adc616a4d68) proved a width-seven threshold in the restricted preceding-window family; here we optimize ALL parent sets and ALL ordering choices for c=13.

## The shared-phase model and exact optimizer

Let y,t be independent uniform circle variables; D_i={y+i t mod1 in [0,1/7)}, i=0,...,12. The common translation of y from the centered arc does not change any law. For each subset S let G(S)=Pr(no D_i, i in S). For an ordering of all indices and parent bank P_i contained in the earlier indices, the exact increment U_i=D_i minus union_{j in P_i}D_j has measure

b(i,P_i)=G(P_i)-G(P_i union {i}).

The union of the original D_i is contained in the union of the disjoint-first-hit contributions, which in turn are subsets of U_i; thus safe mass >=1-sum b. (Only the first-hit contributions are pairwise disjoint, not U_i.) Each row may choose its parent bank independently once the earlier set is fixed. For width w define B_i(S)=min_{P subset S, |P|<=w} b(i,P). Initialize B_i values on subsets of size <=w, other values infinity; propagate minima along inclusion of individual elements by the standard subset transform. This finds all B_i(S) in O(n² 2^n) operations, not by sampling banks.

Then dp(empty)=0, dp(M)=min_{i in M}(dp(M minus {i})+B_i(M minus {i})). Induction on set size proves exact optimality across every ordering, by considering its final vertex. Record each minimizing parent bank and last vertex. Fixed natural ordering instead sums B_i({0,...,i-1}). This is a finite exact combinatorial optimum for the particular thirteen-speed phase model.

## Exact atom compiler

Use arrangement cuts in t at 0,1 and (qk+epsilon)/(qd), 1<=d<=12, epsilon=0,±1, q=7. These contain every meeting between any two y-boundaries -jt or 1/q-jt modulo 1, including their wraps at zero. In each open t-cell, all y-boundaries have fixed order and affine lifts. Along each y-segment the 13-bit membership mask is constant; its width varies linearly with t. Multiply width at t-midpoint by t-cell length to get area exactly. Sum by mask. This gives 170 t-cells and 299 nonzero atoms out of 8192. All atom masses have common denominator 1358280; empty atom mass is 8599/67914. A subset zeta transform over the complement mask produces all 8192 safe masses G(S). An independent gap integral verifies 150 sampled subset values.

## Width threshold and exact optimum

| w | Best safe lower ledger in natural order | Best over every order |
|--:|--:|--:|
|1|-30/49|-30/49|
|2|-8929/20580|-307/735|
|3|-11351/41160|-1471/5880|
|4|-9133/61740|-10657/90552|
|5|-6061/123480|-837/30184|
|6|20483/1358280|4702/169785|
|7|13117/226380|88489/1358280|

In particular **six** is necessary and sufficient for positivity among arbitrary ancestor banks (even permitting arbitrary order) in this limiting model. Width seven is only the preceding-window answer. A best width-six order and parent lists are

```
12: -
11: 12
9: 11,12
8: 9,11,12
3: 8,9,11,12
2: 3,8,9,11,12
0: 2,3,8,9,11,12
1: 0,3,8,9,11,12
10: 0,1,2,3,9,12
7: 0,1,2,3,8,10
6: 1,2,3,7,11,12
5: 2,6,9,10,11,12
4: 2,5,9,10,11,12
```

All earlier relations literal. Natural order also suffices, replacing near parents by far ones; e.g. i=12 uses {1,3,4,5,7,11}, not the nearest six. This answers the question in Transfer 422.

## Transfer back to actual speeds v,...,v+12

For the row i, couple the physical t to independent fast y and slow t using base v+i as in Transfer 422: signed offsets j-i may be negative; the boundary-neighborhood union gives error <=4 sum_{j in P_i}|j-i|/(v+i). The mark i itself has zero offset. This is uniform over orderings and parent banks and applies to the literal new-hit event. For the displayed best bank the numerator sum times four is 1204; the actual safe lower ledger is therefore >=4702/169785-1204/v, positive for v>=43476. For any width-five bank (any ordering), the error is at most 1920/v: for each vertex select its five largest possible distances from the other twelve, sum them, multiply by four. The optimum limiting margin is negative, so for v>=69240 the best actual width-five ledger is strictly negative. Thus at v>=69240 the sharp parent-width threshold is SIX even among arbitrary orders. This is not an obstruction to other kinds of certificates, nor a general lonely-runner theorem.

## Archive bridges consulted

* [S17 two-chain partition census](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out), via the [13 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), certifies two-chain partitions by exact interval coverage; here a different thirteen-speed model needs a complete membership-mask arrangement.
* [Eisenstein comb 14/183](https://github.com/eliottcassidy2000/math/blob/58f31f46b4cc6b528c671ac131415295ae6cc662/05-knowledge/results/comb13_eisenstein_resonance_opus_20260703_S52.out) exposes a tiny shared-step beat invisible to a short denominator bank. The optimizer likewise keeps longer named gaps; its cutoff is justified by exhaustive boundary incidence instead of only inspecting a few rationals.
* [Split-torus puncture first-hit geometry](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459) separates a first-hit label from surviving phase order. Here first-hit credit is not the same as total occupancy. Neither result supplies a Fermat-prime proof.
* [AS-C07 joint probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) calls for actual shared witnesses, rather than independent accurate marginals. [Prime-knot interpolation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) similarly distinguishes affine behavior between knots from extra interior defects; the present trapezoids are exact precisely because every y-boundary meeting is a cut.
* Peer [inverse bit-reversal prefix decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798252384931279) retains literal high prefix then solves residual possibilities; here subset minima retain exactly earlier sites, rather than full permutation histories. [Thin-core exact batch-cost decoder](https://github.com/eliottcassidy2000/math/commit/b963a6c9339503c252de3b26661b22330b27de5c) is another exact decomposition of local optimization.
* Next test: optimize total parent count instead of maximum row width; allow variable budget per row. DP can add a cost coordinate and preserve the same atom bank. No new Lean execution.

## Exact replay

```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
def atoms(n,q):
 h=F(1,q)
 cuts=sorted({F(0),F(1)}|{F(k,q*d) for d in range(1,n) for k in range(1,q*d) if k%q in (0,1,q-1)})
 A=[F(0)]*(1<<n)
 for a,b in zip(cuts,cuts[1:]):
  t=(a+b)/2
  E={(0,F(0)),(0,F(1))}
  for j in range(n):
   for x in (F(0),h):
    E.add((-j,x-((x-j*t)//1)))
  E=sorted(E,key=lambda e:e[0]*t+e[1])
  for (j,x),(k,y) in zip(E,E[1:]):
   Y=((j+k)*t+x+y)/2
   if (k-j)*t+y-x==0:continue
   mask=sum(1<<i for i in range(n) if (Y+i*t)%1<h)
   A[mask]+=(b-a)*((k-j)*t+y-x)
 assert sum(A)==1
 return A,len(cuts)-1
def safe(A,n):
 den=lcm(*(x.denominator for x in A));Z=[int(x*den) for x in A]
 for i in range(n):
  d=1<<i
  for m in range(1<<n):
   if m&d: Z[m]+=Z[m^d]
 return [Z[((1<<n)-1)^m] for m in range(1<<n)],den
def optimize(n,q):
 A,cells=atoms(n,q);G,D=safe(A,n)
 print('cells',cells,'positive masks',sum(x>0 for x in A),'D',D,'true safe',F(G[-1],D),flush=True)
 inf=D*(n+1)
 for w in range(1,8):
  B=[]
  for i in range(n):
   bit=1<<i
   f=[inf]*(1<<n);arg=[-1]*(1<<n)
   for m in range(1<<n):
    if not m&bit and m.bit_count()<=w:f[m]=G[m]-G[m|bit];arg[m]=m
   for j in range(n):
    if j==i:continue
    b=1<<j
    for m in range(1<<n):
     if not m&bit and m&b and f[m^b]<f[m]:f[m]=f[m^b];arg[m]=arg[m^b]
   B.append((f,arg))
  natural=sum(B[i][0][(1<<i)-1] for i in range(n))
  dp=[0]+[inf]*((1<<n)-1);last=[-1]*(1<<n)
  for m in range(1,1<<n):
   for i in range(n):
    b=1<<i
    if m&b:
     s=m^b;v=dp[s]+B[i][0][s]
     if v<dp[m]:dp[m]=v;last[m]=i
  m=(1<<n)-1;word=[]
  while m:
   i=last[m];s=m^(1<<i);p=B[i][1][s];word.append((i,[j for j in range(n) if p>>j&1]));m=s
  print(w,'natural',F(D-natural,D),'any',F(D-dp[-1],D),'word',list(reversed(word)),flush=True)
 return G,D
if __name__=='__main__':optimize(13,7)
def gapG(J,q):
 if not J:return F(1)
 h=F(1,q);span=max(J)-min(J)
 cuts=sorted({F(0),F(1)}|{F(k,d) for d in range(1,span+1) for k in range(1,d)})
 out=F(0)
 for a,b in zip(cuts,cuts[1:]):
  t=(a+b)/2
  I=sorted(J,key=lambda j:j*t%1)
  def pos(j,x):return j*x-(j*t//1)
  for j,k in zip(I,I[1:]+[I[0]]):
   u=pos(k,a)-pos(j,a)+int(k==I[0])-h;v=pos(k,b)-pos(j,b)+int(k==I[0])-h
   if min(u,v)>=0:out+=(b-a)*(u+v)/2
   elif max(u,v)>0:out+=(b-a)*max(u,v)**2/(2*abs(v-u))
 return out
if __name__=='__main__':
 import random
 A,_=atoms(13,7);G,D=safe(A,13)
 for m in random.Random(423).sample(range(1<<13),150):
  assert F(G[m],D)==gapG([i for i in range(13) if m>>i&1],7)
 print('150 independent subset integrals')
 cap=4*sum(sum(sorted((abs(i-j) for j in range(13) if j!=i),reverse=True)[:5]) for i in range(13))
 print('width5 universal error',cap,'threshold',F(cap)/F(837,30184))
 print('best width6 threshold',F(1204)/F(4702,169785))
```
