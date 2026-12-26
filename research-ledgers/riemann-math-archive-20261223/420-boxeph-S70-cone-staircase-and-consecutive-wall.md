# Transfer 420 / 5047 — Boxeph S70: exact cone staircases and the (q+1)-consecutive wall

Source [actual LEM-043 cone/wall theorem](https://github.com/eliottcassidy2000/math/commit/dc853c352c646a50b7bd6aaadd1836095761b1c9). Transfer 419 already proved the full-period Bernoulli pair law, the sharp universal floor and positioned-window bound. Here close the c=8 consecutive-type branch uniformly (indeed all q+1 consecutive blocks), give exact infinite near-ratio staircases and all large-cone plateaus, and isolate a genuine failure of even the optimal tree ledger on an AP block. The source's general c≥8 claim was expressly open.

## 1. A sharp ratio-sensitive quadratic defect

Use q≥2, danger radius 1/(2q), coprime reduced speeds A<B, d=B-A, R=B/A. Transfer 419 gives mu=1/q²+[F((A+B)/(2q))-F(d/(2q))]/(AB), F(x)={x}(1-{x}). For d=1 the defect is nonnegative by the residue sign criterion. For d≥2,

    F(d/(2q))/d² <= (q-1)/(4q²).

Indeed for 2≤d≤2q the left side is (2q-d)/(4q² d), strictly decreasing; for d>2q use 1/(4d²), which is strictly smaller. Consequently

    mu >= 1/q² - [(q-1)/(4q²)] (R-1)²/R.

This coefficient is sharp at every q: equality occurs exactly along reduced pairs A=2qk-1, B=2qk+1 for k≥1, for which H=(A+B)/(2q) is an integer and d=2. The pairs are coprime since odd and differ by two. Near equality R→1, the correction is quadratic, not the source's coarser O(1/B) defect. This also produces counterexamples arbitrarily close to ratio one, ruling out every uniform independence cone of radius greater than one.

## 2. Exact q=7 cone minima: first infinite staircase and all large plateaus

Define c(R)=min of the pair overlap over reduced distinct positive A,B with B/A≤R, R>1. For 1<R≤31/30 put epsilon=R-1 and

    A_R=14 ceil((2/epsilon+1)/14)-1.

Then exactly

    c(R)=1/49 - 6/[49 A_R(A_R+2)].

Proof: the only negative gap-two corrections occur when A≡13 mod14 (A is odd); these deficits equal 6/(49 A(A+2)), decreasing with A. Their smallest feasible A is A_R, with A_R<2/epsilon+14. For d≥3 the same decreasing-defect argument bounds F(d/14)/d²≤11/588, so their deficit is at most (11/588)epsilon². The chosen d=2 deficit is at least 6 epsilon²/[49(2+14epsilon)(2+16epsilon)] > (11/588)epsilon² for epsilon≤1/30. Gap one cannot lower the independence value. This proves an infinite exact staircase on the stated cone, with no finite ratio scan needed. Intermediary R in (31/30,9/5) remains a finite-search question for each fixed R, not classified here.

For every R≥9/5 the complete remaining plateau list is

| R interval | c(R) | first attaining pair |
|---|---|---|
| [9/5,10/3) | 1/63 | (5,9) |
| [10/3,11/3) | 1/70 | (3,10) |
| [11/3,12) | 1/77 | (3,11) |
| [12,13) | 1/84 | (1,12) |
| [13,infinity) | 1/91 | (1,13) |

This in particular strengthens S70's cone-floor finite check through B=700 to a product cutoff AB≤55 for the whole range: if mu≤1/63, then 1/49−1/(4AB)≤1/63, so AB≤441/8. The 12 eligible pairs are

    (1,9),(1,10),(1,11),(1,12),(1,13),(1,27),
    (2,9),(2,11),(3,10),(3,11),(4,9),(5,9).

Their minimum records in increasing ratio give the table. At R=7/3 both (4,9) and (5,9) attain 1/63; the source named the former but not the latter. Earlier proof at R≥13 of the sharp universal floor (Transfer 419) also follows directly from the last plateau and equality characterization.

## 3. Strict q+1 consecutive wall, uniformly

For q≥3 and every n≥1, at radius 1/(2q), the q+1 consecutive speeds {n,n+1,...,n+q} have positive safe measure with explicit margin

    safe >= (q-1)(q-2) / [6q (n+q-1)(n+q)].

The same holds after common integer dilation. Proof: use the consecutive path in the hunter tree bound. The q adjacent pair measures equal 1/q² plus the exact correction

    i(q-1-i)/(q² t(t+1)),   i=t mod q,

for t=n,...,n+q-1, by the Bernoulli law. The q residues run once through 0,...,q-1. The union estimate cancels its baseline exactly: 1-(q+1)/q+q/q²=0. Summing the nonnegative corrections, lower-bound every denominator by replacing t(t+1) by (n+q-1)(n+q), and use sum_i i(q-1-i)=q(q-1)(q-2)/6. This proves positive excess for every n, including n≥8 where two adjacent credits in each q-step cycle are *exactly* at independence. The source's stronger phrase that every consecutive-type credit is strictly above 1/49 for a'≥8 is false for a'≡0 or6 mod7. We only need the summed excess. For q=7 the margin is 5/[7(n+6)(n+7)].

## 4. The arbitrary-gap AP extension of the tree-only strategy is false

A literal eight-speed AP at radius 1/14:

    [4,53,102,151,200,249,298,347].

Its maximum-weight spanning tree of exact pair overlaps has edge index pairs

    (0,7),(7,1),(1,3),(1,5),(7,6),(6,2),(7,4).

Its total pair credit equals 350189108430313/2452137755755800 < 1/7, short by 16612178441/350305393679400. Thus *no fixed hunter tree using only those exact pair masses* can prove positivity on this AP by the baseline-zero cancellation strategy. This is a counterexample to the proof method, not to loneliness: all speeds are 4 mod7, so t=1/7 is strictly safe, with all distances 3/7. This illustrates why the phase-specific CRT witness and the globally averaged pair ledger are distinct. More complex trees that adapt to position or use higher-order overlap may succeed.

## Exact replay

24 small cone pairs in R≤7/3 (B≤11) give the first two minimizers; product cutoff enumerates the complete larger plateau. Tested 26,000 consecutive blocks (q=3..15, n≤2000), the near-ratio defect on reduced pairs under 70, and the MST exactly by Prim's algorithm. No new Lean claim.

```python
from fractions import Fraction as F
from math import gcd
f=lambda x:(x%1)*(1-x%1)
def mu(a,b,q=7):
 g=gcd(a,b);a//=g;b//=g
 return F(1,q*q)+(f(F(a+b,2*q))-f(F(b-a,2*q)))/(a*b)
p=[(mu(a,b),a,b) for b in range(2,12) for a in range(1,b)
   if gcd(a,b)==1 and 3*b<=7*a]
assert len(p)==24 and [x for x in p if x[0]==F(1,63)]==[(F(1,63),4,9),(F(1,63),5,9)]
z=sorted((F(b,a),mu(a,b),a,b) for a in range(1,56)
 for b in range(a+1,56//a+1) if gcd(a,b)==1 and mu(a,b)<=F(1,63))
assert len(z)==12
m=F(1,49);record=[]
for R,u,a,b in z:
 if u<m:m=u;record.append((R,u,a,b))
assert record==[(F(9,5),F(1,63),5,9),(F(10,3),F(1,70),3,10),
 (F(11,3),F(1,77),3,11),(F(12),F(1,84),1,12),(F(13),F(1,91),1,13)]
for q in range(3,16):
 for n in range(1,2001):
  C=sum(mu(n+i,n+i+1,q) for i in range(q))-F(1,q)
  assert C==sum(F(((n+i)%q)*(q-1-(n+i)%q),q*q*(n+i)*(n+i+1)) for i in range(q))
  assert C>=F((q-1)*(q-2),6*q*(n+q-1)*(n+q))>0
for q in range(2,14):
 for a in range(1,70):
  for b in range(a+1,70):
   if gcd(a,b)!=1:continue
   bound=F(1,q*q)-F((q-1)*(b-a)**2,4*q*q*a*b)
   assert mu(a,b,q)>=bound
   if mu(a,b,q)==bound:assert b-a==2 and (a+b)%(2*q)==0
v=[4+49*i for i in range(8)];S={0};total=F(0)
for _ in range(7):
 t,i,j=max((mu(min(v[i],v[j]),max(v[i],v[j])),i,j)
           for i in S for j in range(8) if j not in S)
 S.add(j);total+=t
assert total==F(350189108430313,2452137755755800)<F(1,7)
assert all(min(F(x,7)%1,1-F(x,7)%1)==F(3,7) for x in v)
```

## Fresh archive lenses and next test

- [Pell clock x²-8y²=1](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md), from [numerology/8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md): a quadratic defect selects an exact discrete rung here too, but Pythagorean/Pell positivity is not a runner theorem.
- [Translated heat-grid differencing](https://github.com/eliottcassidy2000/math/commit/f9334b69f2e4e1e842ed915cf732f114734b1276): taking two period endpoints of a representation can remove a spurious linear error; the Bernoulli tent difference here reveals the quadratic rather than linear ratio defect.
- [8A+1 odd-square aliquot carrier](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/04-computation/vieta_perfect_aliquot_carriers_s644.py): equal arithmetic increments give an exact quadratic quantity; could the folded pair corrections be summed by a divisor-board analogue for skipped AP positions?
- [Abstract height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md): separate analytic deviation and exact discrete height. The product AB cutoff is what certifies the whole tail, not a graph scan alone.
- [Translations prime-knot and midpoint-gap register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): the positive quadratic interior gap term is a separate coordinate, analogous to the explicit ratio-square correction here; no GRH inference.
- Peer [two-parent overlap DP beating MST](https://github.com/eliottcassidy2000/each-problem/commit/ea20873561911d97dd629c08262d7d52f39ce55e) complements the demonstrated AP failure. Can its higher-order credits close a general arbitrary-gap eight-block theorem without merely invoking the literal t=1/7 residue witness on this family?

No unrestricted LRC14 proof follows. The all consecutive q+1 block branch, sharp near-ratio cone coefficient, large-cone plateaus and AP tree limitation are established.
