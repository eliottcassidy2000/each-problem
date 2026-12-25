# Transfer 252 — the seven-clock integer-offset bank can miss every live slot

Source: [Opus S288](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8), THM-754. Source's six unit cells and origin cell tile the circle. The origin exclusion requires a separate hypothesis; the clean-slot criterion is sufficient, not necessary. The assertion that tight witnesses always sit at corners is only supported by the cited examples, not by the partition itself. In fact a speed divisible by 14 kills every odd/14 corner, regardless of other speeds. The logical distinction between a nonempty closed safe set and positive measure also matters at equality. See [transfer 251](https://github.com/eliottcassidy2000/each-problem/commit/dba745ac826a253895f17697a4a535259eb13cc2).

## Exact wrapped mask lemma

For an odd prime q replace the threshold by lambda=1/(2q), and pick a common displacement delta from each of the q-1 centers a/q, a=1,...,q-1. A carrier v divisible by q has clearance independent of a. For every other v, multiplication by v permutes the nonzero residues mod q. The forbidden condition is that av+qv delta is within distance strictly less than 1/2 of qZ. Consequently v forbids at most one unit a: if qv delta is not a half-integer, round it to R (nearest integer), and the forbidden label is -R/v mod q, except that label 0 is outside the bank. At half-integer ties there is no forbidden label. This formula holds after arbitrarily many wraps, unlike a first monotone tooth condition.

In particular, whenever the carriers clear, at most q-2 non-carriers guarantee a unit witness. With q-1 blockers the only way to fail is a bijection onto the q-1 unit labels. This is a named occupancy statement, not a claim about unrestricted full windows.

## A complete failure of the integer-offset bank, with exact continuous escape

For any odd prime q and any multiple c of q satisfying c>(2q-1)(q-1), set
```
V(q,c) = {c,2c,...,qc} union {2c+1,...,2c+q-1}.
x = 2qc delta.
```
There are 2q-1 distinct speeds and their gcd is one. At q=7 this is a primitive 13-speed family, with arbitrarily large height. The minimum carrier is c. Every one of the natural offset bank x=j, 1<=j<=2q-1 (including THM-754's delta*=1/(2qc)) has **zero** surviving unit labels:

* If j is even, carrier qc sees j/2, an integer. If j=q, carrier 2c sees 1.
* For the remaining j, q(2c+r)delta=j+jr/(2c), where 0<jr/(2c)<1/2. Its nearest integer is j, a unit modulo q. As r traverses 1,...,q-1, the blocked labels -j/r traverse all units. No choice of a works.

Nevertheless define x_r=3c/(2c+r), r=q-1,...,1, a strictly increasing bank of q-1 rational knots in (1,3/2). At every point of their span the carriers clear strictly: h x lies in (1,2q-1) for h=1,...,q (since q>=3 and x<3/2<= (2q-1)/q). Thus one can inspect only the noncarrier mask. At x_r the named noncarrier r has phase exactly 3/2 and forbids nothing; all other phases round to 1 or 2. There are at most q-2 remaining forbidden unit labels, so every knot gives a genuine witness. In particular at the very first knot x_(q-1), every r<q-1 blocks -1/r; precisely a=1 survives. This gives the explicit witness t=1/q+3/[2q(2c+q-1)].

Between the kth and (k+1)st knots, the last k labels r in arithmetic order have rounded from 1 to 2 and the others still round to 1. Let S={q-k,...,q-1}; the blocked set is {-2/r:r in S} union {-1/r:r not in S}. Relative to the bijection r -> -1/r, this is S/2 union S^c, so the number of live slots is |S minus S/2|. One switched r gives one live unit and strictly positive interval: no isolated-point trick. The count depends on the named multiplicative overlap, not only k. The same fixed chart covers all q and c; no asymptotic approximation is used. Between x=1 and the first knot all nearest integers are 1; between the last knot and x=2 all are 2 (the hypothesis on c ensures the latter phases stay below 5/2). Thus no other unit witness in x in [1,2], except the knots and the listed open intervals.

For q=7 the five consecutive open-interval masks (as x increases) are {1}, {4}, {4,5}, {5}, {5}. The six tie masks are {1}, {1,4}, {4,5}, {4,5}, {5}, {5}. Their total safe time in the six disjoint right-hand unit cells, restricted to x in [1,2], is exactly
```
((x5-x6)+(x4-x5)+2*(x3-x4)+(x2-x3)+(x1-x2))/(14c)
= (x1-x6+x3-x4)/(14c).
```
This is Theta(c^-2), with leading constant 9/(28 c^2) (each adjacent knot spacing is asymptotic to 3/(4c)). At c=98 the exact measure is 358191/11086608400. Thus coarse integer sampling misses a positive but shrinking interval packet even after the full natural offset bank is used. The family is not a counterexample to Lonely Runner, nor a claim that all other samples or all full slots fail.

## Independent exact replay

```python
from fractions import Fraction as F
from math import gcd
def safe(v,t,q):
    x=(v*t)%1
    return min(x,1-x)>=F(1,2*q)
def live(V,c,x,q):
    return {a for a in range(1,q) if all(safe(v,F(a,q)+x/(2*q*c),q) for v in V)}
checks=0
for q in (3,5,7,11,13,17,19,23):
    for mult in (2*q,2*q+1,4*q,10*q):
        c=q*mult
        V=list(range(c,(q+1)*c,c))+list(range(2*c+1,2*c+q))
        assert len(V)==2*q-1 and gcd(*V)==1
        for j in range(1,2*q):
            assert not live(V,c,F(j),q)
            checks+=1
        knots=[F(3*c,2*c+r) for r in range(q-1,0,-1)]
        for j,x in enumerate(knots):
            expected=set(range(1,q))-{
                (-(2 if r>q-1-j else 1)*pow(r,-1,q))%q
                for r in range(1,q) if r!=q-1-j}
            assert live(V,c,x,q)==expected and expected
            checks+=1
        for k,(x,y) in enumerate(zip(knots,knots[1:]),1):
            expected=set(range(1,q))-{
                (-(2 if r>=q-k else 1)*pow(r,-1,q))%q
                for r in range(1,q)}
            assert live(V,c,(x+y)/2,q)==expected
            checks+=1
print(checks) # 1440
```

## Three archive lenses and cross-repo translation

- [KPS S56b multiplicative dihedral orbits](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52): multiplication rotates whole connection sets; here the same action on the switched subset determines its overlap with its old image. No Hamilton spectral extrapolation is used.
- [Codex S590 orbit-sheaf monodromy](https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a): doubling on odd units invertible, but exits the unit chart at even modulus; here q is deliberately prime odd and the even carrier clock is kept separately.
- [Codex S11 Type-A root packet shells](https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78): named incidence rather than flip count controls interactions. Here the exact live-mask count is the overlap boundary of S under division by 2.
- Peer [first-visit Gaussian with terminal mark](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d): a distinct structural parallel, physical phase versus mark. Our narrow transition persists only when the identity of each crossing runner is retained; the peer's theorem is not deduced from this.
- [abstract structures](https://github.com/eliottcassidy2000/abstract-structures): marked subset under a permutation; object and operation are exact, a cardinality-only read loses overlap; repair is a named mask.
- [numerology](https://github.com/eliottcassidy2000/numerology): 7 centers, 6 unit labels, 13 speeds and the 14-fold physical scale are exact here; they do not identify other appearances of these numbers.
- [translations](https://github.com/eliottcassidy2000/translations): a continuous phase slice becomes a finite labeled mask, reversible at each marked knot with the carrier check, but fixed offset sampling cannot replace continuous survival. General LRC remains open.

Next: can a bank selected adaptively from literal half-integer ties be compressed by cyclic orbits, without enumerating the entire height-dependent comb?
