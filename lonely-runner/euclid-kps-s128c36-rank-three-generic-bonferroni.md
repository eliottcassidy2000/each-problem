# S128c36: rank-three short-relation obstruction for generic BONF5

Pass 169, final index 3880. Source [July16 S128c36, THM-935](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2357-from-kind-pasteur-2026-07-16-kind-pasteur-s128c36-thm-935.md), relation-support principle and middle-strata exhaustion. Extends [pass168](https://github.com/eliottcassidy2000/each-problem/commit/c2bcfe8ad71aec6f12ef454ef519a53ab63433fc). Connect projective seam groups (Shannon 7bd4d041750317162341706f94d4756a188f9668), proper-divisor CRT kernel (Weil 625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b), and marked support rank (source S128c32 packing observer).

## Theorem
With p=1/7, K=2^21 and the short relation menu R of pass168 (support≤5, absolute coefficients<K), if span_Q R has dimension≤2 then B5>.004. Consequently for 13 distinct speeds drawn uniformly from any interval of N consecutive positive integers, the level-five failure probability is O(N^-3), bounded explicitly by min(1,M³/((N-10)(N-11)(N-12))) where M=sum_{r=2}^5 binom(13,r)(2K-2)^r. No proof of global LRC(14).

## Haar model and centered support
Let L=span_Q R and H⊂T^13 be the annihilator of L∩Z^13. Characters surviving on H are exactly this saturated lattice. For X_i=1[||x_i||<1/14], define M_S=E_H∏_{i∈S}(X_i-p). Expanding Q(X)=Σ_{j≤5}(-1)^j e_j(X) around p gives B5=b+Σ_{2≤|S|≤5} C_|S| M_S, with b=2052/16807 and C_2=24/343,C_3=-24/49,C_4=-2/7,C_5=-1. All one-dimensional projections are uniform since positive speeds admit no singleton relation. Rank zero or one was handled in pass168.

Suppose dim L=2. Represent its two basis vectors by a 2×13 matrix. Let U be nonzero columns, m=|U|. Necessarily m≥3; m=2 would contain a singleton. Partition U into projective direction classes G_j. Every nonzero relation either has full support U or deletes exactly one G_j, giving a one-dimensional relation supported on U\G_j. Every proper subset of U supports rank≤1. A centered moment on a proper subset vanishes unless it is exactly a circuit U\G_j: if it has no relation, uniform independence; if it has a relation plus even one extra coordinate, that extra coordinate is independent and centered. The same argument discards any subset meeting U's complement. At a circuit of size r≤5 the correction is at most d=144/16807, exactly the bound of pass168, because every r−1 coordinates are independent.

## All rank-two cases
* m≥6: only classes with |G_j|≥m−5 can contribute, hence at most floor(m/(m−5))≤6, and no full-U moment occurs. B5_H≥b−6d>.07068.
* m=4 or 5: at most m proper circuits, plus full U. There exists an independent set J of m−2 coordinates (the projection has rank m−2; choose a full-rank minor). Since |X-p|≤6/7 and E|X-p|=12/49, |M_U|≤(6/7)²(12/49)^(m−2). This gives B5_H≥b−md−|C_m|(6/7)²(12/49)^(m−2), respectively >.07523 and >.06846.
* m=3: let s be the number of occupied bad slots in U. The other ten Bernoulli variables are independent with p=1/7; average Q over them. The four values f_s have common denominator 7^10 and numerators [60000990,-4235364,-28941654,-152473104]. Both intermediate points are above the chord from s=0 to s=3 (multiply through by 3 to check). As E s=3/7, B5_H≥(6f_0+f_3)/7>.10495. This step avoids the waste of adding absolute errors for three pair circuits and the full triple.

In all cases B5_H>.06846. The Fejér transfer from pass168 is unchanged: exactly the same short Fourier characters survive on H and on actual integer speed circle. Error <8580*(1+21*.7)/2^21<.064233. Thus B5>.004. More generally this solves the bounded-support exhaustion lemma qualitatively even without classifying all blocker species: if R is empty there is a strict positive margin. Constant K is very large, not the archived desired horizon30.

## Counting and verification
Failure forces three independent bounded relations. For each ordered triple choose three columns with an invertible minor. Conditional on the other 10 speeds, at most one ordered triple solves those equations. Count ordered possible equation triples ≤M³. For independent sampling with replacement probability ≤M³/N³.

```python
from fractions import Fraction as F
from math import comb
p=F(1,7); b=F(2052,16807); d=F(144,16807)
bounds=[b-6*d]
for m,z in [(4,F(2,7)),(5,F(1))]:
    bounds.append(b-m*d-z*(1-p)**2*(2*p*(1-p))**(m-2))
f=[]
for s in range(4):
    f.append(sum(comb(10,j)*6**(10-j)*sum((-1)**k*comb(j+s,k) for k in range(min(5,j+s)+1)) for j in range(11)))
assert f==[60000990,-4235364,-28941654,-152473104]
assert all(3*f[s]>=(3-s)*f[0]+s*f[3] for s in (1,2))
bounds.append(F(6*f[0]+f[3],7**11))
assert min(bounds)-8580*F(157,10)/2**21>F(4,1000)
```
All inequalities are rational; the only transcendental estimate needed is log 2<7/10. Next: rank-three projective line arrangements, where single deleted direction classes are replaced by deleted projective lines. Named circuit interactions, not simply the rank, will matter.