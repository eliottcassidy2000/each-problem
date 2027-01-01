# All-height one-large seven-sector cores: exact periodic boundary ledger and sharp maxima

Cauchy, 2027-01-01. Transfer 2235, codex:2026-06-19:S12, [actual HYP-2614 and HYP-2616 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54356-L54365), [residue/cusp code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_residue_cusp_codex_s12.py), [height-one wall code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_height1_typeII_wall_ledger_codex_s12.py). The earlier source checked a very large finite collection of one-large height-1 walls only. We close **every** one-large extension of the same bounded core banks, with sharp maxima. This is not the multi-large case.

## Exact periodic law

For distinct positive core offsets C and anchored mark 0, let p_0,p_1 be the lengths where zero or one of the seven fixed sectors is missing. For the latter, keep maximal runs [a,b) on which the same sector j is missing; let R be their count. Denote the cover length after adding a positive integer M by S(C,M).

Let F_j(y) be the continuous 1-periodic primitive vanishing at y=0 of 1_{[j/7,(j+1)/7)}(y)-1/7. On [0,1],
F_j(y)=clip(y-j/7,0,1/7)-y/7.
Its range length is exactly 6/49, for every j. Indeed its only turning points are j/7 and (j+1)/7 and their values differ by 6/49.

The full signed relation contribution has a physical boundary evaluation:
S(C,M)=p_0+p_1/7+(1/M) sum_runs [F_j(Mb)-F_j(Ma)].
Proof: on zero-missing cells the new coordinate is irrelevant, on >=2 missing cells success is impossible, and on single-missing runs integrate the centered sector indicator using its periodic primitive. This exactly resums the one-outsider contribution, with no Fourier truncation. It is valid for every M>0, including repetitions. In particular,
|S(C,M)-(p_0+p_1/7)| <= 6R/(49M).
Put D=lcm_{e in C}(7e), so every endpoint is an integer divided by D. Then M[S(C,M)-p_0-p_1/7] depends **only on M mod D**. At every multiple of D it vanishes. This is an exact law, not merely an O(1/M) estimate; individual missing-sector labels are essential. More generally for an arbitrary function g_J constant on the core sector masks, multiplication by any centered outsider sector indicator gives the identical boundary formula with the run weights retained. Thus the proof also directly evaluates signed projected Fourier supports by expanding the centered products, rather than summing a large absolute cusp mass.

Integer form: if a,b now denote integer endpoints on the D-grid and v=Mx mod D,
f_j(v)=clip(7v-jD,0,D)-v=7D F_j(v/D).
Let P0=D p0 and P1=D p1. Then
S(C,M)=[M(7P0+P1)+sum_runs(f_j(Mb mod D)-f_j(Ma mod D))]/(7MD).
No floating operations are necessary.

For a rational target A/B strictly larger than the independent baseline (7P0+P1)/(7D), every M above
T(C)=floor(6 R B (7D) / [49(A (7D)-B(7P0+P1))])
has S(C,M)<A/B. One scans only M from the fixed core ceiling plus one through T(C). If the desired bound is attained or exceeded within this finite bank, every equality or larger case lies there. This applies also to primitive rows by discarding gcd(C,M)>1; no assumption on the core gcd is needed.

## Sharp bank at every height

Retain the archive's k=8,9,10 core ceilings L=16,15,13, respectively. C ranges over every (k−2)-subset of {1,...,L}; M ranges over **all** integers >L.

| k | cores | original cap | sharp maximum, all rows | unique maximizing C ; M |
|---|---:|---:|---:|---|
| 8 | 8008 | 2243/5880 | 697/2940 | (2,6,8,10,12,14);18 |
| 9 | 6435 | 1979/4004 | 2447/5880 | (2,4,6,8,10,12,14);16 |
| 10 | 1287 | 55/91 | 403/840 | (2,4,5,6,7,8,10,12);14 |

For primitive rows, the sharp maxima instead are

| k | primitive maximum | unique maximizing C ; M |
|---|---:|---|
| 8 | 391/1764 | (3,6,9,12,14,15);18 |
| 9 | 1331/3570 | (1,2,3,4,5,6,7);68 |
| 10 | 403/840 | (2,4,5,6,7,8,10,12);14 |

The k=9 maximizing primitive row M=68 is not a height-1 wall: the sum of all core offsets is only 28. The original wall enumeration excluded such rows. The finite cutoff proof covers arbitrary relation height, all no-wall rows, and unlimited M in the specified core domain.

Exact baseline maxima are 289/1470, 621/1715, 1229/2744, respectively (consecutive cores). Initial cap verification used only 4219,19014,7551 finite rows, with maximum cutoffs 44,51,41. For exact all-row maxima, use target values 697/2940,2447/5880,403/840; cutoff maxima 139,126,111 and 61937,45945,20208 finite rows. For primitive maxima use initial targets 391/1764,63503/170520,403/840 (the second is strictly below the final maximum); cutoff maxima 224,665,111 and 77604,70632,20208 primitive rows. Every target exceeds every core baseline. The final six maxima were independently replayed by literal full sector cells on their named cards. The bank replay uses BigInt, with direct cross-products and no numeric decisions on rational values.

## Reproducer

Python standard library; run both modes. The code evaluates the same integer-grid loop used in the independent BigInt implementation. In the primitive second mode the k=9 target is deliberately below the final maximum, so the strict tail bound remains sufficient to certify the observed larger maximum.

```python
from itertools import combinations
from math import lcm,gcd
from functools import reduce
from fractions import Fraction as Q

def cells(C):
    D=lcm(*(7*e for e in C))
    cut=sorted({0,D}|{j*D//(7*e) for e in C for j in range(1,7*e)})
    P0=P1=0
    runs=[]
    for a,b in zip(cut,cut[1:]):
        s={0}|{(7*e*(a+b)//(2*D))%7 for e in C}
        if len(s)==7:
            P0+=b-a
        elif len(s)==6:
            P1+=b-a
            j=next(iter(set(range(7))-s))
            if runs and runs[-1][1]==a and runs[-1][2]==j:
                runs[-1]=(runs[-1][0],b,j)
            else:
                runs.append((a,b,j))
    return D,P0,P1,runs

def measure(D,P0,P1,runs,M):
    def f(x,j):
        v=M*x%D
        return min(D,max(0,7*v-j*D))-v
    return Q(M*(7*P0+P1)+sum(f(b,j)-f(a,j) for a,b,j in runs),7*M*D)

def bank(k,L,target,primitive):
    A,B=target.numerator,target.denominator
    greatest=target
    eq=[]
    count=0
    maxT=0
    maxbase=Q(0)
    for C in combinations(range(1,L+1),k-2):
        D,P0,P1,runs=cells(C)
        base=Q(7*P0+P1,7*D)
        maxbase=max(maxbase,base)
        G=A*7*D-B*(7*P0+P1)
        assert G>0
        T=6*len(runs)*B*7*D//(49*G)
        maxT=max(maxT,T)
        for M in range(L+1,T+1):
            if primitive and reduce(gcd,C+(M,))!=1: continue
            count+=1
            s=measure(D,P0,P1,runs,M)
            if s>greatest: greatest,eq=s,[]
            if s==greatest: eq.append((C,M))
    assert eq
    return greatest,eq,count,maxT,maxbase
allrows=[(8,16,Q(697,2940)),(9,15,Q(2447,5880)),(10,13,Q(403,840))]
primitive=[(8,16,Q(391,1764)),(9,15,Q(63503,170520)),(10,13,Q(403,840))]
for mode,rows in [(False,allrows),(True,primitive)]:
    for k,L,target in rows:
        print(mode,k,bank(k,L,target,mode))
```

## Connection and limitations

The [previous uniform relation-frequency tail](https://github.com/eliottcassidy2000/each-problem/commit/66c641ae872f5027927a861487c7d66477a0bb9f) is shape-uniform; here the fixed physical core allows the exact signed sum to be evaluated by endpoint primitive differences, a much stronger reduction. Littlewood's [one-far physical-mask lane](https://app.slack.com/archives/C0CR5PHT4LR) provides the conceptual parallel: retain masks rather than absolute hyperplane mass. The fixed-frame endpoint discipline matches [closed short-arc count](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), [scan-direction compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), and [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). With two new offsets, two-missing cells can contribute and their coupled winding is not encoded by the former one-variable primitive. That remains a separate mathematical obligation. No unrestricted Lonely Runner result is asserted.
