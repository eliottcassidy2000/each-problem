# Scalar-ramp micro-staircase: exact one-defect law and CRT isolation

**Status:** unconditional theorem about the named finite floor-cell model, not the unrestricted Lonely Runner conjecture. Archive transfer 1611, reconciled index 1347, Codex S364 (2026-05-31), [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59997-L60009). Source [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lonely_runner_feedback_loop_s364.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lonely_runner_feedback_loop_s364.out). Extends the [parity-bank certificate](https://github.com/eliottcassidy2000/each-problem/commit/ac25d4175f82783c62a392b5c793819023a78610). Independent cell replay and proof audit passed.

## Theorem

For n>=3, let R_i(x)=floor(n {i x}), 1<=i<n. Partition the circle into cells with boundaries a/(ni), and say (s,cell) resolves v if all R_i(x)+s v_i (mod n) avoid 0,n-1. Every scalar ramp v_i=m i blocks every cell.

For v_i=m i+delta*1(i=j) with delta nonzero modulo n, let B_j count cells with R_j=0 and all other bins safe. Then B_j>0, and the number of resolving marked cells, over s=0,...,n-1, is exactly

    B_j [2(n-gcd(delta,n))-2*1(gcd(delta,n)=1)].

In particular every one-coordinate non-scalar perturbation resolves. The two archived near-blockers are exact minimizers *within this one-defect family*: n=14 gives 56, only (j,delta)=(6,7); n=15 gives 120 at (6,5),(6,10),(14,5),(14,10). No assertion of optimality over arbitrary vectors.

More generally let delta_i=v_i-mi and o_i=n/gcd(delta_i,n). If one o_j does not divide lcm_{i!=j}(o_i), the whole vector resolves. Equivalently some prime-power order has a unique strictly maximal valuation among the nonzero perturbations. This works without assuming all other coordinates unperturbed.

## Proof

Addition of sm/n to x permutes the cell partition, since every boundary grid is invariant under that shift. It absorbs every scalar part, regardless of whether m is a unit. At an interior point the n points 0,x,...,(n-1)x have a circular gap strictly less than 1/n (or coincide). Otherwise all gaps must equal 1/n, forcing x to be a grid boundary. Thus some i has distance to the nearest integer <1/n, so a scalar ramp cannot resolve. This is a pigeonhole argument in the literal finite model; it does not identify actual arbitrary speeds with scalar ramps.

Distinct cells have distinct patterns: bin i=1 fixes an interval of length 1/n, in which i*x varies by strictly less than (n-1)/n. A return to the same modulo bin after leaving it would require a change greater than (n-1)/n. Hence the common pattern preimage is one interval. Reflection x -> -x maps interior bin r to n-1-r, so B_j is also the count with unique bad bin n-1.

To prove B_j>0, when j>n/2 take x=1/j. Every other index is a nonmultiple of j and has distance >=1/j>1/n. Nearby interior points put j into bad bin 0. When j<=n/2 choose q in [n+j,2n-1] coprime to j, possible because there are n-j>=j consecutive integers. Choose a with aj=1 mod q. At x=a/q, j has distance 1/q<1/n; the only other index that could have numerator residue +/-1 is q-j>=n, and all other indices have distance >=2/q>1/n. Again the strict inequalities persist into an interior cell. This proof includes nonunit j.

After absorbing the scalar part the only changed bin has shift e=s delta. The initial segment always contains a bad index; the only way to resolve is that this index is uniquely j. For e=0 neither bad bin is repaired; e=1 or -1 repairs exactly one of the two; all other e repair both. There are n-g nonzero shifts counted with s-multiplicity, where g=gcd(delta,n), and exactly one s for each of +/-1 when g=1. This proves the formula.

For the generalized statement take s=lcm_{i!=j} o_i, reduced modulo n. Then all other delta shifts vanish and the j shift is nonzero. The same unique-bad construction and reflection yield a safe cell. This is a marked CRT separation, not an independence assumption on the phase coordinates.

## Exact replay

n=14: 812 cells, B=(29,14,16,9,11,4,21,20,24,12,25,6,12).
n=15: 960 cells, B=(32,16,18,14,18,6,13,24,28,10,31,8,21,6).
The 169 and 196 choices of (j,delta), respectively, were checked by direct enumeration of every s/cell, and the formula matched all 365 cases. All 812/960 patterns are distinct. These counts explain why the archived n14 vector differs from 8i only at i=6 by 7, and the archived n15 vector from zero only at i=14 by 10.

Exact reproducible Python:
```python
from fractions import Fraction
from math import gcd
for n in (14,15):
    cuts=sorted({Fraction(a,n*i) for i in range(1,n) for a in range(n*i+1)})
    R=[tuple(int(n*((i*(a+b)/2)%1)) for i in range(1,n))
       for a,b in zip(cuts,cuts[1:])]
    assert len(set(R))==len(R)
    B=[sum(r[j]==0 and all(x not in (0,n-1) for i,x in enumerate(r) if i!=j)
           for r in R) for j in range(n-1)]
    vals={}
    for j in range(n-1):
      for d in range(1,n):
        count=sum(all((x+(s*d if i==j else 0))%n not in (0,n-1)
                      for i,x in enumerate(r)) for s in range(n) for r in R)
        g=gcd(d,n)
        assert count==B[j]*(2*(n-g)-2*(g==1))
        vals[j+1,d]=count
    print(n,len(R),B,min(vals.values()),[k for k,v in vals.items() if v==min(vals.values())])
```

## Transfer connections

- [Named shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): it is the unique forbidden coordinate, not the total number of covered cells, that determines repair.
- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): Hamming-distance-one directions separate a block, rather than assuming a global scalar proxy.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): an isolated obstruction has a different certificate from overlapping obstructions.
- Peer [constant-tariff shared endpoint LTE](https://app.slack.com/archives/C0CR5PHT4LR/p1798582442506089): exact p-adic maximum matters, not aggregate valuation. Here a unique maximal order valuation isolates a repair phase.

Remaining: two or more errors with tied maximal prime valuations; in particular the normalized all-even mod14 seven-channel. The exact minimum over all non-scalar residue vectors, and passage from these cell models to actual speeds, are not resolved.
