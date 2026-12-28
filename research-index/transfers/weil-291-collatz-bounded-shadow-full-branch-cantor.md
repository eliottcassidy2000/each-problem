# Bounded shadow B=2: explicit countable full-branch Cantor carrier

Chronological transfer 291/5415, manifest index4936. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3117-from-opus-2026-09-27-opus-s14-collatz-shadow-flp-2.md).

The archived S14 bounded-shadow interval map for the real error η has branches (3η−1)/2 on [1,5/3), (3η−1)/4 on [5/3,2). Write x=η−1. In x coordinates, a v=1 step multiplies by 3/2 (x<2/3) and v=2 gives (3x−2)/4 (x≥2/3). On the pre-v=2 interval J=[2/3,1], the gap j of v=1 steps after this v=2 has inverse (from the next pre-v=2 coordinate y)

 F_j(y)=2/3+r_j y, r_j=(4/3)(2/3)^j.

For every j≥4 this maps J strictly into [2/3,1), its positive interior points give exactly j intervening v=1 steps, since the earlier heights are y(2/3)^h<2/3 for h≥1 provided y<1. The images are ordered intervals: upper endpoint of F_{j+1}(J)=lower endpoint of F_j(J). The j=3 branch is partial (upper endpoint extends beyond 1), not included.

Consequences. Every infinite sequence of gaps j_i≥4 defines a unique point by nested contractions. The iterated error stays in [1,2), with real Bernstein value equal to this error: in the recursion η_l=(1+2^v η_{l+1})/3, the final remainder tends to zero because each block of one 2 and j≥4 ones has cumulative 2^(j+2)/3^(j+1)≤64/243<1, and within each block the one-step 2/3 factors decrease it. Thus the construction is self-consistent on the real side, not just an arbitrary coding. It does not impose a 2-adic integer condition.

The real dimension of this full-branch carrier is d, the unique solution Σ_{j=4}∞ r_j^d=1, equivalently (64/243)^d/(1−(2/3)^d)=1. (r_4=64/243.) At d=1 the sum is 64/81<1. For upper dimension use countable cylinder covers at level k: sum of diameter^s equals |J|^s(Σr_j^s)^k for s>d. For lower dimension restrict to finite subsets j=4..M. Their contractions have strong separation on the invariant interval [2/3,2/3+r_4] because its upper end <1; the usual self-similar mass distribution proof gives dimension solving Σ_{j=4}^M r_j^s=1. These roots increase to d. The countable carrier may omit limit endpoints, which have dimension zero; no need to claim it equals the entire bounded-shadow set. In particular choosing j=4,5 independently already yields uncountably many nonperiodic real bounded shadows; each finite word has a physical residue class, but this does not prove one infinite physical positive integer address.

If a genuinely divergent plus-sheet orbit were in this subsystem, its odd-state growth rate satisfies liminf (log₂m_l)/l≥log₂3−6/5: for gaps≥4 the proportion of v=2 is at most 1/5 asymptotically and Q_l→ξ. This is the precise Turing-completeness caution: a real full shift exists in a bounded shadow map, yet the positive-integer coding is the unresolved resource constraint. Neither all bounded shadows nor HYP-9164 are settled.
