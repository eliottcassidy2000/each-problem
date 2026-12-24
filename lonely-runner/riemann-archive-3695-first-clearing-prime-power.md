# Blocked witnesses: finite band-edge budget fails, exact logarithmic clearing and arbitrary prime-power first denominators

Rotation 3695, [Klein S268 source and actual capped-witness script](https://github.com/eliottcassidy2000/math/commit/7f8fee999b278950d836f69e532986a3f76dbdba). Several source sentences conflate three different quantities: first denominator clearing 1/14, first clearing 14/183, and denominator attaining the actual maximum. This note separates them exactly, proves an elementary logarithmic bound for a fixed safe-core + one tail, and gives a precise prime-power first-clear construction. No unrestricted DC floor inferred.

## 1. Correct sawtooth budget

Put c*=14/183. A ruler q with any live numerator at height 1/14 only certifies M>=ceil(q/14)/q. This value decreases within a tooth but jumps UP between teeth. It is not in general equal to the maximum on that ruler. To give c* on rounding alone, writing r=ceil(q/14), require

    14(r-1)+1 <= q <= floor(183r/14).

This is possible iff r<=14. All integer intervals, including q=1 (not an actual live ruler), are
    [1,13], [15,26], [29,39], [43,52], [57,65], [71,78],
    [85,91], [99,104], [113,117], [127,130], [141,143],
    [155,156], [169,169], [183,183].

Thus precisely 79 eligible q>=15, and NONE beyond183. It is impossible for a proof relying solely on the weak 1/14 band and its rounding gain on one ruler to certify the universal c* target: take V={1,...,12,w}, with w a multiple of lcm(1,...,183). Primitive DC, but every possible eligible q divides w. Nevertheless exact M=w/[13(w+1)]>c* (prior one-hole theorem). Unbounded q requires stronger *radius* information, not simply finding a weak live ruler.

For AP12+13m, m>=2, the actual maximizing denominator is exactly 13m+1: the previous proof shows M=m/(13m+1) and all times attaining it lie in the above-1/14 components around a/13, a=1,...,12. At each core peak an incident slope of magnitude 1 occurs only for a=1 (left) or a=12 (right), since speed1 binds only at these two centers. Other slopes at any peak have magnitude>=2 on both sides. The concave-flank argument forces |t-a/13|=1/[13(13m+1)] for attaining M and forces core slope 1. Hence the two maxima are t=m/(13m+1) and its reflection, both reduced. Actual maximum and maximizing denominator INCREASE together, disproving the claimed ordering by largest argq. Example m28: actual M=28/365 while weak band edge at argq365 is 27/365.

Exact check at seven covering rungs (first denominators include all q, not an artificial exclusion of q divisible14):
|m| first q at 1/14 | first q at c* | actual M | weak band-edge at maximizing q |
|--:|--:|--:|--:|--:|
|14|27|183|14/183|14/183|
|28|40|183|28/365|27/365|
|42|27|183|42/547|40/547|
|56|27|183|56/729|53/729|
|70|27|183|70/911|66/911|
|140|27|183|140/1821|131/1821|
|280|27|183|280/3641|261/3641|

The deep well is not "blocked until 183" at 1/14; it has witness (2,27), and its first c* witness truly occurs at183. Both AP13 and GW are safe at every unit time a/14, so the archival "only at t=1/14" line is also false literally. DC blocks the fourteen-grid, not all possible tight times as a matter of logic.

## 2. Literal single-tail logarithmic upper bound, no smoothing

Any fixed core A has a closed safe interval I=[alpha,beta] of length ell>0 at threshold 0<c<1/4. Let Q_min(w,c) be the least reduced denominator witnessing the core plus tail w, if one exists. For every q>=q0=ceil(4/ell), suppose no rational time of denominator q in I has tail distance >=c. There are N=floor(q beta)-ceil(q alpha)+1>=q ell-1 consecutive numerator sites. (We do not require numerators to be units: a live unreduced fraction necessarily supplies a reduced denominator <=q.)

For every such site j the tail residue has its unique representative y_j in (-cq,cq). Every first difference y_{j+1}-y_j is congruent to w modq and lies in (-2cq,2cq). Because 4c<1 there is at most one representative in this interval: all differences are exactly the SAME integer r. Therefore

    (N-1)|r| < 2cq,
    |r| < 4c/ell,
    q divides w-r.

Set C=ceil(4c/ell)-1. For w>C, the integer P(w)=product_{r=-C}^C (w-r) is nonzero. If all q0 through H are blocked, then lcm(1,...,H) divides lcm(1,...,q0-1)*P(w). Consequently

    log L(H) <= log L(q0-1)+(2C+1)log(w+C).

Use the elementary lower bound L(H)>=binom(2m,m)>=4^m/(2m+1), m=floor(H/2). The first inequality holds because every prime valuation of the binomial is at most floor(log_p(2m)) by the carry/floor formula, so the binomial divides L(2m). Hence log L(H)>=(H-1)log2-log(H+1), and for H>=10 this exceeds H log2/2. This gives an entirely explicit upper bound:
    Q_min(w,c) <= max(q0,10,floor((2/log2)*(log L(q0-1)+(2C+1)log(w+C)))+1).
Thus Q_min=O_A,c(log w) for one sufficiently large tail, and a finite explicit proof of unbounded clearing in this stratum. No prime distribution theorem. This is an elementary one-tail specialization of the more general archive's smoothed multi-tail result.

For AP12 at c*, take I=[14/183,1/13]; every core speed v satisfies c*<=v t<=1-c*. ell=1/2379, q0=9516, C=727. Small tails w<=C in the DC ladder are covered by the exact maximum formula. The constants are intentionally conservative.

## 3. Exact first denominator = any large prime power

Let q=p^e>14, L=lcm(1,...,q-1). If q is not a prime power, q divides L and every tail w congruent0 mod L blocks q. If q=p^e, gcd(L,q)=q/p.

Suppose at least one reduced a/q is core-safe at threshold c<=1/3. Choose h modulo p satisfying a h (L/(q/p))=floor(p/2) modp; this is possible since both a and L/(q/p) are units modp. Take h in 1,...,p-1, w=h L. Then the tail distance at a/q is floor(p/2)/p>=1/3. Every reduced denominator smaller than q divides L and is blocked by w. Hence Q_min(w,c)=q EXACT. This is the sharp first-return analogue, not just an lcm lower bound.

For AP12 and c*, all prime powers q>=4758 have such a pure-core witness: take a=floor(q/13) if not divisible by p, else a-1. Then a/q<=1/13 and a/q>=1/13-2/q>=c*, a is a unit, and the entire core safe. For smaller prime powers 14<q<4758, exact integer scanning gives 672 candidates, 465 pass and 207 fail. The smallest passing q is313 with a=24; the largest failing prime power is2197=13^3. Thus every prime power q>2197 works in this construction. (Other first denominators can occur when not demanding the tail itself blocks ALL smaller denominators.)

Actual DC tails w, encoded compactly as h*lcm(1,...,q-1):
|q|p|a|h|bit length of w|tail distance|
|--:|--:|--:|--:|--:|--:|
|313|313|24|23|453|156/313|
|625|5|48|3|905|2/5|
|2203|2203|169|1849|3160|1101/2203|
|4096|2|315|1|5924|1/2|
|8192|2|627|1|11796|1/2|
|28561|13|2185|10|41166|6/13|

These are literal positive integral speeds; gcd=1 via speed1; DC because L contains 2..14. Every q-1 or smaller denominator is blocked, irrespective of how many core-safe times it contains. Their actual M tends to1/13, while first strong-clear denominator diverges. The sharp order log w follows: for q>14, L(q-1) has log >= (q-2)log2-log q above. Conversely L(2m)/L(m) divides binom(2m,m) (every new prime power in (m,2m] contributes one new p and forces a carry), so log L(q-1)=O(q) by dyadic induction. Since h<p<=q, log w=Theta(q).

## 4. Exact replay

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
rho=F(14,183)
def pure(q):
    return next((a for a in range(1,q//2+1) if gcd(a,q)==1
           and all(183*min(v*a%q,-v*a%q)>=14*q for v in range(1,13))),None)
P=[p for p in range(2,4758) if all(p%d for d in range(2,isqrt(p)+1))]
qs=[]
for p in P:
    q=p
    while q<4758:
        if q>14:qs.append((q,p))
        q*=p
yes=[];no=[]
for q,p in sorted(qs):
    a=pure(q)
    (yes if a is not None else no).append(q)
assert len(qs)==672 and len(yes)==465 and len(no)==207
assert min(yes)==313 and max(no)==2197
for q,p in [(313,313),(625,5),(2203,2203),(4096,2),(8192,2),(28561,13)]:
    a=pure(q);L=lcm(*range(1,q));g=gcd(L,q)
    assert g==q//p
    h=(p//2*pow((a*(L//g))%p,-1,p))%p
    w=h*L
    assert h and all(w%i==0 for i in range(1,q))
    assert F(min(w*a%q,-w*a%q),q)>=rho
```

## 5. Archive and peer connections

- [Residue-tree precision and Pell square clock](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): the exact first allowed lift may change the arithmetic test without adding a digit; here the jump is literally the new prime-power divisor, and the residual first difference is a bounded signed residue.
- [Core interval to logarithmic prime denominator](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/core-interval-to-logarithmic-prime-denominator.md): the existing general multi-tail smoothing method gives O(log W). Our one-tail proof replaces it by the exact consecutive numerator difference, works across ALL composite q, and sharpens the lcm construction to an exact prescribed first prime-power denominator.
- [Suffix-cover sieve versus Pell modulus13](https://github.com/eliottcassidy2000/numerology/blob/main/13/suffix-cover-sieve-and-independent-pell-archive.md): the named fixed 13-grid is the core edge, while prime-power movements of the tail's residue can be independently programmed. Numerical echo only, no Pell equivalence.
- Peer Noether S304–305's first-drop density preserves literal first-hit event rather than asymptotic existence. Here the two different thresholds and the argmax denominator are three different first/last readouts; they cannot be inferred from a single weak clearing event. Cauchy's S20 marked spectral equivalence similarly reminds why an exact coarse report can omit the decisive physical state.

Arbitrary primitive covering families with no fixed safe core remain open. This closes the unbounded clearing issue for the explicit AP12 one-tail ladder, not the general HYP-6120.
