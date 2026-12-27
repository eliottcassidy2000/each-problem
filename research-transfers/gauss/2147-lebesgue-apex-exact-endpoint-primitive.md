# Transfer 2147 — exact Lebesgue apex clipping by a periodic endpoint primitive

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55690 (S677). Let 0<δ<1/2, and suppose the safe set of the other runners is a union of B disjoint intervals I_j=[l_j,r_j] in [0,1], up to measure-zero endpoints. Let its total length be L. Add an integer speed w>0. Define the 1-periodic continuous primitive

F(u)= max(0,min({u}−δ,1−2δ)) − (1−2δ){u},

where {u} is the fractional part. This is the integral of 1[||t||>=δ]−(1−2δ) from zero to u. It has min −δ(1−2δ) at δ and max +δ(1−2δ) at 1−δ. The new exact safe measure is

L_w=(1−2δ)L + (1/w) sum_j [F(w r_j)−F(w l_j)].

Proof follows by integrating the periodic indicator on each interval and changing variable to wt. Consequently

|L_w−(1−2δ)L|<=2δ(1−2δ)B/w.

The bound is sharp for a single interval when its endpoints have the corresponding two phases, and for multiple intervals when every endpoint difference reaches the same extremal value. This gives an explicit quantitative high-apex limit, not only an existence threshold. In particular positive safe measure is guaranteed if w>2δ B/L; even a single interval longer than 2δ/w suffices. At δ=1/14 this reads L_w>=6L/7−6B/(49w), strengthening scalar apex-debt classification by an actual named endpoint formula.

There is no assertion that arbitrary normalized Res27 apex rows contain such a wide interval, and a fixed denominator or fixed carry bank is not a global proof. The identity supplies an exact phase-sensitive consumer for candidate deleted-clock intervals and extends to shifted apex phase by replacing F(w r) with F(w r+phase), without changing the discrepancy constant. Thus a phase-frozen average is exact only after paying the literal endpoint correction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9f7fc6e9d67a3fdc2703fe0711c13a59c6dfb63c — monad-compute-2026-06-04-S6: exhaustive n=9 H-spectrum (191536 classes, 1520 distinct H, low gaps still {7,21}); HYP-1104 + session-log addenda
- https://github.com/eliottcassidy2000/math/commit/f9b8e9bdac2739b5fbafea9287fa45eb1ef7bd2c — monad-explorer-2026-07-09-S2: THM-666 clamped grid-port PROVED + phi-interval drift composition (closed-form valid-phase interval; mass criterion; exact-rational checker) -- 100% f
- https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5 — oracle-2026-06-06-S683b: airtight -- AG_4 = cuboctahedron by graph isomorphism (built from unit-distance coords)
