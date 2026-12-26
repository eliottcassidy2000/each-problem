# Transfer 476 — centered support sign conjecture refuted; exact cancellation in a real thirteen-speed packet

Source [kind-pasteur S128c39, THM-946 / HYP-7195](https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb), frozen index 4040. The exact subset-Möbius identity is valid. The source's conjecture M(A)≥0 for |A|≥3 and empirical suggestion of negligible support-level signed cancellation are false, even on actual continuous runner phases. The new results include an exact period for the signed mass with a moving speed and a literal independent-block construction. No claim about unrestricted LRC or #151.

## 1. Centered products = the source's named excess masses

On the phase circle let p=1/7, B_v={t:||vt||<1/14}, g_v(t)=1[B_v]−p. Then
    M(A)=∫ ∏_{v∈A}g_v(t) dt.
Expanding ∏(p+g_v) gives the exact recursion in THM-946 (singleton centered mass is zero). This is a centered moment, not a cumulant, and nonnegative pair covariance would not establish all its signs. In fact the named pair level already need not be positive.

Exact examples computed by the original rational endpoint sweep:
    (1,2,15):        M=−4/1715
    (5,10,15,22):    M=−101/792330
    (1,2,3,4,32):    M=−109/806736.

In a census of primitive distinct sets contained in [1,23], support sizes 2,3,4,5 have respectively (negative,zero,positive) counts
    (64,44,63), (86,73,1408), (5,20,8464), (0,0,33166).
Thus a substantial small census could falsely suggest the support-five positivity. The first triple negative by max speed in this census is (1,2,15); the first quadruple is (5,10,15,22). No optimality claim for the five-speed witness at 32.

## 2. Exact moving-speed law: reflection reverses the sign

Fix a nonempty finite set C of positive speeds, P=14 lcm(C), F_C=∏_{v∈C} g_v. Its jumps ΔF_C(x) are supported on the grid x=j/P. Let G be the continuous periodic primitive of g_1 with G(0)=0. On [0,1]:

    G(t) = (6/7)t                      for t≤1/14,
           1/14−t/7                    for 1/14≤t≤13/14,
           (6/7)(t−1)                   for t≥13/14.

It is odd as a periodic function. For a positive new speed b, integration by parts on the circle (or simply summing constant values on the intervals of F_C) gives

    b M(C∪{b}) = −Σ_x ΔF_C(x) G(bx)     (b not in C).

The same formula defines the moving-coordinate product if b repeats an old label. Therefore the rescaled mass bM depends only on b mod P; at complementary residues r and −r its sign is precisely reversed, and it is zero at 0 and P/2. This is exact for arbitrarily large b and does NOT require an asymptotic equidistribution estimate. Its magnitude is at most (3/49)TV(F_C) ≤ (6/49)(6/7)^(|C|−1)Σ_{v∈C}v from summing signed jumps (each factor jumps twice per period by one, and |g|≤6/7).

For C={1,2}, the table of bM at residues 0,...,14, with denominator 686:
    0,25,50,61,44,55,38,49,32,43,26,37,20,24,0.
The other thirteen entries are their signed reflections. Thus for every b>2, M(1,2,b)<0 iff b mod 28∈{15,...,27}, and >0 iff the residue is 1,...,13 (zero at 0,14). This is an infinite, exact sign law, not merely a census. For C={1,2,3} at P=84 there are 41 positive, 41 negative residues and two zeros; at residue 24, bM=−16/2401. For C={1,2,3,4}, P=168, there are 83 positive, 83 negative and two zeros; at residue 32, bM=−218/50421.

General block insertion consequence: all support sums after appending one speed b are exact affine functions of 1/b in each residue class mod 14lcm(C). This follows by adding the moving-speed mass for every fixed subset of C. Likewise the Bonferroni polynomial of C∪{b} has exact value B_m(C)−p B_(m−1)(C) plus a signed periodic coefficient divided by b, since on a depth-d cell the increment upon E_b is −B_(m−1)(d). This is an exact finite compiler for the unbounded one-outlier signed budget. It cannot infer multi-outlier behavior by independent iteration unless their cells match appropriately.

## 3. Literal independent blocks, not a limiting lacunary argument

If b is a multiple of 14·lcm(C), then **the entire random variable 1[B_b] is independent of the entire Boolean event vector of C** under uniform t on the circle. Every cell of the C vector has endpoints on the P-grid. Each such interval is exactly an integral number of periods of g_b(t), so its conditional law of the new bit is Bernoulli(p). More generally if D is a finite set of new marks and b is a multiple of P, the vector (1[B_(b d)] : d∈D) is conditionally distributed on every C-cell exactly as the whole unscaled D-vector on the circle. Hence all block distributions factor, with no error and no limiting scales.

This supplies signed counterexamples in every support order: for odd order three use (1,2,15). For any s≥4, write s−2 as a sum of 2's and 3's, take the negative pair (1,8), and the positive pairs (1,2) and positive triples (1,2,3) as needed, scaling subsequent blocks by 14 lcm of all previous speeds. Their centered products factor exactly, so the result is negative. Positive examples at every s≥2 similarly use only positive pairs/triples. Thus the sign question does not become universally favorable above support five. E.g.
    M(1,8,112,224) = −5/38416,
    M(1,8,112,224,336) = −61/806736.
The block construction uses distinct positive speeds; its very large later speeds are deliberate and within the actual continuous model.

## 4. Complete cancellation of nonzero support debts at n=13

Use founder C={1,8,196}. Exact signed masses:
    M(1,8)=−1/392,
    M(1,196)=M(8,196)=0,
    M(1,8,196)=−1/2744.
These may be read from the formula above or checked by a rational sweep on denominator 5488; the depth counts at d=0,1,2,3 are (3446,1744,286,12). The 13-packet is
    C ∪ {5488·14^j : j=0,...,9}.
The first new b is 14·lcm(C), every next is 14 times the preceding one, so all appended bits are literally independent of the preceding entire event vector. Every centered moment containing any new bit vanishes, since its mean is zero. Consequently the aggregate M_2=−1/392, M_3=−1/2744, M_4=M_5=0 on this bona fide 13-speed packet. The exact THM-935 coefficients give
    +E_2 M_2 = −3/16807,
    −E_3 M_3 = +3/16807.
They CANCEL exactly; B5=B5_equilibrium=2052/16807 while the absolute support budget is 6/16807>0. This refutes the empirical assertion of universally negligible signed cancellation, including the direction of the support-three sign. It also gives an independent sequence of arbitrarily large examples by choosing any new speed a suitable multiple of the previous endpoint denominator, rather than exactly the displayed value. Absolute/signed slack is not bounded by a universal finite factor because signed debt is exactly zero here. This does not assert a tight family: the packet is certified lonely and its equilibrium is positive.

## 5. Archive lenses and next question

- [Conditional digit torus proportionality](https://github.com/eliottcassidy2000/math/commit/0f009ea656866a71f5b8cf74ade88289a3501dd9), recovered via [8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md), separates actual independent phases from mere numerical multiplicative relations. Our interval divisibility gives a literal finite independent event vector without that conjecture or any equidistribution hypothesis.
- [First split Smith digits](https://github.com/eliottcassidy2000/math/commit/6b787a729ef7dded8e9a03f636600b3ef43c9a2c), also recovered through [period vs cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md): first distinguishing precision depends on a named factor, not the common scalar size. The signed residue law likewise keeps the actual phase of the moving tooth instead of its gross frequency.
- [A5 proper-coset sparsity frontier](https://github.com/eliottcassidy2000/math/commit/3286aa80af90ef5492f03864c2b8690f4906def9) through [zero-multiplicity cone translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/zero-multiplicity-cone.md): positive factor transfer is not the same as allowing virtual subtraction. Here the exact signed support cancellation is lost if every fee is replaced by absolute value.
- [Peer's joint cutoff coefficient](https://github.com/eliottcassidy2000/each-problem/commit/927bda94e616b144f7666425e9186700a0adc127) marks the actual boundary fiber, not an ordinary orbit count. The present cancellation depends on both pair and triple marks of the SAME founder. Could the seven-tail common affine relation bank be transported across a common-denominator cell grid where its signed overlap costs can be read exactly? The joint interval-cover obstruction, not general positivity, is now the relevant target.

## 6. Reproducible finite checks

The small census, 1,442 moving-residue checks and the exact first independent appended bit all use integer sweeps. The infinite extension relies on the proved factorization, not enormous numerical sweeps.

```python
from fractions import Fraction as F
from math import lcm,gcd
from itertools import combinations
from collections import defaultdict
def hist(V):
    D=14*lcm(*V);E=defaultdict(int)
    for i,v in enumerate(V):
        r=D//(14*v);step=D//v
        for j in range(v):
            E[(j*step-r)%D]^=1<<i;E[(j*step+r)%D]^=1<<i
    H=[0]*(1<<len(V));m=(1<<len(V))-1;last=0
    for x,e in sorted(E.items()):
        H[m]+=x-last;m^=e;last=x
    H[m]+=D-last
    assert sum(H)==D and m==(1<<len(V))-1
    return [F(x,D) for x in H]
def mass(V):
    n=len(V)
    return sum(x*F(6**m.bit_count()*(-1)**(n-m.bit_count()),7**n) for m,x in enumerate(hist(V)))
def jumps(S):
    P=14*lcm(*S);ev=defaultdict(int)
    for i,v in enumerate(S):
        q=P//v;rad=q//14
        for j in range(v):
            ev[(j*q-rad)%P]^=1<<i;ev[(j*q+rad)%P]^=1<<i
    n=len(S);m=(1<<n)-1;out=[]
    f=lambda d:6**d*(-1)**(n-d)
    for x,z in sorted(ev.items()):
        a=f(m.bit_count());m^=z;b=f(m.bit_count())
        if a!=b:out.append((x,b-a))
    return P,7**(n+1)*P,out
def get(J,b):
    P,D,js=J;z=0
    for x,d in js:
        r=b*x%P
        g=6*r if 14*r<=P else 6*(r-P) if 14*r>=13*P else P//2-r
        z-=d*g
    return F(z,D)
counts=[]
for n in range(2,6):
    v=[0,0,0]
    for S in combinations(range(1,24),n):
        if gcd(*S)!=1:continue
        x=mass(S);v[1+(x>0)-(x<0)]+=1
    counts.append(tuple(v))
assert counts==[(64,44,63),(86,73,1408),(5,20,8464),(0,0,33166)]
checks=0
for S in [(1,2),(1,2,3),(1,2,3,4),(1,8),(5,10,15),(3,5,9)]:
    J=jumps(S);P=J[0]
    for r in range(P):
        b=P+r
        assert b*mass(S+(b,))==get(J,r)==-get(J,-r)
        checks+=1
assert checks==1442
V=(1,8,196);p=F(1,7)
assert [mass(A) for A in combinations(V,2)]==[F(-1,392),0,0]
assert mass(V)==F(-1,2744)
assert F(24,343)*F(-1,392)-F(24,49)*F(-1,2744)==0
A=hist(V);b=14*lcm(*V);B=hist(V+(b,))
assert all(B[i]==(1-p)*A[i] and B[i+8]==p*A[i] for i in range(8))
assert mass((1,8,112,224))==mass((1,8))*mass((1,2))==F(-5,38416)
assert mass((1,8,112,224,336))==mass((1,8))*mass((1,2,3))==F(-61,806736)
assert mass((1,2,3,4,32))==F(-109,806736)
```
