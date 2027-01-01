# S35 transfer: sharp periodic tail tariff and exact physical compensation

**Scope.** All integer one-tail cores C_{h,r}=([1,13] minus {6,h}) union {r}, h!=6 and r>=14, at clearance threshold 1/14. Both the exact all-tail first and second minima and the separated new-mouth mass minima are computed. This extends the scoped source, not the unrestricted near-collar conjecture or Lonely Runner.

## Sources and priority

Read the actual [THM-542](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-542-lrc14-one-tail-mouth-retention.md), [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_one_tail_mouth_retention_theorem_codex_s35.py), and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_one_tail_mouth_retention_theorem_codex_s35.out). THM-542 already proves that only (10,20) is below Q=426/35035 via 863 finite checks and a coarse comb bound. Later [THM-543](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-543-lrc14-one-replacement-ap-tail.md) generalizes that conclusion to all two-hole one-replacement rows. Neither is new here.

The useful additional information is an exact signed periodic coefficient instead of a symmetric error bound, exact infinite-tail ranks per hole, and a separate physical compensation certificate (outside the old four mouths) which requires only ten old-mouth intersection checks. It uses the [S34 transfer](https://github.com/eliottcassidy2000/each-problem/commit/b55b0ce14cb4ea4060ca66dec60ac2c5e15f96a4) for the centered periodic primitive and the literal mouth damage register.

## 1. Exact signed periodic coefficient

For base B_h=[1,13] minus {6,h}, let G_h=G(B_h) be its strictly safe set and M_h=measure(G_h). Write the disjoint components using their rational endpoints on D_h=lcm(14, all reduced endpoint denominators), as (l/D_h,u/D_h). Let L_h=sum(u-l), so M_h=L_h/D_h.

Set

    psi_D(x)=7 (min(v,D/14)+max(0,v-13D/14)) - v,
    v=x mod D.

The continuous periodic primitive psi_D(Dt)/(7D), extended to all real t, has derivative equal almost everywhere to the indicator of distance <=1/14 from the integers, minus 1/7. It is odd and 1-periodic. This is a direct two-tooth integration, not a Fourier approximation.

For any positive integer r the exact tail measure is

    F_h(r)=6M_h/7 + P_h(r)/(7D_h r),
    P_h(r)=sum_{(l,u)} [psi_D(r l)-psi_D(r u)].

Thus P_h is an integer odd periodic function of r with period dividing D_h. Derivation: the bad measure on a component is its length/7 plus the difference of the centered primitive at its endpoints after multiplying by r, divided by r. Subtract from the component length and sum. Reflection in r makes the positive and negative extrema opposite, attained on negated residue classes. This applies to any finite union of rational intervals, without relying on near-AP structure.

Exact certificate (h, D_h, P_min, sharp absolute tariff A_h=-P_min/(7D_h), minimizing residues, improved cutoff):

     1 |   24024 |  -101064 |     4211/7007 | 3012 | 11
     2 |   24024 |  -109512 |       351/539 | 6708 | 32
     3 |   72072 |  -384228 |      821/1078 | 5265 | 18
     4 |   48048 |  -272688 |       437/539 | 46020 | 52
     5 |  120120 |  -884520 |         81/77 | 100620 | 41
     7 |  720720 | -5191368 |     2377/2310 | 380172 | 16
     8 |  168168 |  -961848 |   40077/49049 | 126150 | 25
     9 |  336336 | -2179620 | 181635/196196 | 140158 | 21
    10 |  504504 | -3043248 |    9754/11319 | 242580 | 56
    11 |  152880 | -1248936 |     4003/3430 | 11804,113724 | 22
    12 |   70070 |  -319384 |   12284/18865 | 35113 | 26
    13 |  388080 | -3096456 |   11729/10290 | 156,70716,141276,211836 | 36

All 2,629,046 residues were examined, using only the named interval endpoint integers. In every case the least period is exactly D_h. In the ten cases with a unique minimum, a smaller period is immediately impossible. In h=11 and 13 the complete two/four minimum-residue sets are not invariant under the relevant proper period shifts D_h/2 (or D_h/4), likewise excluding any proper divisor. Equivalently the replay below directly tests every prime-factor reduction of the period.

The absolute tariff is sharp over r>=14 (any maximizing/minimizing residue repeats arbitrarily far out):

    |r(F_h(r)-6M_h/7)| <= A_h.

In contrast to the source 2c_h/(7r) comb error, this exact endpoint coefficient gives R_h=ceil(A_h/(6M_h/7-Q)). The 12 cutoffs in the final column leave exactly 191 rows r>=14, rather than 863. All 191 give the same unique below-Q exception (10,20). The numeric improvement is not a new proof of the source's already established threshold; it supplies sharp periodic statistics and exact ranked values below.

## 2. True all-r first and second distinct minima per hole

The original finite scan reports its best within the cutoff at level Q, not necessarily the infinite-tail rank. For each h, a candidate second distinct value S_h<6M_h/7 can be certified against all r at once: as soon as r>A_h/(6M_h/7-S_h), the lower bound is strictly greater than S_h. Checking the finitely many earlier integer r establishes both entries, including ties.

The third column below is the first excluded r from the strict second-minimum tail bound (using the certified candidate); each first minimum is unique, second distinct value unique except h=13.

    h | r:min F_h                | r:second distinct F_h        | tail from
    1 | 17:355/6188 | 15:303/5005 | 79
    2 | 17:27/1547 | 23:43/2093 | 53
    3 | 17:335/7956 | 31:48197/1117116 | 64
    4 | 46:335/23023 | 19:911/57057 | 69
    5 | 19:163/6006 | 52:12/385 | 158
    7 | 14:77771/2522520 | 21:129251/2522520 | 38
    8 | 16:6163/336336 | 24:207/7007 | 51
    9 | 18:10837/504504 | 27:17557/504504 | 42
    10 | 20:3859/420420 | 30:4282/315315 | 62
    11 | 22:1543/60060 | 33:30377/840840 | 40
    12 | 24:241/12012 | 36:71/2860 | 51
    13 | 26:115/6006 | 39,52:74/3003 | 59

In particular, **global second distinct value in this entire infinite family** is (h,r)=(10,30) with 4282/315315, only 64/45045 above Q. It surpasses the unique winner at (10,20) by 61/13860. There are no other equalities to either value. This provides an exact robustness gap for the original threshold rather than an existence-only certificate.

## 3. Physical compensation outside the old mouths

Let U be the four literal drop-6 safe intervals; measure(U)=7/858. All bases B_h are subsets of the drop-6 core, so U is contained in G_h. Write V_h=G_h minus U, the new reservoir, as intervals up to null endpoints. Define

    N_h(r)=measure(V_h minus D_r),
    O(r)=measure(U minus D_r),
    F_h(r)=N_h(r)+O(r).

These are the same physical clock r charged to the disjoint reservoirs. No independence is assumed. In particular one cannot replace O(r) with an unconditional average on the exceptional small r. The centered primitive above integrates each part independently. Its oscillation as a function of phase is 6/49, so a reservoir V of c components obeys

    N_V(r) >= (6/7) measure(V) - 6c/(49r).

This improved universal interval tariff follows from the difference of two values of the centered primitive, rather than charging each partial period separately.

For the below-Q test, let R'_h=ceil((6c_V/49)/((6/7)measure(V_h)-Q)). All denominators here are positive for the twelve bases. This leaves a mere 225 rows at which N_h may be below Q; in seven of the twelve hole lanes it never is. The table also records the exact *global* minimum of N_h independently of the old-mouth survivor. For this second ranking, compare against its candidate using the same inequality with Q replaced by the candidate value and use a strict cutoff; these are finite integers reported in the final column.

    h | measure(V_h) | c_V | R'_h | minimizing r : min N_h | tail from for min
    1 | 1/14 | 2 | 5 | 15:11/210 | 28
    2 | 11/364 | 2 | 18 | 17:1/68 | 22
    3 | 46/819 | 4 | 14 | 31:958/25389 | 48
    4 | 97/4004 | 4 | 57 | 19:73/6916 | 48
    5 | 103/2860 | 8 | 53 | 19:87/4004 | 108
    7 | 4319/51480 | 6 | 13 | 14:57191/2522520 | 15
    8 | 950/21021 | 4 | 19 | 16:263/25872 | 18
    9 | 3273/56056 | 6 | 20 | 18:47/3528 | 21
    10 | 1520/63063 | 4 | 58 | 20:1/980 | 25
    11 | 57523/840840 | 10 | 27 | 22:27/1540 | 30
    12 | 7561/210210 | 6 | 40 | 24:1/84 | 39
    13 | 109121/2522520 | 12 | 59 | 26:1/91 | 57

Exactly ten rows have N_h(r)<Q. They are the **only** rows at which any old-mouth mass is needed to certify the source threshold. For these ten, retain the exact old survivor rather than a coarse damage upper bound:

    h,r | new mass | old survivor | total
    4,19 | 73/6916 | 5/924 | 911/57057
    4,38 | 69/5852 | 32/4389 | 335/17556
    4,42 | 893/84084 | 7/858 | 1579/84084
    4,46 | 1087/92092 | 1/364 | 335/23023
    8,16 | 263/25872 | 7/858 | 6163/336336
    10,20 | 1/980 | 7/858 | 3859/420420
    10,30 | 263/48510 | 7/858 | 4282/315315
    10,40 | 6191/630630 | 43/10920 | 2669/194040
    12,24 | 1/84 | 7/858 | 241/12012
    13,26 | 1/91 | 7/858 | 115/6006

All but (10,20) pay the compensation and exceed Q. The winner retains all four mouths, with N=1/980, consistent with THM-542.

This is a distinct finite proof certificate: 225 exact new-mass tests plus 10 old-mouth reads, not the source's 863 total-mass cuts. The new-mass minima can occur at different r from the full-mass minima (h=1,3,4), so merely retaining a scalar minimum of the reservoir does lose the marked phase. The physical register is required even in this simple one-tail family.

## 4. Reproducibility

The following Python 3 certificate computes all interval grids, periodic extrema, threshold and rank cutoffs. Every arithmetic comparison is exact. Periodicity may be reduced by testing prime divisor shifts of D, but the minimizing residue sets already prove least period as explained.

```python
from math import gcd,lcm,ceil,floor
from fractions import Fraction as F
from collections import Counter
Q=F(426,35035)
U=[(F(29,182),F(9,56)),(F(29,168),F(27,154)),
   (F(127,154),F(139,168)),(F(47,56),F(153,182))]
def base(h):
    C=[v for v in range(1,14) if v not in (6,h)]
    W=sorted({F(0),F(1)}|{F(14*k+s,14*v)%1
               for v in C for k in range(v) for s in (-1,1)})
    I=[]
    for a,b in zip(W,W[1:]):
        t=(a+b)/2
        if any(min(v*t%1,-v*t%1)<=F(1,14) for v in C):continue
        if I and I[-1][1]==a:I[-1]=(I[-1][0],b)
        else:I.append((a,b))
    return I
def grid(I):
    D=lcm(14,*(x.denominator for ab in I for x in ab))
    A=[(int(a*D),int(b*D)) for a,b in I]
    return D,A,sum(b-a for a,b in A)
def correction(D,A,r):
    def psi(x):
        u=x%D
        return 7*(min(u,D//14)+max(0,u-13*D//14))-u
    return sum(psi(r*a)-psi(r*b) for a,b in A)
def value(D,A,L,r):
    return F(6*L*r+correction(D,A,r),7*D*r)
def subtract(I,U):
    for x,y in U:
        J=[]
        for a,b in I:
            if b<=x or a>=y:J.append((a,b));continue
            if a<x:J.append((a,x))
            if y<b:J.append((y,b))
        I=J
    return I
def rank(rows):
    labels={}
    for f,r in rows:labels.setdefault(f,[]).append(r)
    return sorted((f,sorted(rs)) for f,rs in labels.items())
full_tests=new_tests=0
below=[];compensation=[]
for h in range(1,14):
    if h==6:continue
    I=base(h);D,A,L=grid(I)
    # reflection pairs double the first half
    P=[2*correction(D,A[:len(A)//2],r) for r in range(D)]
    assert all(P[(-r)%D]==-P[r] for r in range(D))
    p=min(P);where=[r for r,x in enumerate(P) if x==p]
    assert max(P)==-p
    tariff=F(-p,7*D);mean=F(6*L,7*D)
    cut=ceil(tariff/(mean-Q))
    for r in range(14,max(14,cut)):
        full_tests+=1;f=value(D,A,L,r)
        if f<Q:below.append((h,r,f))
    first=rank([(value(D,A,L,r),r) for r in range(14,129)])
    assert first[1][0]<mean
    end=floor(tariff/(mean-first[1][0]))+1
    results=rank([(value(D,A,L,r),r) for r in range(14,max(129,end))])
    print(h,D,p,tariff,where,cut,results[:2],end)
    V=subtract(I,U)
    E,B,K=grid(V);T=F(6*K,7*E);bound=F(6*len(B),49)
    cut2=ceil(bound/(T-Q))
    DU,AU,LU=grid(U)
    for r in range(14,max(14,cut2)):
        new_tests+=1;n=value(E,B,K,r)
        if n<Q:compensation.append((h,r,n,value(DU,AU,LU,r),n+value(DU,AU,LU,r)))
    firstN=rank([(value(E,B,K,r),r) for r in range(14,129)])[0]
    assert firstN[0]<T
    endN=floor(bound/(T-firstN[0]))+1
    rankN=rank([(value(E,B,K,r),r) for r in range(14,max(129,endN))])
    print("new:",h,F(K,E),len(B),cut2,rankN[0],endN)
assert full_tests==191 and below==[(10,20,F(3859,420420))]
assert new_tests==225 and len(compensation)==10
assert [(h,r,t) for h,r,n,o,t in compensation if t<Q]==below
print(compensation)
```

Independent audit confirms all 2,629,046 residues, least periods, signed extrema, 191 cutoff rows, and all first/second ranks. Finite compensation table and its separate interval method are additionally checked. The arithmetic is exact, and the proof cuts off all integer tails, rather than extrapolating from a finite band.

## Follow-up

For two added clocks r,s, the old/new decomposition remains exact, but the joint surviving comb is not a product of marginals. The next question is whether an analogous sharp periodic endpoint register for the *combined* two-comb union can price the compensation, with r and s allowed to share a large gcd. This targets THM-544/HYP-2655 without pretending that two single-clock error bars imply full decorrelation, or that the general arbitrary-core problem is settled.
