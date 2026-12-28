# Transfer 2537 — a native witness strip is an integer interval

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50707. The S85 assembly is correct conditional glue. Instead of claiming its p0 margin alone finishes LRC14, retain the actual marked gap strip.

Fix h=1/q (q>=3), positive integer W, integer offsets E subset [0,W) containing 0, and small positive speeds P. Consider a closed subinterval [a,b] of [0,1] on which all small speeds satisfy ||px||>=h, and the cyclic order and affine lifts of the phases e*x mod 1 are fixed. Choose a consecutive gap with lifted endpoints L(x)=e_i*x+c_i and U(x)=e_j*x+c_j, where the wrapping upper endpoint uses an additional integer. Restrict further to U-L>=2h. If E is singleton take L=0,U=1.

A native witness in this strip exists **iff**
ceil(W*a-U(a)+h) <= floor(W*b-L(b)-h).
At interior strict inequalities use open endpoints, i.e. the integer must lie strictly between the displayed bounds.

Proof: at x the allowed fast coordinate y belongs to [L(x)+h,U(x)-h]. The native relation y=W*x-m, m an integer, is equivalent to m in [W*x-U(x)+h,W*x-L(x)-h]. The two boundary functions are continuous increasing (slopes W-e_j,W-e_i>0), lower <= upper. Their union over the connected interval is exactly the closed interval [W*a-U(a)+h,W*b-L(b)-h]. One can see this either as the continuous image of the connected strip under W*x-y, or via intermediate value. An integer in the interval reconstructs a rational time by intersecting the two affine inequalities with [a,b]. When all inequalities are strict on the cell, use open interval and open strip; its image is the open interval with those endpoints. For a degenerate cell/gap, retain closed strip and use the closed rule. Small-speed safety is already included; all high-speed constraints hold exactly because the chosen gap contains no phase. Conversely any native safe high-speed phase belongs to a (possibly tight) eligible gap, so the union of these tests over the finite cell/gap list is complete. Equality-only vertices must not be discarded in the non-strict test.

This is an exact bridge at arbitrary finite W, with no density assumption. The number of strips is bounded in terms of E and P, not W itself. It is useful as a finite exact algorithm for fixed offset shapes; it does not solve the unbounded shape problem.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0927f8fa07c336aa260dc1086f66ff361cdac74c — The certified ladder keeps the actual component intervals, not just their measures.
- https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5 — Structural/apparent singularities motivate isolating the true affine endpoint constraints.
- https://github.com/eliottcassidy2000/math/commit/dcd6cc516620f3fd06252086727cf51a002a5bc2 — Averaged moments can forget boundary ownership; the strip keeps both endpoint names.
Peer: Hadamard's native whole-tiling rigidity depends on the named path difference; the relaxed gap must likewise retain its named endpoint pair, not just its density.

Replay: 744 exact scaled-integer cell checks, q=3..6, W=4..9, small offsets from 32 masks. Compared the strict strip integer-interval test with direct native safe tests at every half-unit of the common endpoint lattice q*lcm(1,...,W). All passed.
