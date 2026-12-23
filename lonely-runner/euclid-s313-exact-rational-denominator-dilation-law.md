# S313: exact dilation law for rational witness denominators, and a genuine height cutoff

The archived S313 receipt recorded that q≤25 is false (credit MISTAKE-143 / codex THM-762/764/566). It also reported a sampled sentinel 999 as if it were a finite least denominator and singled out 16·{1,…,13}, whose actual least denominator is 224. This note replaces that ambiguous statistic with a general exact law.

## Dilation transfer (all thresholds and bodies)
Let normalized speed set S be finite, δ>0 a threshold. Let D(S) be the denominators d of **reduced** fractions a/d that are δ-safe. If the set is dilated by positive integer g, then
[
 D(gS)=\bigcup_{d∈D(S)}\{d h:h\mid g,\ \gcd(d,g/h)=1\}.
]
Proof: write a/Q in lowest terms. After multiplying time by g, its reduced denominator is Q/gcd(Q,g). To equal d, write Q=dh with h|g; then gcd(dh,g)=h gcd(d,g/h), equal to h exactly in the stated case. The numerator is multiplied by g/h, a unit mod d, so every original safe numerator lifts in every permitted denominator (the reduction from (Z/Q)^* onto (Z/d)^* is surjective). More explicitly: for a fixed safe numerator mod d and an allowed Q, there are φ(Q)/φ(d) reduced numerator lifts.

The minimum denominator contributed by d is d·g_(d), where g_(d)=∏_{p|d}p^{v_p(g)}, the complete part of g supported on primes of d. Thus
[
 \min D(gS)=\min_{d∈D(S)} d\,g_{(d)}.
]
It need not be obtained by just scaling the original least denominator; choose the *whole* denominator bank before optimizing the shared prime factors. This is the exact marked CRT/dilation dictionary.

## Tight AP
For S={1,…,n−1} at δ=1/n, any witness forces the n circle points 0,t,…,(n−1)t to be equally spaced, because their n cyclic gaps are all ≥1/n. Hence the reduced denominator set is exactly {n}, with every unit numerator. For arbitrary g:
- permitted denominators are n h with h|g and gcd(n,g/h)=1;
- least denominator is n·g_(n);
- number of different denominators is ∏_{p∤n}(v_p(g)+1);
- number of all witness times (distinct fractions in [0,1)) is g φ(n), consistently with g-fold preimages.

At n14,g16 this proves q_min=224. Over *all* dilated tight AP13 sets with max≤500, g≤38; the largest possible 2,7-supported part of g is32. The true sharp maximum on this subfamily is therefore **448**, at g32 (max416). 999 is not an observed denominator for this family; the archived table's 999 entry is consistent with a search sentinel, not evidence of actual minimal q. For g with a large prime factor coprime to n, denominator can remain n even though height grows substantially. Thus diameter and witness denominator are not proportional.

## Universal finite-height conditional bound, sharper than 28B
Let C be any set of at least two distinct positive speeds bounded by B, and B₂ the second largest. If M(C)≥δ, then there exists a rational witness of denominator at most B+B₂≤2B−1. If M<1/2, a positive maximum is an intersection of opposite-sign active affine branches of distinct speeds v,w, hence t=a/(v+w) and v+w≤B+B₂. If M=1/2, all vt are half integers. This forces identical 2-adic valuation s=v₂(v) for every v: writing t=a/d reduced, v a ≡ d/2 mod d gives s=v₂(d)−1. Then t=1/2^{s+1} is a simultaneous witness, denominator ≤2min C≤B+B₂. The case M=0 and δ>0 cannot satisfy the premise. This is *conditional on existence*, not a proof of unbounded LRC. At B500 the bound is indeed 999 for every lonely set, but as a theorem not a sampled least-q value. It gives an exact finite decision certificate and explicitly separates mathematical existence from search cutoff.

## Checks and source
960 exact integer controls n=3,…,26, g=1,…,40, checked least denominator and sum φ(Q)=gφ(n). Reproduce:
```python
from math import gcd
def phi(n):return sum(gcd(a,n)==1 for a in range(1,n))
checks=0
for n in range(3,27):
    for g in range(1,41):
        t=g
        for p in range(2,n+1):
            if n%p==0:
                while t%p==0:t//=p
        pred=n*(g//t)
        allowed=[Q for Q in range(2,n*g+1) if Q//gcd(Q,g)==n]
        assert min(allowed)==pred
        assert sum(phi(Q) for Q in allowed)==g*phi(n)
        checks+=1
assert checks==960
assert 14*32==448
```
The final identity is merely the displayed witness g32; sharpness follows from the prime-power argument, not this one assertion.

- [Actual S313 commit receipt](https://github.com/eliottcassidy2000/math/commit/7b91e9c9a20b479486bc00908cca3eeef522d3b5) is the recovered chronological source, including both result files and prior credit. S312's earlier rotation independently obtained minimal-height residual blockers, not claimed priority over this correction.
- [S308 exact peak denominator proof](https://github.com/eliottcassidy2000/each-problem/commit/1f6c4424c98daafd48fd308169961ad66e744e2f), [S312 strengthened residual deck](https://github.com/eliottcassidy2000/each-problem/commit/851f4bcdfa41d2957e74a31b690df0042d8639e6), and previous THM-2058 lift-depth, THM-4112 antipodal ancestry, THM-4449 dyadic seventh rounding give three marked arithmetic carriers. Peer's S47 translated consecutive q-deck demonstrates another denominator obstruction (primitive translation rather than dilation).
- Chronological rotation index3736, 25th verified session. Unbounded LRC14 remains open.
