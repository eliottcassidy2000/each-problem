# KPS S259: exact odd-block dyadic lifting threshold and arbitrary-depth sufficient class

[Archived S259](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1408-from-kind-pasteur-2026-06-28-kps-s259-the-covering-floor-i.md) asks for a genuine 2-adic descent rather than taking the odd-speed witness t=1/2 (which kills every even speed). [S258](https://github.com/eliottcassidy2000/each-problem/commit/c55adda2c0b2a84f85b23215b4aa39ea1ec93148) already established opposing parity shores in the 14-lift. Here the exact analogous *two-lift* criterion holds at every threshold, and leads to an arbitrarily deep constructive subclass, not a general Lonely Runner proof.

Let B be a nonempty finite set of positive odd integers, 0<δ≤1/4, and u∈[0,1]. We wish to lift u to one of t=u/2 and (u+1)/2 so that ||b t||≥δ for every b∈B.

**Exact criterion.** Every u admits a safe lift iff for every distinct b,c∈B,
```
2δ (b+c)/gcd(b,c) <= 1.
```
With |B|=1 this is vacuous. In fact the largest uniform two-lift threshold for nonempty B is min(1/4, min_{b≠c} gcd(b,c)/(2(b+c))), using 1/4 for singletons. For an empty block no restriction is imposed.

Proof: for an odd b, a lift is bad exactly if |bu−k|<2δ for an integer k whose parity equals the lift bit. For δ≤1/4 at most one such k exists, so a single b cannot block both lifts. Both lifts fail for the whole block iff some pair of b,c has opposite active parity on that u. Put g=gcd(b,c), a=b/g, d=c/g. Reducing by g preserves the existence and measure of this event, because both active labels change parity together under a shift of gu by one. At the primitive ratio a,d, opposite labels k,l require adifferential z=d k−a l odd, and the corresponding intervals centered at k/a,l/d overlap iff |z|<2δ(a+d). The minimum absolute odd differential is one, attainable by coprimality; its intersection can be translated into a unit period (the relative parity is unchanged). Thus both lifts fail on positive measure iff 2δ(a+d)>1. At equality intervals merely touch, not both strictly bad. This proves the criterion. For δ>1/4 a single speed can fail both lifts at bu=1/2, so the 1/4 ceiling is universal.

**Dyadic descent theorem.** For a finite speed set S of positive integers, let L=max_{s∈S} v2(s) and define B_j={s/2^j: s∈S,v2(s)=j}. The top block B_L is unrestricted. Suppose every lower nonempty B_j satisfies the exact two-lift condition at δ≤1/4. Then a witness of denominator 2^(L+1) is constructed by setting u_L=1/2 and descending j=L−1,...,0, choosing u_j=(u_(j+1)+e_j)/2 with e_j∈{0,1} safe for B_j. Top block is all odd, hence safe at 1/2. At each descent, all higher adjusted speeds are even and their safety is preserved under either lift: 2v u_j=v(u_(j+1)+e_j). The odd block criterion guarantees a lift. Thus t=u_0 meets the threshold for the entire S, and numerator is odd at the stated denominator. Empty intermediate blocks can use arbitrary bits. This gives an explicit finite binary descent with no speed ceiling.

At δ=1/14, distinct odd reduced pair ratios satisfying the criterion are precisely 1:3 and 1:5 (the normalized odd coprime sum must be at most7). There cannot be three distinct odd numbers in one lower block satisfying it: sorting them, the ratio of smallest to largest would be at least 9. Therefore an unrestricted number of occupied valuation levels can be handled with lower blocks empty, singleton, or pairs {a,3a} or {a,5a}, and top block of any size. This is a nontrivial covering subclass including speeds divisible by14, not only the non-covering q-witness case.

Example of 13 positive speeds:
```
{7,21,14,42,28,84,56,168,112,336,224,672,64}.
```
Six lower blocks pair 7 and21; top singleton 64 has valuation6. The greedy lifts with smallest valid bit select t=65/128, giving minimum safety 14/128=7/64>1/14. More generally allowing singleton lower blocks gives a uniform 1/4 guarantee even across arbitrarily large valuation gaps. The largest local threshold is sharp for each lower block, but the descent condition is sufficient, not necessary for a global witness: other choices of u might evade individual dead windows.

## Exact control

3672 independent rational clipping checks over thresholds δ=1/D, D=4,...,30 and all pairs of odd multipliers 1≤b≤c≤31 agree with the sharp reduced-ratio criterion. Normalize by gcd, then compare every opposite-parity interval pair on [0,1].
```python
from fractions import Fraction as F
from math import gcd
for D in range(4,31):
    for b in range(1,32,2):
        for c in range(b,32,2):
            g=gcd(b,c);a=b//g;d=c//g
            hit=any(max(F(0),F(D*k-2,D*a),F(D*l-2,D*d)) <
                    min(F(1),F(D*k+2,D*a),F(D*l+2,D*d))
                    for k in range(a+1) for l in range(d+1) if (k-l)%2)
            assert hit==(2*(a+d)>D)
```

This is a constructive classification of *uniformly liftable odd blocks*, rather than the unsupported claim that odd runners are always free in the real covering optimum. It separates the branch parity from the halving recurrence, a useful analogue of the prior dyadic-ternary first-drop ledger; no Collatz or unrestricted LRC conclusion follows.