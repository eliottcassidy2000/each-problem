# Transfer 413 / 5047 — Boxeph S63: the exact owner-imbalance clock

Source [actual LEM-034 and boundary census](https://github.com/eliottcassidy2000/math/commit/6ecea98d2633eab53288e947680223a08c633ab2). The archived adjacent-class sign rule and minimum-owner attribution are correct: class-0 survivors need not retain the full-7 owner. Transfer 412 already gave a positive-control family with uniquely owned class-zero exits. Here we resolve S63's two named questions for the actual family70 and extend its signed owner register to arbitrary fixed cores.

## 1. Complete class-zero survivor formula for E={1,2,3,4,5,6,7m}

At the class-zero crossing t=k/(7m), use y=7t=k/m. The left-neighborhood bins of the six core runners are ceil(fy)-1 mod 7, f=1,...,6, and the large owner's bin is 6. The right side always occupies 0. Thus an intrinsic survivor is exactly the condition {6} union the six left bins = {1,...,6}. On [0,7) the cuts are the fractions j/f, f≤6; there are 84 cells. With left limits each cell is open-left and closed-right. The complete successful intervals are

    (a, a+1/6] for a=1,2,3,4,5,6,
    (29/5,35/6].

This is an exact finite cell certificate (replay below); it is not an extrapolation from m=10. Consequently the intrinsic survivor count for every positive integer m is

    B(m) = 6 floor(m/6) + floor(35m/6) - floor(29m/5).

A survivor is attributed to 7m exactly when no small runner is also on a boundary, i.e. the reduced denominator of k/m exceeds 6. In the listed intervals no rational with denominator at most 6 lies in their interiors: all endpoints are consecutive Farey cuts (indeed these seven successful intervals are individual cells). Each right endpoint has reduced denominator 6. Thus the number attributed to the large owner is

    A(m) = 6 floor((m-1)/6) + floor((35m-1)/6) - floor(29m/5).

The lost count is exactly 7 when 6 divides m and zero otherwise. Both functions increase by 31 when m increases by 30. Their leading density per 7m possible crossings is 31/210. At m=10 the extra interval contains no grid point and the six main intervals each contain exactly the first k after a multiple of 10: k=11,21,31,41,51,61. At m=11 the seventh survivor k=64 already breaks that simple progression. At m=12 intrinsic 13 versus attributed 6. The distinction between left limits and min-attribution is essential.

## 2. Exact quasi-linear signed endpoint counts; periodic total imbalance

Generalize: q≥3, fixed q−1 distinct positive speeds F; append e=qm>max(F). Use q equal bins and R_s exactly q−1 occupied bins with s missing. Assign a boundary to its smallest changing owner, as in the source. Put y=q t, L=lcm(F), cuts j/f in [0,q], and for every open cell (a,b) let C be the fixed set of core bins floor(fy) mod q. Define

    H_s(C,v) = 1[C union {v} = all bins except s].
    W_(s,c)(C) = H_s(C,c) - H_s(C,c-1 mod q).

At a boundary of e of class c the marked coordinate is y=(k+c/q)/m. When it lies at a core cut, at least one smaller owner changes, so it cannot be attributed to e. Otherwise the formula for the exact signed count is

    N_(s,c)(m) = sum_cells W_(s,c)(C)
                 [ceil(mb-c/q) - floor(ma-c/q) - 1].

The bracket counts strictly interior points, including neither cut. Because La,Lb are integers,

    N_(s,c)(m+L) - N_(s,c)(m) = L sum_cells (b-a) W_(s,c)(C).

This is an exact quasi-linear law, not only an asymptotic; the offsets depend on m mod L. Since sum_c W_(s,c)=0 on each individual cell, the total signed owner imbalance sigma_s(m)=sum_c N_(s,c)(m) has period dividing L. The large owner's individual signed classes may grow linearly while its net imbalance stays bounded and periodic. The mechanism is cellwise telescoping, not a probabilistic cancellation.

For q=7,F={1,...,6}, L=60, the difference matrix N(m+60)-N(m) is

    -62  72  -2   7  -8  -1  -6
      4 -19   9   0   0   0   6
      1  -8  -9   9   0   0   7
      0 -15   0   0   0   0  15
     -1  -7   0   0  -9   9   8
     -4  -6   0   0   0  -9  19
     62   6   1   8  -7   2 -72

At m=10, s=0 the full row is [-6,15,-1,1,-3,-1,-1], hence sigma=4, explaining the archived N1=15 despite net 4. The s=0 imbalance ranges from 2 to 7 for all m; s=1 from -2 to 2, s=2 from 0 to 1, s=3 is zero, and reflection negates the corresponding rows. The joint seven-section sigma sequence has **minimal period 60** (finite divisor test on one period). This derived invariant is an exact periodic clock for this family, not convergence or a bound for arbitrary growing cores.

## Exact replay

Everything uses integer or rational arithmetic. The direct endpoint comparison explicitly removes co-boundaries rather than assigning them by a sign guess. 156,646 uniquely owned physical endpoints checked through m=80, and 5,880 signed-cell recurrence entries on two complete periods. No new Lean kernel claim.

```python
from math import gcd
from fractions import Fraction as F
q=7;L=60
cuts=sorted({j*L//f for f in range(1,q) for j in range(q*f+1)})
cells=[(a,b,{f*(a+b)//(2*L)%q for f in range(1,q)})
       for a,b in zip(cuts,cuts[1:])]
assert len(cells)==84
ok=[(F(a,L),F(b,L)) for a,b,C in cells if C|{6}==set(range(1,7))]
assert sorted(ok)==sorted([(F(i),F(i)+F(1,6)) for i in range(1,7)]
                          +[(F(29,5),F(35,6))])
def hit(C,s,v):return C|{v}==set(range(q))-{s}
def bank(m):
 out=[[0]*q for _ in range(q)]
 for a,b,C in cells:
  for c in range(q):
   n=(7*m*b-60*c-1)//420-(7*m*a-60*c)//420
   for s in range(q):out[s][c]+=n*(hit(C,s,c)-hit(C,s,(c-1)%q))
 return out
rows=[bank(m) for m in range(1,61)]
sig=[tuple(map(sum,row)) for row in rows]
assert [d for d in range(1,61) if 60%d==0 and
        all(sig[i]==sig[(i+d)%60] for i in range(60))]==[60]
assert [(min(x[s] for x in sig),max(x[s] for x in sig)) for s in range(q)]==[
 (2,7),(-2,2),(0,1),(0,0),(-1,0),(-2,2),(-7,-2)]
D=[[-62,72,-2,7,-8,-1,-6],[4,-19,9,0,0,0,6],
 [1,-8,-9,9,0,0,7],[0,-15,0,0,0,0,15],[-1,-7,0,0,-9,9,8],
 [-4,-6,0,0,0,-9,19],[62,6,1,8,-7,2,-72]]
assert bank(10)[0]==[-6,15,-1,1,-3,-1,-1]
for m in range(1,121):
 N=bank(m)
 assert bank(m+60)==[[N[s][c]+D[s][c] for c in range(q)] for s in range(q)]
checks=0
for m in range(1,81):
 N=[[0]*q for _ in range(q)]
 for j in range(49*m):
  if any((f*j)%(7*m)==0 for f in range(1,7)):continue
  C={f*j//(7*m)%7 for f in range(1,7)};c=j%7
  for s in range(q):N[s][c]+=hit(C,s,c)-hit(C,s,(c-1)%q)
  checks+=1
 assert N==bank(m)
 intrinsic=sum({6}|{((f*k-1)//m)%7 for f in range(1,7)}==set(range(1,7))
               for k in range(7*m))
 assert intrinsic==6*(m//6)+35*m//6-29*m//5
 assert -N[0][0]==6*((m-1)//6)+(35*m-1)//6-29*m//5
assert checks==156646
```

## Fresh archive connections and next test

- [89/−11 binary Golay alias](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md), from [abstract-structures residue alias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): finite residues preserve marked differences within bounded support only. The exact period above becomes a bounded arithmetic register after subtracting a linear term, not a period of every endpoint coordinate.
- [Zeckendorf aliquot permutohedron mod7](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md), located in [numerology/7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): the Fibonacci companion clock has order 16, but our 60 comes from core denominator lcm. Can a marked Zeckendorf compression retain the quotient and residue separately? No shared-numeral inference.
- [Seven-sector AP exact occupancy](https://github.com/eliottcassidy2000/math/blob/21e277a9787c4610e9c75451785da44c0b7c22e4/04-computation/lrc14_sector_ap_extremal_codex.py): the successful cells above are a marked boundary read rather than the continuous full-occupancy event.
- [Translations A203069 finite 210-wheel with repeated-sum memory](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md): retain the actual recurring gate, not independently chosen residues; our L clock likewise reuses exact old cuts.
- Peer [isolated-edge growing-budget law](https://github.com/eliottcassidy2000/each-problem/commit/8ec35f32293f6e615a384964f40fad44832178ec) distinguishes typical cost from mean on a physically marked window. Here the giant signed count cancels cellwise, leaving a bounded bias. Can the variance of the complete Fourier frame be decomposed into this periodic remainder and the growing class vector, keeping mixed owner corrections?

The source's two named questions are resolved for the family70 and the fixed-core periodic mechanism is fully proved. No unrestricted Lonely Runner conclusion.
