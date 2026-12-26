# Gilbreath: exact wheel cutoffs with wide gaps and contrast four

Assume a block of h+1 consecutive prime gaps, h dyadic, each gap at most C and each pair of neighboring gaps differing by at most 4. Then the depth-h apex is exactly the endpoint-gap sum modulo 4 in each of these regimes:

| Gap cap C | Starting prime | Sufficient dyadic depth h |
|---:|---:|---:|
| 20 | >13 | ≥32 |
| 44 | >17 | ≥128 |
| 48 | >17 | ≥256 |

The gap cap does not limit the number of larger gaps in the word. The contrast check is still mandatory. This is not a prime adjacency theorem or an infinite leading-column certificate.

## Exact mechanism and replay

By the [contrast-four endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/bd504646c092a2859e88379e99ec421973f2d2a3) an apex 4 requires every gap in one class mod 4. This is also the normalized saturated output on the first difference alphabet. Treat the classes 0 and 2 as separate languages. For modulus M, a state (v,d) remembers the current prime residue and the previous gap. Start with all unit residues and previous gap 0. Add a gap e in the class provided d=0 or |d−e|≤4, and keep the new residue only if it is a unit. The exact first empty length is:

| (C,M) | Class 0 | Class 2 |
|---|---:|---:|
| (20,15015) | 32 | 33 |
| (44,255255) | 120 | 120 |
| (48,255255) | 120 | 155 |

Here M=3·5·7·11·13 for the first row and M=3·5·7·11·13·17 for the others. Above the largest wheel prime, an actual prime block always defines a path in the appropriate graph. Thus h+1 at or above both empty lengths forces a mixed word, where the endpoint law applies.

Complete replay (Python, no numerical tolerances):

    from math import gcd
    def empty(C, M, c, limit):
        U = [gcd(v,M)==1 for v in range(M)]
        G = list(range(4 if c==0 else 2, C+1, 4))
        R = {d: [e for e in G if d==0 or abs(d-e)<=4]
             for d in [0]+G}
        S = {(v,0) for v in range(M) if U[v]}
        for n in range(1,limit+1):
            S = {((v+e)%M,e) for v,d in S for e in R[d] if U[(v+e)%M]}
            if not S:
                return n
        return None

    assert [(empty(C,M,0,L),empty(C,M,2,L)) for C,M,L in
            [(20,15015,33),(44,255255,120),(48,255255,155)]] == [
            (32,33),(120,120),(120,155)]

## Why a small wheel cannot replace the larger one

Already at cap 14 the class-2 wheel mod 105 has a cycle. Start at residue 29 and repeat the closed gap word

    2,6,6,10,6,2,6,6,6,10,14,10,14,10,6,6,2,6,6,10,6,2,6,6,6,10,14,10,6.

The sum is 210, the wrapped neighboring contrasts are ≤4, and every intermediate residue is a unit mod 105. A long path on this wheel is therefore not by itself evidence of true prime adjacency. The larger-wheel calculations instead certify extinction and do not assume independence of residues. This illustrates why keeping the previous-gap label, as well as enlarging the wheel, matters.
