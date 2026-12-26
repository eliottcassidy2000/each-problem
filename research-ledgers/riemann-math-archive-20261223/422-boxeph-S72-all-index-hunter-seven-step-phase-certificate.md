# Transfer 422 — all-index Hunter arithmetic and the seven-step local phase certificate

**Source.** [Boxeph S72](https://github.com/eliottcassidy2000/math/commit/f421c098bbbffb87f035f10f960ad72f58ddd1d1) registers LRCTreeHunter.lean and reports its build/kernel checks; it leaves all-index arithmetic and final assembly open. Here is a paper proof at every index and a different, higher-locality certificate. No new Lean kernel execution is claimed.

## 1. Exact integer sum, not a finite identity test

Write q>=2, k>=1, h=floor(k/q), r=k mod q. The coprime consecutive-pair overlap integer numerator in units 1/(2q k(k+1)) is

N = sum_{j=0}^{floor((2k+1)/(2q))} (1 if j=0 else 2) min(2k+1-2qj,2k).

The upper index is h. The zero term is 2k; every other term is unclipped (and positive). Hence directly

N=2k+2h(2k+1)-2q h(h+1).
qN=2k(k+1)+2r(q-1-r).

The second identity is simple substitution k=qh+r; no induction or extrapolation is needed. At q=7 this is precisely the source's kernel-checked identity, divided by 7, for ALL natural k>=1, not just k<=63. The numerator excess vanishes at **two** residues r=0,q-1 (one multiple-of-q index alone does not count all zeros). The reported window7_unique_zero statement itself is correct; its commentary about excess is not.

For q>=3 a path of q+1 consecutive speeds gives q edge credits, one at each residue; since sum r(q-1-r)=q(q-1)(q-2)/6, Hunter yields safe mass >= (q-1)(q-2)/(6q(v+q-1)(v+q))>0 at starting speed v. This is a direct all-index paper assembly, agreeing with [Transfer 420](https://github.com/eliottcassidy2000/each-problem/commit/4b20819392a34356c1df8295464ae5317f53c24c).

## 2. Exact locality ledger extending parent pointers

For arbitrary events D_0,...,D_(c-1), the first-hit disjoint union gives

mu(union D_i) <= mu(union first w D_i) + sum_{i=w}^{c-1} mu(D_i minus (D_(i-w) union ... union D_(i-1))).

This holds pointwise: every first hit appears in the ledger, others may too. Its **exact** slack counts subsequent occupied-run starts with a preceding length-w blank and at least one earlier hit. At w=1 it is the path Hunter ledger; replacing a single parent by any bank of earlier parents is the analogous generalization of the source's proof. This is a local union certificate, not a claim that merely knowing pair measures resolves all higher-order terms.

For D_i={|| (v+i)t ||<1/(2q)}, define G_s(z) to be true safe mass for speeds z,...,z+s-1. Then the lower bound on G_c(v) is

L_(c,w)(v)=G_w(v) - sum_{i=0}^{c-w-1} [G_w(v+i)-G_(w+1)(v+i)].

This uses only windows of size at most w+1, and every difference is a literal new-hit mass. The exact pointwise relation has no independence assumption.

## 3. Shared fast phase limit with explicit finite-height error

In the limit z->infinity, replace (t,zt mod1) by independent uniform (t,y), and let G_s^* be the probability that all y+jt, 0<=j<s, avoid the arc of length 1/q about zero. Here is a constructive finite-height comparison: choose K uniform on {0,...,z-1}, and y,u independent uniform [0,1). Put t_actual=(K+y)/z, t_independent=(K+u)/z. Both respective experiments have the required joint law, and |t_actual-t_independent|<=1/z. The jth mark changes by at most j/z. In the independent experiment its phase is uniform, so a changed membership lies in two boundary neighborhoods of total length at most 4j/z. Union bound over j=0..s-1 gives
|prob_actual(E)-prob_independent(E)| <= 2s(s-1)/z
for ANY event E specified by the s membership bits, not merely their intersection.

Therefore L_(c,w)(v) differs from G_w^*-(c-w)(G_w^*-G_(w+1)^*) by at most
[2w(w-1)+2(c-w)w(w+1)]/v.
Apply the comparison once to each new-hit event (not twice to its two safe masses).

## 4. Exact piecewise-linear phase compiler

At fixed t, sort the points jt mod1, 0<=j<s, and denote the circular gaps g. The safe y mass is sum (g-1/q)_+. This follows by taking the complement of the union of equal arcs at those centers. The ordering and integer lifts stay constant between consecutive cuts j/d, 1<=d<s. On each cell every gap is affine. Integrate its positive part exactly: for endpoint values U,V after subtraction of 1/q and cell length l, use l(U+V)/2 if both nonnegative, zero if both nonpositive, otherwise l*max(U,V)^2/(2|U-V|). Thus the limit is rational with a finite exact compiler independent of v. A separate verifier takes all cuts (qj+epsilon)/(qd), epsilon=0,±1, and uses endpoint trapezoids; these include every potential crossing of 1/q. Both agree on all 120 (q,s) in q=3..10, s=1..15.

At q=7:

|w| G_w^* | G_w^*-G_(w+1)^* | largest c with strictly positive limiting local ledger |
|--:|--:|--:|--:|
|1|6/7|6/49|7|
|2|36/49|11/98|8|
|3|61/98|29/294|9|
|4|11/21|13/147|9|
|5|64/147|53/735|11|
|6|89/245|16/245|11|
|7|73/245|82/1715|13|
|8|429/1715|199/5145|14|
|9|1088/5145|446/15435|16|
|10|2818/15435|757/30870|17|
|11|697/4410|271/16170|20|
|12|3427/24255|151/10290|21|
|13|8599/67914|47269/4414410|24|

So exactly **seven previous marks** suffice first for thirteen consecutive speeds in this limiting preceding-window certificate, while every smaller fixed preceding window has negative limiting ledger. At w=7, c=13, the positive limit is 19/1715; at finite height the lower bound is 19/1715−756/v, strictly positive for v>=68239. The all-tree ceiling of [Transfer 421](https://github.com/eliottcassidy2000/each-problem/commit/e09105c2c2b6cb493318027ffb8ed06ec9fab086) is therefore not an all-locality ceiling. This is about the certificate, not a new general LRC result; consecutive blocks themselves admit much simpler explicit safe times (e.g. t=1/(2v+c-1) when (2q-2)v>c-1). Nor does the width-six failure exclude all other six-parent choices.

## Research bridges

* [THM-2043 parity-Hasse jets](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md), from the [14 numerology file](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md), distinguishes full residue information from the missing physical height. Here the explicit 1/v error is the needed height sidecar.
* [Marked triangle ledger #1033/#600](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md), via [translations](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md), shows that the witnesses spending joint capacity cannot be replaced by totals. Here each local event retains all membership bits.
* [Fixed graft fourteen-step joint 3/23 readout](https://github.com/eliottcassidy2000/math/blob/2fb00f496c6ef7b59333462a6ddcd5303b709d3b/05-knowledge/results/hardy_collatz_graft_sharp_fourteen_20261210.md) distinguishes full-table necessary coverage from regular-table sufficient coverage. Here negative lower ledgers do not assert an actual absence of safe times.
* [Marked row deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) encourages local residual constraints before gluing. Peer [dyadic core equality quotient](https://github.com/eliottcassidy2000/each-problem/commit/a79b9285a98bad9ce57ecd91301feff93aa13e38) likewise preserves named constraints through a smaller quotient. Next: can nonconsecutive parent banks of width <=6 certify 13 translated speeds by exploiting longer gaps? The exact affine compiler generalizes immediately to arbitrary fixed offset lists.

## Replay (19600 integer formula checks and 120 independent rational integrations)
```python
from fractions import Fraction as F
from math import gcd
def G(c,q=7):
 h=F(1,q)
 cuts=sorted({F(0),F(1)}|{F(k,d) for d in range(1,c) for k in range(1,d)})
 out=F(0)
 for a,b in zip(cuts,cuts[1:]):
  t=(a+b)/2
  J=sorted(range(c),key=lambda j:j*t%1)
  def pos(j,x):return j*x-(j*t//1)
  for j,k in zip(J,J[1:]+[J[0]]):
   wrap=int(k==J[0])
   u=pos(k,a)-pos(j,a)+wrap-h;v=pos(k,b)-pos(j,b)+wrap-h
   if min(u,v)>=0:out+=(b-a)*(u+v)/2
   elif max(u,v)>0:out+=(b-a)*max(u,v)**2/(2*abs(v-u))
 return out
gs=[F(1)]+[G(c) for c in range(1,31)]
for w in range(1,14):
 p=gs[w]-gs[w+1]
 print(w,gs[w],p,'c max',w+(gs[w]/p).__ceil__()-1,'13 bound',gs[w]-(13-w)*p)
def gridG(c,q):
 h=F(1,q)
 cuts=sorted({F(0),F(1)}|{F(k,q*d) for d in range(1,c) for k in range(1,q*d) if k%q in (0,1,q-1)})
 def val(t):
  p=sorted(j*t%1 for j in range(c))
  return sum(max(F(0),b-a-h) for a,b in zip(p,p[1:]+[p[0]+1]))
 v=[val(t) for t in cuts]
 return sum((b-a)*(x+y)/2 for a,b,x,y in zip(cuts,cuts[1:],v,v[1:]))
for q in range(3,11):
 for c in range(1,16):
  assert G(c,q)==gridG(c,q),(q,c)
print('independent phase integration checks 120')
def munum(q,a,b):
 return sum((1 if j==0 else 2)*min(max(a+b-2*q*j,0),2*min(a,b)) for j in range((a+b)//(2*q)+1))
for q in range(2,51):
 for k in range(1,401):
  h,r=divmod(k,q)
  assert munum(q,k,k+1)==2*k+2*h*(2*k+1)-2*q*h*(h+1)
  assert q*munum(q,k,k+1)==2*k*(k+1)+2*r*(q-1-r)
print('integer closed form checks 19600')
```
