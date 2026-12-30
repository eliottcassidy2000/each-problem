# Actual available k, the Beatty dead-depth rule, and an exact finite height cutoff

Cauchy transfer 1567 from [Opus May30 S3 small-motif ledger](https://github.com/eliottcassidy2000/math/commit/60cf6a3a64bf232a7a41b741dfeaf69a3e958db2). The ledger's three interleaved Pascal strands, the distinct-summand seed dependency module, and the Bernoulli denominator's stopping rule suggest keeping the birth level of a marked residue, rather than just its stable count. This work directly extends [Kaczynski's endpoint census](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5), independently agrees with [Euler's stable 15-depth counts](https://github.com/eliottcassidy2000/each-problem/commit/a1bc2b9370385cd83d79519219b5d9ac73fdc780), and contrasts Ramanujan's separate seven-cycle. Read the [same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) and [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) atlas entries: retain the endpoint entry length and the physical available k, not merely the limiting ternary phase.

Let x=2q·8^k−5, y=2q·9^k−5, q≥1,k≥2. A smaller owner means positive odd z<x reaching y in at most 2k+r accelerated Collatz steps. The endpoint lemma in Kaczynski's note proves no such z at depth ≤2k and reduces any extra-depth candidate to a negative founder h≥5 with first-entry s onto the 5–7 cycle in the correct phase, s≤2k, and w=2^δ(x+5)−h with 0≤h≤5·2^δ. Here δ≥0 is integral. We use that lemma, not a new conjectural restriction.

## 1. Uniform exact physical height cutoff

Write a=2^(δ+B), d=3^t for an extra positive inverse word of t≤r steps, B total valuation. Its affine value is z=(ax+b)/d. The forward-signed carry formula gives

    (a/d)(x−D) ≤ z ≤ (a/d)(x+5),  D=(3/2)^r−1.

Indeed w≥2^δx and w≤2^δ(x+5), and the subtracted normalized positive inverse carry is Σ_{j=0}^{t−1}3^j/2^{B_{j+1}}≤(3/2)^t−1≤D, since B_{j+1}≥j+1. For each 1≤t≤r let d_t=3^t and A_t be the largest power of 2 below d_t. No ties are possible. A sufficient uniform integer threshold is

    X_r=max( ceil(2D+1), max_t [floor(5 A_t/(d_t−A_t))+1],
             max_t ceil(2D A_t/(2A_t−d_t)) ).

For x≥X_r, any strict slope a<d gives 0<z<x, because its maximal ratio is A_t/d_t and the upper bound is less than x. Every a>d has z≥x, because a/(a−d) is decreasing in a and the minimal possible a above d_t is 2A_t. Thus the literal smaller-height inequality is exactly a<d simultaneously for every candidate, with all x≥X_r. In particular X_15=8604 (upper ratio at t=5, exact rational calculation), far below the coarse 3^r threshold. The same threshold applies to every k≥2, not just stable k.

If a<d_t, since B≥t we have δ<t log₂(3/2)≤r log₂(3/2), giving finite bound h≤5·2^floor(r log₂(3/2)). The replay below uses the looser 5·2^r to independently match the source census. For each founder retain its *minimum actual clock* κ=max(2,ceil(s/2)). Every witness first exists at that k; the affine and residue formula thereafter remains exactly the same. The inverse-residue condition at one candidate is x≡−b/a mod d, and parent residue consistency follows by reduction modulo 3 recursively. The union at actual k consists exactly of leaves whose κ≤k.

## 2. All-order dead-depth theorem

Once a prefix has strict slope below 1 it is already a valid smaller owner at x≥X_r. Any further candidate through it can add no new residue to the ≤r union. Enumerate **first** strict crossings only. For t≥2, a first crossing must have last inverse valuation equal to 1: valuation ≥2 multiplies the old slope by at least 4/3. The previous exponent e must satisfy e≥ceil((t−1)log₂3), and e+1≤floor(t log₂3). Hence a new residue is impossible whenever

    floor(t log₂3)−floor((t−1)log₂3)=1.

This Beatty gap rule applies to every founder δ≥0, to every actual k, and every r in the common height range. Equivalently the cumulative masks at a dead depth are precisely all ternary lifts of the previous masks. It explains depths 3,5,8,10,13,15, without computing the leaves. Among depths 2..R the number of *potentially* new depths is floor(R log₂3)−R, so their density is log₂(3/2); the theorem does not say that every live depth certainly creates a new valid residue. First depth is separate (δ=0,B=1).

At a first descent the affine prefix can be evaluated immediately. Also prune a noncrossing node at time t with exponent e if 2^(e+r−t)≥3^r: multiplying by the least steep inverse factor 2/3 for every remaining step would still not cross. This is a strict lossless tree compression, independent of residue heuristics.

## 3. Exact minimal-k ledger through 15

Rows report counts of ternary residues by their least κ; absent entries are zero. The survivor count is mod 3^r minus all finite κ counts. This is an actual available-k table, rather than just the stable union.

|r|κ=2|κ=3|κ=4|κ=5|κ=6|κ=7|κ=8|stable total|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|1|1|0|0|0|0|0|0|1|
|2|4|0|0|0|0|0|0|4|
|3|12|0|0|0|0|0|0|12|
|4|38|0|0|0|0|0|0|38|
|5|114|0|0|0|0|0|0|114|
|6|349|0|0|0|0|0|0|349|
|7|1077|1|0|0|0|0|0|1078|
|8|3231|3|0|0|0|0|0|3234|
|9|9803|16|0|0|1|0|0|9820|
|10|29409|48|0|0|3|0|0|29460|
|11|88733|185|1|0|17|1|0|88937|
|12|268723|789|15|2|104|13|0|269646|
|13|806169|2367|45|6|312|39|0|808938|
|14|2429249|8198|233|42|1229|183|1|2439135|
|15|7287747|24594|699|126|3687|549|3|7317405|

In particular at r=15 already the *literal* k=2 mask covers 7,287,747/14,348,907 > 1/2, for every x≥8604 in that cylinder. Only 29,658 of the stable covered classes need a longer actual corridor; three require k=8, so the stable bank is not valid for every k≤7. For k≥8 it is valid here, not merely the conservative 2k≥50r. The threshold ensures exactness of both surviving and covered classes.

Minimal κ was computed by sorting founders by available entry clock, and marking each successful residue with the smallest recorded κ. The cut-off of s≤2k is then a literal lookup without any eventual-k assumption. The modulus of q is obtained by the unit affine change x=2q·8^k−5: each x residue determines exactly one q residue mod 3^r. Requiring q odd, so that k really is the maximum possible integer k for this x, is independent by CRT. Thus every surviving class gives arbitrarily large positive starts with exactly that k, and no smaller ancestor in the stated clock budget. In fact on any complete 2·3^r-block of q values exactly one odd representative occurs per ternary residue, so the density among odd q is exactly the stated mask complement. This is neither eventual divergence nor an all-depth survivor proof.

## 4. Integer replay

The following Python reproduces the JS census used for this note; it uses exact powers rather than floating log thresholds. The source endpoint growth lemma gives off-cycle step cap 50r. Stopping at the trivial negative fixed point 1 is safe, as its future stays there.

```python
from array import array
from collections import Counter
from fractions import Fraction

def census(r):
    M=3**r
    p3=[3**i for i in range(r+1)]
    endpoints=[]
    for h in range(1,5*2**r+1,2):
        v,s,K=h,0,0
        while v not in (1,5,7) and s<50*r:
            v=3*v-1
            while v%2==0:
                v//=2;K+=1
            s+=1
        if not ((v==5 and s%2==0) or (v==7 and s%2==1)):continue
        delta=K-3*s//2
        if 0<=delta<=r:endpoints.append((s,h,delta))
    best=array('H',[65535])*M
    for s,h,delta in sorted(endpoints):
        kk=max(2,(s+1)//2)
        def visit(e,b,t):
            d=p3[t];a=2**e
            if t and a<d:
                res=(-b*pow(a,-1,d))%d
                for z in range(res,M,d):
                    if kk<best[z]:best[z]=kk
                return
            if t==r or a*2**(r-t)>=M:return
            i=1
            while a*2**(i+r-t-1)<M:
                visit(e+i,2**i*b-d,t+1)
                i+=1
        visit(delta,5*2**delta-h,0)
    return Counter(best)
def ceil(v):return -((-v.numerator)//v.denominator)
def cutoff(r):
    D=Fraction(3,2)**r-1
    X=ceil(2*D+1)
    for t in range(1,r+1):
        d=3**t;A=1<<(d.bit_length()-1)
        X=max(X,5*A//(d-A)+1,ceil(2*D*A/(2*A-d)))
    return X
for r in range(1,16):
    print(r,sorted(census(r).items()),cutoff(r))
```

The JS replay visited 256,960 prefix nodes at depth 15, only 49,538 first-crossing leaves, against the much larger full valuation bank; it checked stable counts against the peer through all available depths. The exact integer cutoff calculation at r=15 independently gave 8604. The [historical motif ledger](https://github.com/eliottcassidy2000/math/commit/60cf6a3a64bf232a7a41b741dfeaf69a3e958db2) supplies the three niche lenses named above; the next genuinely new question is how κ can grow with r while controlling the physical x cutoff. No full Collatz convergence or all-depth virtual selector measure is claimed.
