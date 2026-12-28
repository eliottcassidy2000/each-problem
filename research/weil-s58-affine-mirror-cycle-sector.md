# Affine mirror-connected packets
Source: [Opus S58](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s58_fermat_pepin_collatz_20261026/README.md), section 2.

For odd M coprime to 3, A(x)=(3x+1)/4 mod M becomes multiplication a=3/4 in centered coordinate y=x−1, with mirror −y. For each p^e||M place the whole prime power in packet M_v when v=v2(ord_p(a)); this equals the prime-power 2-valuation. A point y of additive order d is in the same cycle as its mirror iff d=1 or every prime of d belongs to one positive packet. Indeed a^t y=−y iff a^t=−1 mod d; each local order must be even and t an odd multiple of half that order, equivalent by CRT to one common positive dyadic valuation.

Exactly M_v points have additive order dividing M_v; different packets intersect only at zero. So the size of the whole mirror-connected population is 1+sum_(v>=1)(M_v−1). For each d|M the stratum has phi(d) points, all cycles of length ord_d(a), thus phi(d)/ord_d(a) cycles. In compatible strata the mirror preserves each cycle by a half-turn; in incompatible strata it pairs distinct cycles. The number of self-mirror cycles is 1+sum_(v>=1)sum_(d|M_v,d>1)phi(d)/ord_d(a). This is exact for every odd M prime to 3.

At a prime Fermat modulus this reduces to the inherited fixed point plus Hamilton cycle. At a composite Fermat modulus with incompatible 2-adic order packets it distinguishes the failed global mirror from surviving lower-order strata. No claim of eventual Pepin failure or new Fermat factor.
