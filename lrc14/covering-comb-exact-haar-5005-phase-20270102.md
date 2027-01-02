# S150 — The complete all-height Haar correction on the 12-hole covering-comb packet

Read the [actual S150 classifier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_fixed_margin_labelled_packet_classifier_codex_s150.py), output, reflection and log L48021; its [fixed-margin swap-chain architectural source](https://arxiv.org/abs/2606.22636) is about a binary matrix sampler, not LRC. Also read the actual S138 shell state and S145 packet matcher, and the established [one-replacement covering spectrum](https://github.com/eliottcassidy2000/each-problem/commit/c938738672e8741248001f175af5df7d831c40f2). We do not repeat that peak theorem. Instead close the exact Haar correction and fixed-margin family on every covering height.

Write V_m={1,...,11,13,84m}, m≥1, so all divisors q≤14 are covered and qdiv>14. The source's fixed_margin_payload actually omits exact M and strict mass (these are attached to the row audit, not the class key). At m=1,2 its class 4bffb2f79ea1 ties, even though M and mass differ. Its class grouping is not a guarantee of quantitative constancy.

## 1. Exact strict mass formula

The core {1,...,11,13} has four strict-safe intervals at δ=1/14, namely I=(15/182,13/154), J=(29/70,41/98) and their reflected mates. These follow by intersecting the strips (j+δ)/v<t<(j+1−δ)/v for each core speed. Exact lengths give W=426/35035. (Isolated weak boundary points do not affect W.)

Let F be the periodic primitive of 1_{||x||>1/14}−6/7, normalized F(0)=0. On [0,1/14], F(x)=−6x/7; on [1/14,13/14], F(x)=(x−1/2)/7; on the last interval F(x)=−F(1−x). This is continuous, periodic and odd. For any [a,b] the mass surviving the extra clock v is exactly (6/7)(b−a)+(F(vb)−F(va))/v. The reflected intervals double the contribution.

For v=84m the four left-half endpoint phases are respectively −m/13, m/11, −m/5, m/7 modulo one. For p∈{5,7,11,13} put
```
e_p(m) = 0 if p|m, otherwise 2(m mod p)/p−1.
E(m) = 5005 sum_p e_p(m)  (integer).
```
Every nonzero residue k/p is in the middle linear part of F. Hence the full exact law is
```
mu(V_m) = 2556/245245 + E(m)/(2942940 m).
```
This applies to every m≥1, not just a finite height bank. At m=1,2,3,5 it gives 563/105105,263/30030,3119/315315,4397/420420, respectively, exactly matching the archived table. It supplies an entire boundary-moment coordinate without computing the L_y or gK8 moments.

## 2. Boundary correction is an injective 5005-phase register

For each p, reduction of E modulo p erases the other three terms and leaves 2(m mod p)(5005/p) modulo p (also valid when p|m). Since p is odd and coprime to 5005/p, this recovers m mod p. Therefore E determines m mod5005 exactly, takes all 5005 distinct values, has least period 5005, and E=0 iff 5005|m. Also E(−m)=−E(m). Its maximum and minimum are ±14908, attained only at m≡−1 and +1 respectively, because each term is strictly maximal/minimal at its own ±1 phase.

Consequently the strict mass attains its unique global minimum 563/105105 at m=1. Its unique global maximum is 10072/945945 at m=9. For the latter, E(9)=5968, so any m≥23 has E(m)/m≤14908/23<5968/9. Check m=1..22 exactly; m=9 uniquely maximizes E(m)/m. All rows are positive, with a uniform exact floor. The normalized marked correction varies periodically, whereas mu itself is not periodic. Its limit is 2556/245245.

## 3. Five exact fixed-margin classes, independent of all 5005 correction phases

Every V_m has q-cover vector all ones, q_bucket=covering-qgt14, identical U14 zero/boundary counts (one and two respectively), and no known low-frontier packet atom. The only variable in the source's literal fixed_margin_payload is C27 shell state. Since 84m≡3m mod27, its complete table is:

| m mod9 | shell change relative to the AP core with hole12 | resulting class |
|---|---|---|
|0|zero27 added; hole12 remains|1|
|1,2,7,8|gcd3 shell doubled, hole12 remains|2|
|3,6|gcd9 shell doubled, hole12 remains|3|
|4|hole12 filled on lower side|4|
|5|hole12 filled on upper side|5|

These really are distinct histograms, including lower versus upper. The two source examples m=1,2 share class 2. The packet key has least period 9. It has **no ability to predict the Haar correction**, even with arbitrarily large heights: 9 is coprime to 5005, so every one of the five packet keys occurs with each of the 5005 different correction values, and infinitely many heights realize any such combination. The joint periodic signature has least period 45045, and 25025 distinct combined values. Including actual M makes all m distinct by the previously proved strictly increasing peak formula 84m/[12(84m+5)]; that earlier peak result is not ours here.

The right finite bookkeeping separates a count sector (five shell classes), an exactly recoverable boundary phase (5005), and the still-unbounded physical magnitude m. A finite class may retain safety positivity yet fail to determine any quantitative margins. This is an exact one-parameter family, not a general statement about all LRC14 residuals.

## 4. Replay

```python
from fractions import Fraction as Q
from math import gcd
C=[*range(1,12),13]
def safe(V):
    I=[(Q(0),Q(1))]
    for v in V:
        I=[(max(a,Q(14*j+1,14*v)),min(b,Q(14*j+13,14*v)))
           for a,b in I for j in range(v)
           if max(a,Q(14*j+1,14*v))<min(b,Q(14*j+13,14*v))]
    return I
I=safe(C)
assert I==[(Q(15,182),Q(13,154)),(Q(29,70),Q(41,98)),
           (Q(57,98),Q(41,70)),(Q(141,154),Q(167,182))]
assert sum(b-a for a,b in I)==Q(426,35035)
P=5005; ps=(5,7,11,13)
def E(m):
    return sum((2*(m%p)-p)*(P//p) for p in ps if m%p)
def mu(m): return Q(2556,245245)+Q(E(m),2942940*m)
assert len({E(m) for m in range(P)})==P
assert min(map(E,range(P)))==-14908 and max(map(E,range(P)))==14908
assert max(range(1,23),key=mu)==9
for m in range(1,23):
    assert sum(b-a for a,b in safe(C+[84*m]))==mu(m)
```
Actual integer replay checked the 5005 distinct correction values, extremal residues and first 22 ratio comparisons; the four published source masses agree. Independent literal interval replay below also verifies the first 22 physical heights. No unrestricted LRC14 proof is obtained.
