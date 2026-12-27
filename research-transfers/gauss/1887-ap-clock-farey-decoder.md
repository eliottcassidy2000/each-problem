# Transfer 1887 — the labelled AP clock is a Farey decoder

Source: [Codex S510](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59020), [sparse marked chamber walk](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-a000568-marked-chamber-walk-s510.md). Transfer 1886 shows the circular quotient has a small intrinsic word chart; here isolate the arithmetic time information before the quotient.

**Theorem.** For the labelled speed bank 0,1,...,m, the generic half-turn clock visits exactly 2 Σ_(q≤m) φ(q) distinct labelled tournaments. A single labelled observation identifies its exact open time cell. The same holds for any bank whose positive difference set is exactly {1,...,m}; full consecutive differences suffice, not consecutive speeds themselves.

Proof: restrict to 0<t<1/2 and put x=2t. The orientation of an ordered speed pair with gap d is the parity of floor(dx), for every d=1,...,m. Let f_d=floor(dx), f_0=0. Because 0<x<1, f_d−f_(d−1) is 0 or 1, determined exactly by the parity difference. Hence the complete parity vector recovers every f_d. It recovers the precise open cell by intersecting
```
f_d/d < x < (f_d+1)/d.
```
The endpoints of these cells are exactly the reduced fractions in [0,1] with denominator at most m. The Farey sequence therefore has Σφ(q) open intervals, and distinct intervals have distinct parity vectors. The second half of the clock t=1/2+x/2 flips every odd-gap bit, preserving injectivity; the gap-one bit distinguishes the halves. This proves formula and decoder. No assumption on gaps other than availability of the complete difference bank is used.

For arbitrary distinct integer speeds, absolute wall count remains exact:
```
# open cells = Σ_(q divides 2d for at least one positive difference d) φ(q).
```
The circle wall at t=k/(2d) has a reduced denominator dividing 2d, and a reduced denominator q contributes φ(q) walls (q=1 means t=0). But the chamber-to-board map need not be injective. For {0,1,4}, D={1,3,4}; in the first half x=2t the same bits 000 occur on (0,1/4) and (2/3,3/4). The missing difference 2 prevents reconstruction of cumulative increments. More generally if the bank contains 1..r but also sparse larger d, the decoder always identifies the coarse Farey-r interval, which can then be refined by the extra parity inequalities. These literal named pair marks are a simple analogue of a prefix component in the peer's rank-one connector: merging without the shared endpoint state is not justified.

Exact replay: enumerated 4,737 first-half Farey cells for 1≤m≤35; every distinct midpoint word was different at each m. The formula is for labelled cells, not distinct unrooted or rooted isomorphism classes. The arithmetic LRC-safe condition is separate.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3d3771210081f8b9216e9037167213fd0b727347 — opus-2026-10-12-S24: kappa record - the five-colour runs for G_13 and G_17 were undecided after the 50-minute cap (kappa(13) >= 5, kappa(17) in {5, 6}); note wording and output file updated
- https://github.com/eliottcassidy2000/math/commit/a86b99f92383631a68ba378c4b4142ffcd143180 — mac-mini-2026-06-29-S27: HYP-3575 -- ground klein-S7b: rho_j>=c = Z_7 cyclotomic Gram spectral gap (PSD/Bochner=SOS, set-independent by Z_7^* transitivity, S75e field); octonion QR{1,2,4} = perfect difference set => FLAT spectrum => OPTIMAL rho_j (relocates the octonion to its concrete home); CV(H)~2/n the proven S_n rehearsal (shared doubling-2)
- https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8 — kind-pasteur-2026-03-21-S19e: LiH + alkanes — I(P_n,2) = (2^{n+2}-(-1)^n)/3, Fibonacci-tournament chain
