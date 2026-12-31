# Archive transfer 535: the signed suffix ruler compiler (kind-pasteur July 2 S2)

Source [14465b493cbb386ba2fdfd3077884e0f7dd378f6](https://github.com/eliottcassidy2000/math/commit/14465b493cbb386ba2fdfd3077884e0f7dd378f6), actual LRCWitnessCert.lean diff and HYP-3959. Its reported Lean theorem cert_two_level certifies two levels with first inflated band h+mu, V1*(hi-lo-mu/V1)>1, V2*mu/V1>1. The exact c-ruler identity tests the small speeds and final offsets at the final time, while the first phase drifts at most mu. We read the proof, not rerun its Lean build. Below is an all-depth improvement of that sufficient certificate, not a proof every speed tuple admits some such certificate.

## 1. Signed suffix budgets

Let I=[lo,hi]. Let h>0; small speeds P already pass norm(s*t)>=h on all of I. For each cluster i, V_i>0 and offsets O_i give speeds V_i-o; fix phase c_i and margins L_i,R_i>=0 such that

  norm(c_i - o*t + z)>=h for every t in I, o in O_i, -L_i<=z<=R_i.

These are exact rational interval tests. Put p_i=1/V_i, W_i=sum_{j>i}p_j. A ruler with spacing p_i meets every closed interval of length p_i, including the equality case. At every level j>=2 choose left/time allowance x_j in [0,p_j] and right allowance p_j-x_j. Define S_i=sum_{j>i}x_j. A sufficient certificate consists of

  hi-lo >= sum_{j=1}^d p_j,
  V_i S_i <= L_i,
  V_i (W_i-S_i) <= R_i  for every i.

First choose t_1=(k+c_1)/V_1 in [lo+S_1,hi-(W_1-S_1)], an interval of length >=p_1. For j>=2 choose t_j=(k+c_j)/V_j in [t_{j-1}-x_j,t_{j-1}+p_j-x_j]. The final t_d lies in I. From t_i to t_d the displacement lies in [-S_i,W_i-S_i], so

  norm((V_i-o)t_d) = norm(c_i-o*t_d + V_i(t_d-t_i)) >= h.

Thus every speed passes. The actual integer ruler point can be constructed by a ceiling; at equality endpoints are allowed. No Lipschitz penalty for offsets since they are evaluated at t_d, exactly as in the archived proof.

## 2. Exact feasibility of this budget compiler

Set J_d={0}. Recursively for i=d-1 down to 1 compute

  J_i = (J_{i+1}+[0,p_{i+1}]) intersect
        [max(0,W_i-R_i/V_i), min(W_i,L_i/V_i)].

There exists a feasible allocation iff no J_i is empty and the initial length condition holds. Necessity is immediate from S_i=S_{i+1}+x_{i+1}; sufficiency by lifting any terminal choice S_1 in J_1 through the interval sums. This is linear time in d with rational endpoints. It is necessary and sufficient *for the displayed independent signed rounding windows*, not for existence of all possible lonely times.

If c_i is freely choosable, define the safe phase set C_i={c mod1: norm(c-o*t)>=h for all o,t}. Its complement is a union of finitely many intervals (offset segment enlarged by h). The robust phase criterion is exactly that some component of C_i contains a closed arc of length V_i W_i. Then choose its midpoint c_i and use symmetric rounding x_j=p_j/2; the margin at both ends is V_i W_i/2. Consequently the optimal requirement for this freely phased certificate is |I|>=sum p_i and max-component-width(C_i)>=V_i W_i for all i. The old one-sided Lipschitz bound charged both signs even though the subsequent time was only chosen ahead, and at two scales required width at least 2 V_1/V_2. Here the half-width charge is sufficient even with equality.

## 3. Infinite explicit 13-speed families below the old separation fence

Choose h=1/14 and I=[1/14,1/7].

(A) P={1,2,3}, O1=O2={0,1,2,3,4}. Each safe phase set is [9/14,13/14], width 2/7 (the forbidden offset intervals overlap from phase 0 through 9/14, with the wrap also excluded). Use both phases 11/14. For integers V1>=20 and V2>=ceil(7 V1/2), we have p1+p2<= (1+2/7)/20=9/140<1/14 and V1/V2<=2/7. Hence every such tuple is certified. With V1=20,V2=70, a Marked witness is 81/980. The old inflated first margin, even optimizing c on the same I, is <=1/7, hence its two-level inequalities would demand V2>7 V1, twice our sharp ratio.

(B) P={1}, O1=O2=O3={0,1,2,3}. C_i=[1/2,13/14] has width3/7, phase5/7. Fix V1=20, V2>=64, V3>=3 V2. Then
  p1+p2+p3 <= 1/20+1/64+1/192=17/240 <1/14,
  V1*(p2+p3)<=5/12<3/7,
  V2*p3<=1/3<3/7.
Every tuple in this family is certified at all admissible heights, with three actual levels. At (20,64,192) the witness is 39/448. These are distinct positive speeds. Families are sufficient subfamilies, not a general 13-speed LRC theorem.

Exact BigInt fraction replay tested 4,131 pairs (20<=V1<=100, V2 from ceil(7V1/2) through that bound+50), and 5,967 triples (64<=V2<=180, V3 from 3V2 through 3V2+50). Every selected time lies in I and all 13 literal speed norms pass. Short replay using Python Fraction:

```python
from fractions import Fraction as F
from math import ceil, floor
def witness(V,O,P,c):
    p=[1/F(v) for v in V]
    lo,hi=F(1,14),F(1,7)
    t=F(ceil(V[0]*(lo+sum(p[1:])/2)-c)+c,V[0])
    for v in V[1:]:
        t=F(floor(v*t-c+F(1,2))+c,v)
    assert lo<=t<=hi
    for v in P+[v-o for v in V for o in O]:
        a=v*t-floor(v*t)
        assert min(a,1-a)>=lo
    return t
assert witness([20,70],list(range(5)),[1,2,3],F(11,14))==F(81,980)
assert witness([20,64,192],list(range(4)),[1],F(5,7))==F(39,448)
for v in range(20,101):
    for w in range(ceil(F(7*v,2)),ceil(F(7*v,2))+51):
        witness([v,w],list(range(5)),[1,2,3],F(11,14))
for v in range(64,181):
    for w in range(3*v,3*v+51):
        witness([20,v,w],list(range(4)),[1],F(5,7))
```

## 4. Cross-topic roots

- [Adaptive Fermat phase reads](https://github.com/eliottcassidy2000/math/commit/5f1f16b8c3f3e43eca69ae608d954a940086eb63) retains the unused-slot mask and continuation feasibility rather than greedily spending all current balance. Suffix intervals here play the exact continuation role.
- [Pendant reset quotient](https://github.com/eliottcassidy2000/math/commit/fb716dd6e1c29984817edeb27e5583d8fc1ea42d) prices the two boundary lengths separately; here left and right phase margins are separately allocable.
- [Gilbreath rational phase physical lift](https://github.com/eliottcassidy2000/math/commit/572182fe2ac12eb611305b61dd380e9575fba742) separates decoded phase from minimum physical height, as our selected phase must lift to a real integer ruler point.
- Gauss's recent fixed-length inverse receipt bank and the folded 2000 Collatz transport likewise distinguish actual physical steps from aggregate budgets. The open LRC problem is to cover arbitrary cluster shapes, not to rerun the signed rounding lemma.
