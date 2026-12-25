# Transfer 403 — the impossible residue request, exact Farey-clean packets, and a two-deletion midpoint theorem

Source: [opus S329 THM-900](https://github.com/eliottcassidy2000/math/commit/e096a4aa1a7c340e454d0d020035816eea5ca4e2). The archived greedy failure includes an impossible extra condition. We repair the experiment and extend the separate midpoint-quadruple count to sharp marked deletions. Guy's odd-order formula is used as the conjectured drawing formula, not a proof of crossing-number extremality.

## 1. Why the greedy failed, and two exact positive certificates

The actual source script forbids speeds divisible by 13 AND duplicate residues modulo 13. Since only twelve nonzero residues exist, it can never return thirteen speeds, at *any* scale. No Farey packing explanation is necessary for that failure. The source's weaker three requested conditions are Sidon, no multiple of 13, and

    Y*(a,b) = min_(1≤q≤13,p≥1) |qb−pa| ≥ 40,   a<b.

This is an absolute remainder; it is not the reduced-pair product used in transfer 402. We now use the exact stronger remainder test from the actual code, with no rounding errors. A primitive pairwise coprime mixed-parity witness below 3000 is

    [1669,1993,2033,2117,2178,2267,2479,2531,2689,2735,2807,2867,2941].

All 78 positive differences are distinct, no speed is divisible by 13, minimum Y*=40. Its exact order-five Bonferroni lower bound at radius 1/13 is

    2984361264091591607366057701807255036809562
    /55755029468806374337234000085255290481162405
    = 0.05352631489... > 1/20.

Conversely retain distinct residues but permit the necessarily present multiple of 13. Another primitive pairwise coprime mixed-parity witness below 6000 is

    [3389,3601,3641,3841,3967,4033,4276,4337,4973,5179,5633,5835,5899].

It has all 13 residues, 78 distinct differences, min Y*=40, and B5=

    4790204317863796947979706395392580434615667247
    /63217978463003224856562905228322547100276167305
    = 0.07577281707... > 3/40.

Thus the 13-multiple does not automatically destroy the certificate. These witnesses refute emptiness at 25000 for either consistent interpretation; the unresolved minimum possible height is not claimed. A search with 100 random starts per cap through 2500,2000,1500 failed for the first specification, but that is not an exclusion.

Transfer 402's negative affine family remains negative even with this literal Y* threshold: choose its L and A with A>26L·106. For any a<b from the family and q≤13, 0<q(b−a)<a/2, so the nearest integer p to qb/a is q, giving Y*=b−a≥2L≥40. Thus the stronger ratio test, Sidon, no13-multiple and even pairwise coprimality are jointly insufficient for a universal positive fifth-order bound.

Exact replay:
```python
from math import gcd,comb
from itertools import combinations
from fractions import Fraction as F
from collections import Counter
def ys(a,b):
    return min(min(q*b%a,a-q*b%a) for q in range(1,14))
def B5(S):
    ev=Counter({F(0):0,F(1):0})
    for a in S:
        ev[F(0)]+=1;ev[F(1)]-=1
        for j in range(a):
            ev[F(13*j+1,13*a)]-=1
            ev[F(13*j+12,13*a)]+=1
    h=[F(0)]*14;k=0;old=F(0)
    for t,d in sorted(ev.items()):
        h[k]+=t-old;k+=d;old=t
    assert sum(h)==1
    return h[0]-sum(h[i]*comb(i-1,5) for i in range(6,14))
S=[1669,1993,2033,2117,2178,2267,2479,2531,2689,2735,2807,2867,2941]
R=[3389,3601,3641,3841,3967,4033,4276,4337,4973,5179,5633,5835,5899]
for V in (S,R):
    assert len({b-a for a,b in combinations(V,2)})==78
    assert all(gcd(a,b)==1 for a,b in combinations(V,2))
    assert min(ys(a,b) for a,b in combinations(V,2))==40
assert all(a%13 for a in S) and len({a%13 for a in R})==13
assert B5(S)>F(1,20) and B5(R)>F(3,40)
```

## 2. Midpoint quadruples and one-deletion geometry

Let Q(n) count pairs of distinct unordered pairs of distinct elements of [n] with equal sum. Equal sums force disjoint pairs. For sum s, the number of unordered pairs is

    m_s = floor((min(s,2n+2−s)−1)/2),    2≤s≤2n.

Hence Q(n)=Σ_s binom(m_s,2). At n=2k the answer is 4 binom(k,3)+binom(k,2); at n=2k+1 it is 4 binom(k,3)+3 binom(k,2). This derives the archived floor(n(n−2)(2n−5)/24) for every n≥2 rather than a three-point fit. It differs from ordered additive energy and from complete-graph crossing count.

The exact loss on deleting a named point i is

    d_i = Σ_(j≠i) (m_(i+j)−1).
    d_1 = floor(n²/4)−(n−1).
    d_(i+1)−d_i = m_(i+n+1)−m_(i+1)−m_(2i+2)+m_(2i).

The telescoping difference follows by adding then removing the artificial i+i term. Reflection makes d symmetric. Consequently for even n=2k≥4,

    D=max d_i=(k−1)(3k−4)/2,
    a=min(|i−k|,|i−k−1|), D−d_i=a(a−1)/2.

For odd n=2k+1≥5, set a=|i−k−1|. Then

    D=k(k−1)+(k−1)(k−2)/2+floor(k/2),
    D−d_i=1+a(a−3)/2+floor(a/2)     if k even,
           a(a−3)/2+ceil(a/2)       if k odd.

These follow by summing the increment on the left half, where the final m difference is one, then reflecting. Notice the parity dent: n=13 deletion of 6 or8 removes 43 quadruples, while deleting the middle 7 removes only42.

## 3. Two deletions: optimum gaps are exactly four at every n≥14

Let i<j and g=j−i. The number of midpoint quadruples containing both is

    c_ij = m_(i+j)−1 + n−g−1 − [j+g≤n] − [i−g≥1].

Proof: if i,j are in the same pair, select any of the other m_(i+j)−1 pairs. Otherwise match i+a=j+b, so a=b+g and b ranges from1 to n−g. Exclude b=i (gives a=j), b=j when permitted, and b=i−g when permitted. These cases are disjoint; each distinct four-set has only one equal-sum partition. Therefore the exact two-deletion loss is d_i+d_j−c_ij.

For n≥14, its maximum and *all* maximizers are:

    n=2k: max loss 3k²−10k+12,
           pairs (k−2,k+2),(k−1,k+3).
    n=2k+1: max loss 3k²−7k+8,
           pair (k−1,k+3) if k odd,
           pairs (k−2,k+2),(k,k+4) if k even.

Proof of the all-order optimization by a fixed-size exact core: put x=i−(n+1)/2,y=j−(n+1)/2 and Δ_i=D−d_i. Apart from the constant 2D−(n+k−2), maximize

    H = g + M − Δ_i−Δ_j + [j+g≤n]+[i−g≥1],

where M=ceil(|x+y|/2) for n even, and M=floor(|x+y|/2) for n odd. The two indicator bonuses are at most 2. Thus H≤U(x)+U(y)+5/2 with U(x)=3|x|/2−Δ_i. In even order U=−a²/2+2a+3/4≤11/4; for a≥6 it is ≤−21/4, so H≤0. In odd order U≤−a²/2+5a/2≤25/8, and a≥7 gives U≤−7, again H<0. The displayed candidate pairs attain positive H. Therefore every optimizer lies within six of center for odd order, within 5.5 for even order.

For n≥37 both indicator bonuses are then 1 (g≤12 and each point is at least distance12 from the excluded side in index coordinates). The finite core objective is independent of n once its parity and k parity are fixed. Evaluating the four residue cases at n=37,38,39,40, and the finitely many smaller n=14..36 without truncation, gives H=6 in even order, H=6 for odd k, H=5 for even k in odd order, with exactly the listed maximizers. Substitution of D gives the theorem. Full integer replay:

```python
from itertools import combinations
for n in range(14,41):
    k=n//2
    def m(s):return (min(s,2*n+2-s)-1)//2
    def d(i):return sum(m(i+j)-1 for j in range(1,n+1) if j!=i)
    def loss(i,j):
        g=j-i
        c=m(i+j)-1+n-g-1-(j+g<=n)-(i-g>=1)
        return d(i)+d(j)-c
    vals={p:loss(*p) for p in combinations(range(1,n+1),2)}
    V=max(vals.values());W={p for p,v in vals.items() if v==V}
    target=3*k*k-10*k+12 if n%2==0 else 3*k*k-7*k+8
    pairs=({(k-2,k+2),(k-1,k+3)} if n%2==0 else
           {(k-1,k+3)} if k%2 else {(k-2,k+2),(k,k+4)})
    assert V==target and W==pairs
```

At n=13, still outside the stabilization regime, eight optimal pairs remove 73 of 125 quadruples, leaving 52. At n=14 only (5,9),(6,10) remove 89, leaving 72. This demonstrates why scalar additive energy alone cannot prescribe the best hole placement. No claim of general LRC or Guy extremality.

## 4. Active archive and peer transfer

* [Abstract structures: height versus precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) distinguishes absolute integer loss from relative norms. Y* is the absolute remainder, not the reduced ratio-product; the inconsistent 13-residue guard must be fixed first.
* [Numerology 36: Baer subplane incidence](https://github.com/eliottcassidy2000/math/blob/fced6d308c931220502c9d95ad89383e403a5b24/05-knowledge/results/baer_subplanes_88.out) has a uniform pair count of 36, a genuinely different incidence design. Here c_ij is a *nonuniform* pair count; its exact shape is what decides two deletions.
* [Nemenyi apex 36-mask bias profile](https://github.com/eliottcassidy2000/math/blob/ca89d3486b7c584db33b621841360726f6fafd50/05-knowledge/results/nemenyi_apex_36_mask_bias_and_weight_profiles_20261212.md), also indexed at [36](https://github.com/eliottcassidy2000/numerology/blob/main/36/README.md), distinguishes named physical contacts from scalar counts.
* [Translations: #1033 vs #600 marked deficit ledger](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) and [two gadget families](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md): total mass can tie while maximum local incidence differs; the exact two-point correction recovers the missing local geometry here. No Erdős implication.

Peer link: the [feedback-one absolute half-chart division](https://app.slack.com/archives/C0CR5PHT4LR/p1798241871846749) resolves a size issue only after keeping a named remainder. Our literal Y* test similarly uses the exact absolute remainder; the source's residue guard was independently impossible. Next: three-hole optimal midpoint erasure and the first height of a consistent both-clean packet. This is not a proof of any open crossing-number or Lonely Runner conjecture.
