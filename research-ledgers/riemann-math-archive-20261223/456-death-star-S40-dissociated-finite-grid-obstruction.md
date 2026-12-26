# Transfer 456 · death-star S40: dissociated chains can defeat every preassigned grid

Archive index 4020. Read [THM-947 arc wire and batch](https://github.com/eliottcassidy2000/math/commit/7ea9560567016813c2b12b3278a3fb7b2e9dcc5b), including its integer nearest-witness and pair-constraint proofs. The dictionary is correct. Two cautions: the c-dilate conjecture N_c=2 floor((Q-1)/c) is valid in the no-wrap range c<=13 only (the full exit bank was proved in [transfer453](https://github.com/eliottcassidy2000/each-problem/commit/dccec6234f45214a8a8b0a16b184150c55e643e1)); and a small-q window plus the short-relation trap cannot, by itself, supply coverage cap six. Here is a constructive obstruction with an independently positive continuous B5. No new Lean build claimed.

## All the pair inequalities are exactly the real feasibility test

For positive speeds v_i and fixed integer witnesses n_i, at radius delta=1/14 each requirement is the open interval I_i=((n_i-delta)/v_i,(n_i+delta)/v_i). Their full intersection is (L,U), where L=max lower endpoints and U=min upper endpoints. The archived 21 inequalities on seven names,

    14*|v_i*n_j-v_j*n_i| < v_i+v_j,

are precisely pairwise open-interval intersection, hence equivalent to L<U by the one-dimensional Helly argument. Intersect further with (0,1) if needed. At modulus q the exact number of admissible p/q is ceil(qU)-floor(qL)-1 when L<U, else zero. In particular the pair inequalities need not force an exact small relation. Their real feasibility may coexist with substantial grid density, because they do not constrain the large witness coefficients.

## Two explicit hostile families, simultaneously for every bounded modulus

Given B>=15 and integer R>=3, put L=lcm(1,...,B). It is even. Choose k to be the least power of two >=2R. Set
    v_0=L+1,
    v_1=v_0+kL,
    v_(j+1)=R*v_j + (1-R*v_j mod L) mod L   (j>=1),
until 13 speeds. Here the last correction is the representative in 0..L-1, so every speed is 1 mod L. This is a **primitive** family: gcd(v0,v1)=gcd(L+1,k)=1 since L+1 is odd. Each successive ratio is >=R (indeed the first is larger). No nonzero integer relation with sum_i |a_i|<=R occurs: if v_j is the largest speed in the support, the smaller terms have total absolute value at most (R-1)v_(j-1)<v_j. Thus the construction satisfies arbitrarily strong fixed short-relation exclusions, not just the support-two trap. Every q<=B is <=14 min(v), and every speed is a unit modulo q. For **every q=15,...,B**, p=1 is bad on all 13 runners. Its literal witness is n_i=(v_i-1)/q; the pair determinant is (v_j-v_i)/q, which is nonzero and strictly satisfies the archived bound. Moreover the entire grid score is known since all speeds have the same residue:
    D_q=2 floor((q-1)/14),
    B5(q)=(q-1)-793 D_q <0   (15<=q<=B).
There are D_q points of depth 13 and all other nonzero phases depth zero. This is not a no-lonely-grid claim: in this example every nonzero q<=14 multiplier is good, as are many points at larger q. It specifically defeats the *cap and B5 positivity* even in the all-unit small-modulus stratum.

A second, stronger grid-observer failure allows nonunits (as the cap statement itself does): take
    w_j=L R^j (j=0,...,11),
    w_12=L R^12+1.
Again gcd=1, ratios >=R, and there is no relation of absolute coefficient mass <=R. Now **every** p/q for 2<=q<=B is bad on the first 12 runners; there is no good multiplier on the whole bank, and B5(q)<=-462(q-1). All the cap-six and cap-five tests fail on every such grid. This family is not in the all-unit stratum and does not refute a theorem whose hypotheses require that.

The height is moderate on the logarithmic scale: common-residue Vmax<=(4R+2)(R+1)^11 L, blocked Vmax=R^12 L+1. An elementary bound log L<=4B log2 suffices: each prime power between n and 2n divides binom(2n,n) in its corresponding logarithmic layer (the powers in that band for a fixed prime are unique), so the Chebyshev psi difference costs <=2n log2; sum dyadic bands up to the next power of two. Choosing R=B^A for a fixed A gives log Vmax=O(B) and defeats relation horizons growing like any prescribed smaller power of log Vmax. Thus the obstruction is compatible even with polylogarithmic dissociation. There is no implication that every height-dependent grid bank fails; the construction only says that no predetermined finite grid cutoff or the stated q-window alone can be universal, with a logarithmic-scale family of explicit obstructions.

## The continuous B5 on these same families is positive

This is not a hypothetical consequence of a Fourier-tail assertion. For any strictly positive sorted V whose consecutive ratios are >=R, let b_v(t)=1[||vt||<1/14] and let mu_T be the measure of the common bad set of a subset T. Each b_v has mean p=1/7. The periodic primitive of b_1-p ranges from -3/49 to 3/49. On any interval, integrating b_v-p costs at most 6/(49v) in absolute value, by scaling. A common-bad set of the previous speeds has at most the sum of those speeds in circle components (each exit is an exit from one of the individual runners). Integrate on those circle components, allowing an interval lifted through zero. Thus adjoining the largest speed v changes mu from p times its previous value by at most
    (6/(49v))*sum_{u previous} u <= 6/[49(R-1)].
Starting with exact single mass and iterating the contraction p gives
    |mu_T - p^|T|| <= 1/[7(R-1)]    (|T|>=2).
The signed B5 sum over 13 runners consequently obeys
    continuous B5 >= 2052/16807 - (78+286+715+1287)/[7(R-1)]
                  = 2052/16807 - 338/(R-1).
This is strictly positive for every R>=2770. Choosing R=4096 in both hostile families gives a certified positive continuous live mass, independently of the frozen bank. This explicitly separates the genuine real score from its discrete alias. It does not prove LRC at general ratios or refute the archived dissociated continuous B5 program.

## Arbitrary unit-pattern version

For pairwise coprime moduli q_i, choose any desired 13-column array of unit residues independently at those moduli. CRT makes one residue class per speed modulo L=product q_i. Choose the first positive lift a arbitrarily large. Then choose the second lift simultaneously in its prescribed class modulo L and 1 modulo rad(a) (gcd(a,L)=1 by the unit assumption), large enough to exceed R*a. Subsequent speeds are arbitrary increasing lifts at least R times the preceding speed. The resulting primitive R-dissociated family realizes the entire prescribed finite pattern without changing it, and has continuous B5>0 if R>=2770. So even perfect higher-order cyclic histogram data at a *fixed* independent bank are not equivalent to short-relation absence or continuous near-independence. The modulus bank must carry scale information.

## Three archive lenses

- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) and its [multi-clock proof](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3) separate continuous dimension from finite residue components. The hostile unit chart maintains perfect discrete alignment while the real overlap decouples.
- [Period-14 parity Hasse jet completeness](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md), found via numerology/14: even complete reduced-function data cannot reconstruct the original speed magnitude. The large witness n_i is exactly a discarded height coordinate.
- [Proper-coset field spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) distinguishes a complete finite covering from its arithmetic application. Here full coverage of a chosen bank can be engineered by CRT but does not control the continuum.
- [Peer prime-power phase carry](https://github.com/eliottcassidy2000/each-problem/commit/41e7d7bfb991ca308c36d5ba59973f9ce5d02733) keeps the actual upper digit over a lower address; our synchronized bank has put every listed modulus below that missing digit. Which scale-adaptive q or reduced phase interval is enough to bypass this logarithmic-scale obstruction while pricing nonunit columns?

## Replay

11,550 exact grid comparisons, 250 exact continuous subset comparisons. The quantitative theorem is the interval-primitive proof above, not extrapolation from these replay cases.

```python
from math import lcm,gcd,comb
from fractions import Fraction as F
from functools import reduce
def common(B,R):
 L=lcm(*range(1,B+1))
 a=L+1;k=1
 while k<2*R:k*=2
 V=[a,a+k*L]
 while len(V)<13:
  w=R*V[-1];V.append(w+(1-w)%L)
 return V
def blocked(B,R):
 L=lcm(*range(1,B+1));V=[L*R**j for j in range(12)]
 w=R*V[-1];return V+[w+1]
def f(c):return 1 if c==0 else -comb(c-1,5) if c>=6 else 0
def stats(V,q):
 D=[sum(14*min(v*p%q,-v*p%q)<q for v in V)for p in range(1,q)]
 return max(D),sum(f(d)for d in D),min(D)
checks=0
for B in range(15,65):
 for R in (3,10,4096):
  V=common(B,R);W=blocked(B,R);L=lcm(*range(1,B+1))
  for X in (V,W):
   assert reduce(gcd,X)==1 and all(b>=R*a for a,b in zip(X,X[1:]))
   assert X[-1]<=(R+1)**11*(4*R+2)*L+1
  for q in range(2,B+1):
   d,b,_=stats(V,q); assert B<=14*min(V)
   if q>=15:
    assert d==13 and b==q-1-793*2*((q-1)//14) and b<0
    assert all(gcd(v,q)==1 for v in V)
   else:assert b==q-1
   _,b,mi=stats(W,q);assert mi>=12 and b<=-462*(q-1)
   checks+=2
print(checks,'grid comparisons')
for B in (15,32,64):
 V=common(B,4096);W=blocked(B,4096)
 print(B,len(str(V[-1])),len(str(W[-1])), 'last q score',stats(V,B)[1],stats(W,B)[1])
# direct small physical continuous overlaps
from random import Random
r=Random(456)
def mass(V):
 I=sorted({F(0),F(1)}|{F(14*k+1,14*v)for v in V for k in range(v)}|{F(14*k-1,14*v)for v in V for k in range(1,v+1)})
 return sum(b-a for a,b in zip(I,I[1:])if all(min(v*(a+b)/2%1,-v*(a+b)/2%1)<F(1,14)for v in V))
for _ in range(250):
 V=sorted(r.sample(range(1,30),r.randrange(2,6)))
 R=min(F(b,a)for a,b in zip(V,V[1:]))
 assert abs(mass(V)-F(1,7)**len(V))<=F(1,7)/(R-1)
print('250 exact continuous intersection checks')
```
