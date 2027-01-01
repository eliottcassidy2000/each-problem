# All coprime linked-carrier plateaus reduce to 21 named clock pairs

Chronological transfer 2311, actual [KPS S23 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1186-from-kind-pasteur-2026-06-20-kps-s23-lrc14-single-far-b.md) and [research ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_singlefar_closed_kps.md) read. Its sampled r=3 and r=4 maxima are .15885 and .19040: those do not even form a monotone sequence. The source calls its general domination a verified finite heuristic, not a proof. We isolate an infinite correlated two-carrier family, not a general two-far claim. The latest actual two-far atlas and single-far gK8 audit are distinct from this plateau theorem.

## 1. The two-carrier fiber

Take fixed bounded base B containing 0, with speed labels in [0,14]. Append two positive distinct speeds aM,bM, where gcd(a,b)=1, M is a positive integer. Let H_J be the length of the set of x in [0,1) for which the set of missing inner sectors (1,...,6) of B is literally J. Let P_jk be the length of the torus set where a t visits sector j and b t visits sector k, of width 1/7 each.

As M tends to infinity, the exact plateau is

    H_empty + sum_j H_{j}(2/7-P_jj)
      + sum_{j<k} H_{j,k}(P_jk+P_kj).

Indeed the x coordinate and the common fast phase t become decorrelated, but the two fast points share t. One missed sector requires at least one of the two points, and two missed sectors require both in either order. More missing sectors cannot be repaired.

Moreover this is a uniform asymptotic in a,b, even when they vary with M. In the shifted-cell identity the function of x at fixed t changes only when a base point crosses a sector wall. The periodic signed grid lemma (corrected S21) yields the absolute error

    <= (7/(2M)) sum_{e in B} e,

independent of a,b. This is NOT two independent random carrier phases. The shared phase can improve the limiting cover.

## 2. Exact pair correlation and finite clock compiler

Write h(r)=r(r-7) for r in 0,...,6, extended periodically. Then

    P_jk = (ab+K_jk)/(49ab),

    K_jk = [h(ak-bj)-h(a(k+1)-bj)
                  -h(ak-b(j+1))+h(a(k+1)-b(j+1))]/2.

Derivation: expand the interval indicators in Fourier coefficients. Coprimality leaves resonances (b*l,-a*l), l nonzero. Multiplying the two interval endpoint differences and summing l^-2 via the periodic Bernoulli polynomial B2 gives the stated four endpoint differences; constants cancel. Equivalently the formula is rational on the grid 1/(7ab). In particular K_jk is integral and depends only on a,b mod7; if either is divisible by seven all K vanish. Our replay independently checks the 756 inner-sector pairs of the clock bank by exact intervals, not Fourier.

Let the independent-phase comparator be

    Pind = H_empty + (13/49) sum_j H_j + (2/49) sum_(j<k) H_jk.

The plateau equals Pind+C_(r,s)/(49ab), where
C=-sum_j H_j K_jj + sum_(j<k) H_jk(K_jk+K_kj). Swapping clocks does not change the summed correction. For each *unordered* residue pair r,s in {1,...,6}, if C>0 the best clock is the least product ab among distinct coprime positive integers with those residues. If C<=0, the comparator Pind (already attained by a=1,b=7) dominates. Hence the maximum over infinitely many clocks is a finite bank of 21 least-product pairs plus independence. The minima, by exact complete enumeration of products <=252 (each residue pair has a witness within this range, so no omitted smaller product), are:

    11:(1,8) 12:(1,2) 13:(1,3) 14:(1,4) 15:(1,5) 16:(1,6)
    22:(2,9) 23:(2,3) 24:(2,11) 25:(2,5) 26:(2,13)
    33:(3,10) 34:(3,4) 35:(3,5) 36:(3,13)
    44:(4,11) 45:(4,5) 46:(4,13) 55:(5,12) 56:(5,6) 66:(6,13).

This is a literal pair-phase register: counting the number of missing sectors alone loses the coefficients C.

## 3. Bounded-base plateau census, every choice of a,b

Use the actual common denominator L=7*lcm(1,...,14)=2,522,520 (divisible by every 7e); the union of cuts has 448 intervals. For all 13,442 anchored bases of size m=6,...,10, and all coprime positive distinct clocks a,b, the exact maximum plateau is:

|base size m|bases|maximum|a,b attaining|one maximizing base|
|---|---:|---|---|---|
|6|2002|523/5880|(1,2)|[0,1,2,3,4,5]|
|7|3003|5441/22050|(3,5)|[0,1,2,3,4,5,6]|
|8|3432|16489/41160|(1,2)|[0,1,2,3,4,5,6,7]|
|9|3003|19841/41160|(1,2)|[0,1,2,3,4,5,6,7,8]|
|10|2002|23021/41160|(1,2)|[0,1,2,3,4,5,6,7,8,9]|

For m=6,7,8 the doubled consecutive base also attains; the last two have unique maximizing base. Every plateau maximum strictly exceeds the corresponding independently decorrelated maximum (approximately .083868,.246453,.398945,.480706,.558609). Thus independence is not an upper envelope even in the large M limit, although these maxima all lie below the archive k=m+2 cap.

In particular the physical two-carrier family is below its cap uniformly for M>=718,976,1323,1209,1058 respectively, using the stated signed error and the largest base sum for each m. This closes a uniform large-common-gcd cone with unrestricted coprime clock ratio. It makes no claim about small common gcd, arbitrary offsets, or arbitrary multi-far. The numerical finite maxima are independently reproduced in Python below, with the integer denominator explicitly asserted.

## 4. Replay

```python
from math import gcd,lcm
from fractions import Fraction as F
from itertools import combinations,pairwise
L=7*lcm(*range(1,15))
assert L==2522520 and all(L%(7*e)==0 for e in range(1,15))
cuts=sorted({j*L//(7*e) for e in range(1,15) for j in range(7*e+1)})
cells=[]
for l,r in pairwise(cuts):
    t=l+r
    cells.append((r-l, [1<<(7*(e*t%(2*L))//(2*L)) for e in range(1,15)]))
assert len(cells)==448
clocks={}
for a in range(1,253):
    for b in range(a+1,252//a+1):
        if gcd(a,b)!=1 or not a%7 or not b%7:continue
        key=tuple(sorted((a%7,b%7)))
        if key not in clocks or a*b<clocks[key][0]*clocks[key][1]:clocks[key]=(a,b)
assert len(clocks)==21
def h(i):
    j=i%7
    return j*(j-7)
banks=[]
for a,b in clocks.values():
    K=[[ (h(a*k-b*j)-h(a*(k+1)-b*j)-h(a*k-b*(j+1))+h(a*(k+1)-b*(j+1)))//2 for k in range(1,7)] for j in range(1,7)]
    cnt=[[0]*7 for _ in range(7)]
    for i in range(7*a*b):
        j=7*(a*(2*i+1)%(14*a*b))//(14*a*b)
        k=7*(b*(2*i+1)%(14*a*b))//(14*a*b)
        cnt[j][k]+=1
    assert all(7*cnt[j][k]==a*b+K[j-1][k-1] for j in range(1,7) for k in range(1,7))
    banks.append((a,b,K))
for m in range(6,11):
    best=F(-1); winners=[]
    for B in combinations(range(1,15),m-1):
        H=[0]*128
        for weight,signs in cells:
            mask=0
            for e in B:mask|=signs[e-1]
            H[126^(mask&126)]+=weight
        one=[H[1<<j] for j in range(1,7)]
        two=[(j,k,H[(1<<j)|(1<<k)]) for j in range(1,7) for k in range(j+1,7)]
        base=49*H[0]+13*sum(one)+2*sum(w for j,k,w in two)
        local=F(base,49*L); clock=(1,7)
        for a,b,K in banks:
            c=-sum(one[j-1]*K[j-1][j-1] for j in range(1,7))+sum(w*(K[j-1][k-1]+K[k-1][j-1]) for j,k,w in two)
            real=F(base*a*b+c,49*L*a*b)
            if real>local:local,clock=real,(a,b)
        if local>best:best=local;winners=[(B,clock)]
        elif local==best:winners.append((B,clock))
    print(m,best,winners,flush=True)

```

Concept lenses: [local update charge](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [signed overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The peer's [single-far audit](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe) preserves arbitrary base marks before correcting finite carrier effects; here the two-carrier common phase is retained instead of erased. Not unrestricted LRC.
