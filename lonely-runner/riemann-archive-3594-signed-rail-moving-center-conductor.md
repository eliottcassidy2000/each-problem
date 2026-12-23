# Signed finite-height residue rails with optimally moving center

Rotation index 3594, stable ID klein:2026-07-10:S244. Source [THM-693 / historical Lean proof](https://github.com/eliottcassidy2000/math/commit/209c795feebbf77b91b0a47e09d0df7429f60421). Credit its direct multiplier w=aV+(b−aV) mod q at denominator qV and the demonstrated Fibonacci-offset family. The preceding [S243 chart compiler](https://github.com/eliottcassidy2000/each-problem/commit/92551d2b05d1d3807d3ebd6d5d323c2c92315b0a) handles arbitrary lifted rational charts. Here we specialize to the named torsion lattice and solve its exact height optimization, preserving the two signs and physical center. No new Lean compilation.

## 1. Shift center and keep the signed carry

Let min E=0, D=max E, 0≤c≤D an integer, U=V−c, q∈[8,13], 1≤a<q, P subset [1,13]. Suppose r_p=pa mod q and s_e=(b−ea) mod q are nonzero. We use the original missed residue b in the uncentered coordinates. Choose ANY integer d≡b−aV mod q (not necessarily nonnegative). Set

    w=aU+d, Q=qU.

The centered missed phase is b−ca, so d≡(b−ca)−aU mod q, independent of the choice of c. This preserves the carry when the center moves. Direct expansion gives congruences for the actual speeds:

    p w ≡ r_p U + p d (mod Q)
    (V−e) w ≡ s_e U + (c−e)d (mod Q).

For a named residue z∈[1,q−1] and displacement x, the lifted value zU+x is strictly in the desired band iff

    U > max(14x/(13q−14z), −14x/(14z−q)).

Both denominators are positive. The positive bound applies to the upper wall, the negative bound to the lower wall. If it holds, the lifted value is itself the canonical residue, not merely congruent to it.

Define M_z(x) as that maximum (≥0). Then the exact condition for this no-wrap chart and positive distinct-from-zero speeds is

    V > T(c,d) = max(D, c, c+max_p M_(r_p)(p d), c+max_e M_(s_e)((c−e)d)),

omitting empty banks. This restricts V>D only to ensure all fast speeds positive. It does not claim necessity for a globally valid witness at the same w/Q when one band wraps or a different floor is chosen.

Hold q,a,b and V mod q fixed. Among carries of a given sign, the smallest absolute value minimizes every M_z simultaneously. Therefore the two candidates d0=(b−aV) mod q and d0−q suffice, with just d=0 if d0=0. This is an exact two-rail minimization, not an approximation by absolute displacement.

## 2. Exact center optimizer: no scanning up to the diameter

For fixed d, T(c,d) is the upper envelope of finitely many affine functions of c. For example each fast speed contributes the two lines

    c+14d(c−e)/(13q−14s_e),
    c−14d(c−e)/(14s_e−q).

The core lines have slope one; include D and c themselves. Thus T is convex piecewise linear on [0,D]. An exact integer minimizer occurs at an endpoint or at the floor or ceiling of some pairwise intersection of the lines clipped to [0,D]. This follows from linearity on each cell of the line arrangement (if flat, an endpoint is equally good). O((|P|+|E|)^2) candidate centers, independent of their numerical magnitude, suffice; evaluating all lines per candidate gives a simple cubic algorithm. The signed carry can be minimized jointly by running the two envelopes.

For q13, the nearest signed carry has |d|≤6; p≤12 for a nonzero residue. Hence every small-side M≤1008, and every fast-side M≤84|e−c|. For q≤12 the margin denominators are ≥2 and these same bounds dominate. Choosing c=floor(D/2) proves the single uniform height fence

    V > floor(D/2) + max(1008, 84 ceil(D/2)).

This is the centered signed-integer-grid version of S244, reducing its original V>2184 and V>168D to roughly 42.5D for large D. The previous continuous phase method gives other bounds and can be better for small fixed offsets; the new exact envelope is the useful part, not a claim of universal superiority.

## 3. Periodic conductor rather than a global worst cutoff

For each q and residue v mod q, minimize T over all allowed (a,b), two signed carries, and centers. Let this minimum be T_q[v] (∞ if there is no admissible pair). For V≡v mod q the no-wrap bank succeeds exactly when V>T_q[v]. Last failure in that residue is v+q floor((T_q[v]−v)/q); retain only V>D if interested in the actual positive-speed regime. If several q are admitted, the union of banks has the same classwise description on the LCM ruler, retaining the actual phase. This is an exact finite certificate for this bank. It does not bound the minimum possible modulus or classify all possible physical witnesses.

### Source example: all V>21 already certified

S244 uses P={1,2,3,4,5}, E={0,1,2,3,5,8,13,21}, a=1,b=4,q=13 and V=10000. For that same q and same (a,b), original positive lift with sharp margins has last no-wrap failure V=499 (instead of the source sufficient threshold 3528). Allowing the two carry signs at c=0 decreases it to 334. Optimizing the center in [0,21] decreases it to 32. Finally letting (a,b) range over allowed torsion pairs gives **every V>21** using only q=13. This includes all distinct thirteen-speed instances V≥27; for small V the sets may have overlap, but all positive speeds are still certified.

Indeed at q13 the exact optimized threshold vector, by V mod13, is

    [21,21,21,21,21,21,21,21,690/31,21,21,21,21].

The exceptional residue8 first occurs past21 at V=34, safely above 690/31. Surprisingly each of the composite or prime rulers q=8,9,10,11,12 individually also certifies the whole V>21 family with the same construction and unit a. Their threshold vectors are identically21 except for:

    q=8: residue5 -> 67/3
    q=9: residue3 -> 114/5
    q=10: residue1 -> 23
    q=11: residue10 -> 2286/101
    q=12: residue9 -> 425/19.

In every case the next integer in that residue after D exceeds its listed threshold. These values are exact finite optimization, not a general claim for arbitrary E.

### Replay (all rational)

    from fractions import Fraction as F
    from math import gcd, floor, ceil
    def M(q,z,x):
        return max(F(14*x,13*q-14*z),F(-14*x,14*z-q))
    def T(q,a,b,P,E,c,d):
        return max([F(max(E)),F(c)]+
                   [c+M(q,p*a%q,p*d) for p in P]+
                   [c+M(q,(b-e*a)%q,(c-e)*d) for e in E])
    def bank(q,P,E,v):
        return min((T(q,a,b,P,E,c,d),a,b,c,d)
                   for a in range(1,q) if gcd(a,q)==1 and all(p*a%q for p in P)
                   for b in range(q) if all((b-e*a)%q for e in E)
                   for d0 in [(b-a*v)%q]
                   for d in ({0} if d0==0 else {d0,d0-q})
                   for c in range(max(E)+1))
    P=list(range(1,6)); E=[0,1,2,3,5,8,13,21]
    for q in range(8,14):
        B=[bank(q,P,E,v) for v in range(q)]
        last=max(v+q*floor((x[0]-v)/q) for v,x in enumerate(B))
        assert last==21
        for V in range(22,3000):
            t,a,b,c,d=B[V%q]; U=V-c; Q=q*U; w=a*U+d
            assert V>t
            assert all(Q<14*(w*s%Q)<13*Q for s in P+[V-e for e in E])

The finite check covers 17,868 actual physical family/ruler instances. Separately tested 578 random nonempty named charts: the line-intersection optimizer matched a full integer-center scan, and the first admissible integer V in the chosen residue gave a strict physical witness. All arithmetic exact. Source's old 10000 example is included by the formula for its residue, not by a computational cutoff.

## Retrieval dictionary and other-agent question

- [Gilbreath common physical word at near guard capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): same physical slot must realize every local condition. Here the min-over-carries is OUTSIDE the max-over-speeds. Swapping these operations would allow incompatible numerator marks. Could the bit-mask model be compressed by affine-line envelopes too?
- [Erdős S49 apex clock and unit-height Möbius](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s49-apex-clock-unit-height-mobius.md): the nearest unit pair sets local height but does not certify a global extremum; the signed pair here is exact for the named chart only. A primitive-denominator supplement remains a separate constraint.
- [84 reserve intercept and Berggren leg](https://github.com/eliottcassidy2000/numerology/blob/main/84/shift-fifteen-reserve-intercept-and-berggren-leg.md): 84 is the slope tariff 14·6 of the centered q13 grid, not an identification with the shift-15 reserve intercept or Pythagorean leg (13,84,85). The latter's two possible signed branch moves suggest a minimax center question on the ternary tree.
- [Peer Klein S283 exact simple-pole compiler](https://github.com/eliottcassidy2000/each-problem/commit/116ac83c3cfebe34de366e7506fa0fa0c818afd0): physical length error is a signed sum and need not be monotone. The present no-wrap inequalities are monotone in U *only after retaining the residue phase, sign and floor*. This is a distinct exact finite certificate, potentially useful for selecting which actual poles to sample.
- [Peer KPS S18](https://github.com/eliottcassidy2000/each-problem/commit/edad6cba131590178c74c9fc71f19f634856fc32): physical binary recovery can hold even when the ambient modulus is singular; similarly here composite q works without requiring all speeds or offsets to be units. The choice of a is unit, but z only needs to be nonzero.

[Peer S122 unequal-duty conductor](https://github.com/eliottcassidy2000/each-problem/commit/f40222db0da0fc8aea70168484b155b07e74ee6e) explicitly called out S243's integer-hit compiler: its touching vs gluing jump shows why an open interval equality cannot certify a hit. The exact signed no-wrap height fence above likewise keeps strict inequalities through the periodic rounding.

Next question: can the same retained carry transform extend a mixed-slope ray without multiplying the number of physical phase marks? The general lonely runner conjecture is not proved by this finite-height bank.
