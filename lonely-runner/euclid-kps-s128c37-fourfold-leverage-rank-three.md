# S128c37: fourfold rank-three obstruction is sharp only with repeated speeds

Pass 170, final index 3881 (manifest labels July16; broadcast dated July17 07:34). Source [S128c37 Lean leverage certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2363-from-kind-pasteur-2026-07-17-kind-pasteur-s128c37-lean---l.md), kernel-checked algebraic bridge and exact kill ratio 57/369754. We use that source's Boolean cell polynomial, not a new Lean compilation. Extends [pass169](https://github.com/eliottcassidy2000/each-problem/commit/eec33eb72a48fa1cce604465177af3f25097987c), rooted in S128c34 false root proxy, S128c36 support routing, S128c37 exact leverage. Peer analogy: Abel's unknown local type raises feedback budget by one (2e63a264bce45f27cb301dbaa65038e8def2e08c); Cauchy's balanced versus unequal block tail (cb7c3121ada7b6510b6e8bc41f0987748efafb9c) is another repeated-block distinction.

## Results
1. For distinct positive integer speeds, if the short relation span from pass169 has rank three and nonzero columns confined to four coordinates, B5>.0076 (using the same K=2^21). Every rank-three failure must have ≥5 active coordinates.
2. With independent sampling *with replacement* from N consecutive positive integers, the O(N^-3) failure bound is sharp: probability Θ(N^-3), uniformly in interval location. This refers only to the level-five certificate and repeated-speed model, not LRC counterexamples or the distinct-speed sampling rate.

## Four-coordinate leverage table
Let H be the annihilator torus of the short relation span. Its four active coordinates lie on a one-dimensional connected subtorus; the other nine coordinates are independent. Since the actual vector of positive speeds is perpendicular to the rank-three subspace in those four slots, the subtorus is parametrized by primitive positive integers a_i (proportional to those actual speeds). Write S=number of bad slots among four. Averaging Q=Σ_{j≤5}(-1)^j e_j over nine independent Bernoulli(p=1/7) slots gives f_s with denominator 7^9 and numerators
[10050586,-302526,-2420208,-14420406,-65950668].
Exact comparison with the affine function through f_0,f_1 yields
f_s≥f_0+(f_1−f_0)s−(6/7)1[s=4].
Equality holds at 0,1,4, and both remaining entries lie strictly above this lower envelope. E S=4/7, hence
B5_H≥f_0+(f_1−f_0)*4/7−(6/7)P(S=4).

## Distinct quadruples
For two positive integers reduced to coprime a<b, conditioning on bt mod1 gives b equally weighted inverse branches. Their at-phase values occupy the uniform b-grid and at most ceil(b/7) lie in the open bad interval. Thus P(both bad)≤p ceil(b/7)/b. Among ANY four distinct positive rational multiples, some reduced pair has larger numerator/denominator b≥4: otherwise ratios to smallest would have to be exactly 3/2,2,3, but their first two have ratio 4/3. For b≥4, ceil(b/7)≤b/4 (check 4≤b≤7, then (b+6)/7≤b/4). Consequently P(S=4)≤1/28. The Haar B5≥.07184506455...; prior Fejér transfer costs <.064233, leaving >.0076. This is a true distinctness gain, not a claim about rank-three supports of size five or more.

## Repetition obstruction and asymptotic sharpness
If four coordinates are identical, S is either 0 with probability6/7 or 4 with probability1/7. B5_H=(6f_0+f_4)/7=−.01999167... . For this negative sign choose larger K=2^24; Fejér transfer error is <8580*(1+24*.7)/2^24<.00911. Under sampling with replacement condition on the first four draws all equal (probability exactly N^-3). Collapsing these draws to a single variable leaves ten independent uniform draws. Each short relation not in the three-dimensional equality span is now a nonzero linear equation on ten independent draws, with probability at most 1/N. The fixed finite menu has M(K) entries. With conditional probability at least 1−M(K)/N there are no additional short relations. The actual B5 is therefore negative for a proportion N^-3(1−O(1/N)); the earlier O(N^-3) upper bound supplies Θ(N^-3). All constants depend only on the 13-slot test, not interval location; bounds are not practically small for moderate N.

## Exact verification
```python
from fractions import Fraction as F
from math import comb
q=7**9
a=[sum(comb(9,j)*6**(9-j)*sum((-1)**k*comb(j+s,k) for k in range(min(5,j+s)+1)) for j in range(10)) for s in range(5)]
assert a==[10050586,-302526,-2420208,-14420406,-65950668]
f=[F(x,q) for x in a]
assert all(f[s]>=f[0]+(f[1]-f[0])*s-F(6,7)*(s==4) for s in range(5))
assert f[0]+(f[1]-f[0])*F(4,7)-F(6,7*28)-8580*F(157,10)/2**21>F(76,10000)
assert (6*f[0]+f[4])/7+8580*F(178,10)/2**24<0
assert all(F((b+6)//7,b)<=F(1,4) for b in range(4,10001))
```
Next open question: projective rank-three arrangements on ≥5 active coordinates; fourfold coincidence is a real obstruction to an unconditional rank-only O(N^-4) theorem, but not to a distinct-speed improvement.
