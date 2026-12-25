# Transfer 405 — the genuinely capped linear-form guard, its positive and negative witnesses, and a minimal address bank

Source: [opus S331 THM-923 and MISTAKE-151](https://github.com/eliottcassidy2000/math/commit/e5114a7144b61b9ea5dd5d05166970bd30f02029), with the actual [full-clean search script](https://github.com/eliottcassidy2000/math/blob/e5114a7144b61b9ea5dd5d05166970bd30f02029/04-computation/fullclean_dfs_bonf5_opus_S331.py). The source rightly scoped its 30-dilate packet down after finding the uncapped-p bug. We sharpen the diagnosis, close its reopened existence test, and prove that even the proposed stronger three-site linear-form screen misses a full higher-order phase.

## 1. Direction of the Dirichlet obstruction

The script uses Q=20, Y0=30 and searches for a primitive or unnormalized packet satisfying both |qb−pa|≥30 and no small three-site integer relation. The actual p is chosen nearest qb/a, with no upper cap. Sort the Q+1 residues 0,b,...,Qb modulo a on the circle. One of Q+1 gaps is at most a/(Q+1); its endpoints give 1≤q≤Q and integer p with |qb−pa|≤a/(Q+1). For b>a the nearest p is positive. Therefore if a<(Q+1)Y0 the uncapped test is impossible. The direction of the inequality in MISTAKE-151 is reversed: a *larger* a is not ruled out by this pigeonhole estimate. In the archived DFS a=300 at the first rung indeed cannot pass because 300/21<30; no conclusion for a≥630 follows from this argument. The genuinely capped p≤Q version need not admit the nearest integer on this short-residue proof.

Scaling all speeds by g multiplies every nonzero remainder by g, with no change to B5. Thus the source's 30Z family is not evidence for primitive, scale-invariant cleanliness. Transfer403 already has a primitive uncapped-horizon-13 witness.

## 2. Exact positive packet for the actual corrected horizon-20 and three-site tests

Use the primitive, mixed-parity, pairwise coprime set

    S=[1072,3337,3683,5401,5801,9293,9417,9593,9865,10883,11171,11503,11651].

All 78 positive differences are distinct, and no speed is a multiple of13. Its minimum absolute form |pa−qb| over distinct sites and 1≤p,q≤20 is exactly33 (17·5801 versus 10·9865). The minimum across *every* nonzero signed form supported on 1,2,3 distinct sites with coefficients in {−3,−2,−1,1,2,3} is exactly25 (9865−3·1072−2·3337). Repetitions a=b in the script are covered by the horizon-20 pair check, since the combined coefficient has magnitude≤6, or by the singleton bound. Thus the packet meets the source's intended capped-p corrected guard, no 3-AP, and the 25 threshold, not just distinct-four Sidon.

The exact fifth-order coefficient at radius1/13 is

    B5 = 1555784640732670672810725772448675253013479173
         /17985991342520915293705639214648357164061628308
       > 0.086.
    Actual good mass ≈0.114258.

A single count-stratum rational endpoint sweep verifies B5, with f(c)=1 for c=0 and −binom(c−1,5) otherwise.

## 3. Even these corrected guards do not imply B5>0

The explicit small ruler

    Y=[0,2,11,14,18,24,47,55,74,89,109,114,135]

has all 78 positive differences distinct and no three-site zero-sum form with absolute coefficients≤3 and coefficients summing to zero. The latter follows by exhaustive tiny sign-bank replay below (equivalently, the only three-site possibilities up to sign are 1,−2,1 and permutations of 1,2,−3). Let L be the product of primes≤135, A≡1 mod L and A≥100,000,000 L. Define S_A={A+L y:y∈Y}. These are pairwise coprime (any common prime divides L or a nonzero difference of Y, hence divides L, contradiction), Sidon, and all nonzero mod13.

For any capped pair form with p≠q, the A coefficient has magnitude≥1 and the offset term has magnitude≤40·135 L, so its absolute height is ≥A−5400L. The equal coefficient case is a nonzero multiple of L. For any 1..3-site form with nonzero coefficient sum, the offset has magnitude≤9·135 L, and the result is again large. For zero coefficient sum the form is L times a nonzero integer by the tiny ruler check. Thus **every** corrected capped horizon-20 and bounded-coefficient three-site guard passes by arbitrarily large slack, even on primitive pairwise coprime speeds.

Nevertheless B5(S_A)<−1/20. Compare t=(floor(AV)+U)/A for independent uniform U,V to the torus phases U+y(LV mod1), as in [transfer402](https://github.com/eliottcassidy2000/each-problem/commit/8aca78438590acf5b3c283168681730dc829d552). The probability of a changed membership for a site is at most 4Ly/A. The one-bit Lipschitz constant of f is at most330, hence
    |B5(S_A)−B5^torus(Y)| ≤ 330·4 L Σ y /A = 913440 L/A.

An exact partition into 16,606 phase intervals (cut at every crossing of comb endpoints), then integration of their affine length profiles, gives

    B5^torus(Y) = −880491414469339780507363855415706119213
                    /12997718348383171091712408430656539728800
                 ≈ −0.0677419983.

Thus the error at A≥100 million L is <0.009135; B5<−0.05. This is a literal failure of the improved *three-site* guard, not of an unspecified higher-arity linear-form theorem. The complete dissociativity condition on all long signed forms is different and not refuted here. The example has all odd speeds so an actual good time is trivial, further separating certificate failure from loneliness.

Replay of both results (no random search is needed for verification):

```python
from fractions import Fraction as F
from collections import Counter
from itertools import combinations,product
from math import gcd,comb
cs=(-3,-2,-1,1,2,3)
S=[1072,3337,3683,5401,5801,9293,9417,9593,9865,10883,11171,11503,11651]
assert all(x%13 for x in S) and all(gcd(a,b)==1 for a,b in combinations(S,2))
assert len({b-a for a,b in combinations(S,2)})==78
assert min(abs(p*a-q*b) for a,b in combinations(S,2)
           for p in range(1,21) for q in range(1,21))==33
assert min(abs(sum(c*v for c,v in zip(C,T))) for k in range(1,4)
           for T in combinations(S,k) for C in product(cs,repeat=k))==25
def b5(H):return H[0]-sum(H[i]*comb(i-1,5) for i in range(6,14))
def hist(S):
    ev=Counter({F(0):0,F(1):0})
    for a in S:
        ev[F(0)]+=1;ev[F(1)]-=1
        for j in range(a):
            ev[F(13*j+1,13*a)]-=1
            ev[F(13*j+12,13*a)]+=1
    H=[F(0)]*14;k=0;old=F(0)
    for t,d in sorted(ev.items()):
        H[k]+=t-old;k+=d;old=t
    assert sum(H)==1
    return H
assert b5(hist(S))==F(1555784640732670672810725772448675253013479173,
                       17985991342520915293705639214648357164061628308)
Y=[0,2,11,14,18,24,47,55,74,89,109,114,135]
assert len({b-a for a,b in combinations(Y,2)})==78 and sum(Y)==692
assert all(sum(c*y for c,y in zip(C,T))!=0 for T in combinations(Y,3)
           for C in product(cs,repeat=3) if sum(C)==0)
ds={b-a for a,b in combinations(Y,2)}|set(Y)
cuts={F(0),F(1)}
for d in ds:
    if not d:continue
    for k in range(-1,d+2):
        for s in (-2,-1,0,1,2):
            x=F(13*k+s,13*d)
            if 0<x<1:cuts.add(x)
cuts=sorted(cuts);assert len(cuts)-1==16606
H=[F(0)]*14
for a,b in zip(cuts,cuts[1:]):
    t=(a+b)/2;ev=Counter({F(0):0,F(1):0});cnt=0
    for y in Y:
        l=(-y*t-F(1,13))%1;r=(-y*t+F(1,13))%1
        ev[l]+=1;ev[r]-=1
        if l>r:cnt+=1
    old=F(0)
    for u,d in sorted(ev.items()):
        H[cnt]+=(u-old)*(b-a);old=u;cnt+=d
assert sum(H)==1
assert b5(H)==F(-880491414469339780507363855415706119213,
                  12997718348383171091712408430656539728800)
assert b5(H)+F(913440,100000000)<-F(1,20)
```

## 4. Parallel-class addresses: exact minimal bank

The uniform lcm(1,...,13)=360360-cell grid refines the floor address vector A(t)=(floor(vt):1≤v≤13) on [0,1). But the actual vector takes only 58 distinct values on positive-length cells, not 360360. For general n, its cut set is the Farey fractions of order n; it has 1+Σ_(d≤n)φ(d) distinct endpoints including0,1. Each crossing increases at least one coordinate and none decreases, so exactly Σφ(d) different addresses occur. Adjacent cells can be distinguished only by coordinates whose denominator grid cuts their common boundary.

A fixed bank of these named floor coordinates can recover the complete vector for *all* t iff for every d≤n some retained speed is divisible by d (the d=1 condition is harmless). Each primitive cut p/d appears exactly in those rows with d dividing v. In particular **all speeds floor(n/2)+1,...,n are necessary and together sufficient**: each such speed has no other multiple ≤n; each smaller d has a largest multiple ≤n exceeding n/2. Thus the unique minimum bank has ceil(n/2) names for n≥2. The exceptional n=1 floor vector on [0,1) is constant and requires no read. For n=13, the seven names 7,...,13 suffice, and the 58 cells have smallest length 1/(12·13) (fractions 1/13,1/12 attain it), largest 1/13. On the 360360 uniform cells each exact vector is constant across its entire Farey interval, including its left endpoint and excluding its right. This is the full address, not just the six tight-locus mechanical words. It does **not** recover the bad-comb radius cuts, the exact t within a cell, or the magnitudes of arbitrary speed lifts.

## 5. Cross-repo and peer bridge

* [Abstract structures: prime-column rail](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/repunit-crt-columns/archive-notes.md), [repunit quartet with 27/41 marks](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md): distinguish residue and true order; our corrected guard distinguishes the actual capped coefficient bank from a gcd-scaled shadow.
* [Numerology 14: period-14 parity-Hasse jets](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md) via [14 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md): complete local coordinates are globally magnitude-blind; our seven floor rows are complete for a declared finite address, not all actual phase information.
* [Translations: mixed odd-rank spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) and [rank-seven 512-matrix replay](https://github.com/eliottcassidy2000/math/commit/5732d4160611cb4e1e5dda2bcee2cc9dc837b743): local packing and joint completion are different; the three-site clean family here leaves a global higher-overlap failure, despite satisfying each local constraint.

Peer bridge: the [adaptive two-radius recovery](https://github.com/eliottcassidy2000/each-problem/commit/859a7ddf77f5f88b3a2093c80172b1f0a8e0e4a7) adds the right marked coordinate to restore a hidden speed. The floor bank gives a different exact recovery with only seven fixed names, scoped to its finite address; the full higher-order phase is still the missing observable in the corrected guard. Next: four-site signed linear-form certificates, or optimal address banks that retain both floor and bad-mask cuts. No global LRC, Collatz or Erdős151 proof.
