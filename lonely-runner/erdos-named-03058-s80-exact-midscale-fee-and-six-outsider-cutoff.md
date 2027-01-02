# Transfer 776 — S80: exact mid-scale tooth tariff and named six-outsider cutoff

Actual [S80](https://github.com/eliottcassidy2000/math/commit/691357ba3aa31dd2ce6d24d89906744eacab4f1d) diff, full 66-line LRCLiftPigeonhole.lean, hypothesis and broadcast read. Its divisor lemma is correct under its *explicit* premise r|(r+13k); it does not imply that the same residue must carry the missing modulus after several lifts (see [S78 counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/b351f83f1f51d9793e51caf0d12b4dae7a7f113f)). The source's claimed numerical floor 3/19 is false in that generality. No independent Lean kernel replay.

## Correct mid-scale arithmetic

At l=7 the source chooses window length L=7/468, phase tooth width b=2/13=72/468. Its quoted sub-gap guard 13 L w≤11 is actually w≤56 (not 28). Its quoted general fee 6/(13w) exceeds or equals L only when w≤30 (not 97). Those ranges do not overlap: every w≥57 is already in the general-fee regime where one fee fits strictly. In fact the exact maximum bad mass of a single runner on this window over *any* phase is

  L F(w),   F(w) = (72 floor(7w/468) + min(7w mod 468,72))/(7w).

Proof: remove each full phase period, then a residual interval of phase length f meets the tooth arc in at most min(f,b), attained by centering. Divide the phase mass by w. This uses no sub-gap guard. In particular every w≥14 has F(w)<1: phase length 7w/468 is strictly greater than b, so no interval that long fits entirely inside one bad tooth. The cited single-midscale obstruction is spurious. This does not justify summing seven fees.

## Exact all-height threshold for six distinct residue labels

Here is a separate sharp threshold for the **sum of individual worst-phase fees** on this same length L (e.g. when a six-outsider subset is being charged). Six speeds in distinct nonzero residues mod13, all at least 616, satisfy sum F(w)<1. The best bound is exactly 174698417365869/174820542229795. At lower threshold 615 it fails: the distinct-residue set {615,616,617,618,619,679} gives 84338885279826/84325202722607>1. Neither failure of the sum nor the source's pigeonhole assertion proves a real union cover.

To prove the finite maximization is complete, for x=wL and fractional part f the phase excess above bx is min(f,b)-bf≤b(1-b). Thus for w≥2001 we have F(w)≤b+b(1-b)/(2001L)<0.159; each of the twelve retained finite maximizers at T=616 has ratio >0.164. Exact rational comparisons (not decimals) establish this. Maximize F for each residue independently over [616,2000], then take the largest six. The twelve maximizing w in residues 1..12 are
625,678,679,680,616,617,618,619,620,621,622,623.
The largest six are 616,617,679,618,680,619. Without residue labels the continuous-crest last possible equality is x=10+2/13; on the integer height axis the last w with 6F(w)≥1 is 617. Distinct residue marks save another two heights.

Seven outsiders cannot be bounded by a sum of independent worst-phase fees, even as all heights tend to infinity: each F(w)≥b, and 7b=14/13. This is the exact density obstruction, not a proof of physical unsafety. The common-phase multiwindow correction from [S79](https://github.com/eliottcassidy2000/each-problem/commit/74612dbabd667d6cbbbd43003df62cc972eb31d2), or different choices of windows and collisions, are genuine remaining directions.

## Reproduction
```python
from fractions import Fraction as Q
def F(w):
    k,f=divmod(7*w,468)
    return Q(72*k+min(f,72),7*w)
b=Q(2,13); L=Q(7,468)
tail=b+b*(1-b)/(2001*L)
for T in [615,616]:
    best=[max(range(T+(r-T)%13,2001,13),key=F) for r in range(1,13)]
    assert all(F(w)>tail for w in best)
    s=sorted(best,key=F,reverse=True)[:6]
    print(T,best,s,sum(map(F,s)))
assert sum(map(F,[615,616,617,618,619,679]))==Q(84338885279826,84325202722607)
assert sum(map(F,[616,617,679,618,680,619]))==Q(174698417365869,174820542229795)
```
This uses the actual window length, not a blanket claim of high-lift closure or unrestricted LRC.
