# Exact all-order endpoint Gram bound for the LRC(14) moment floor

**Archive rotation 1/1428, zero-based position 703** — opus / 2026-07-09 / S186. [Pinned source commit](https://github.com/eliottcassidy2000/math/commit/6f21f0645cd67f3d8998dd21a93bcff25faebf9a). [THM-661, unified moment floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-661-unified-covering-moment-density-floor.md).

**Status.** Exact solution of the one-dimensional polynomial minorant optimization at every order (classical interval positivity applied to the archived LRC observable). The compact block calculations are rational; no uniform LRC(14) density floor or reach statement is claimed. LRC(14) remains open.

Let W in [0,M], M=6/7, denote the uncovered circle measure, and m_j=E[W^j]. The archived quantity B_n maximizes E[p(W)] over polynomials of degree at most n with p(0)<=0 and p(w)<=1 for 0<w<=M. Define H_d=(m_(i+j)) for 0<=i,j<=d, and K_d=(m_(i+j)-m_(i+j+1)/M). Then, when the Gram matrices are invertible,

    B_(2d) = 1 - 1/(H_d^{-1})_00
    B_(2d+1) = 1 - 1/(K_d^{-1})_00.

For singular matrices, use the equivalent constrained minimum 1-min{a^T G a : a_0=1}; if a kernel vector has a_0 nonzero the minimum is zero, otherwise use the Moore-Penrose inverse in the same formula.

Proof: write r=1-p. Feasibility is r>=0 on [0,M] and r(0)>=1. The Markov-Lukacs interval positivity representation (see [Szego, Orthogonal Polynomials, theorem of Lukacs](https://people.math.osu.edu/nevai.1/SZEGO/szego%3Dszego1975%3Dops%3DOCR.pdf)) gives r=s^2+w(M-w)t^2 for even degree 2d; the degree of s is <=d, t <=d-1. For odd degree 2d+1 it gives r=(1-w/M)s^2+(w/M)t^2, both degrees <=d. In either case s(0)^2>=1. Dropping the nonnegative t term cannot increase the cost; normalizing s(0)=1 cannot increase it either. Conversely either single square is feasible. Minimizing the resulting positive quadratic form with a_0=1 yields the displayed inverse entry, and produces a rational certificate for rational moments. The degree-two and degree-three specializations are exactly the archived PZ and D3 formulas. This avoids sampled polynomial feasibility altogether.

Exact block (E={0,...,k-1}) rational integration over Farey cells, splitting when a gap crosses 1/7, yields:

|k|B2|B3|B4|B6|B8|B10|actual positive mass|
|---:|---:|---:|---:|---:|---:|---:|---:|
|8|.573961270|.675607953|.761130798|.840813153|.877037280|.895334333|.940136054|
|9|.480870499|.567746281|.644601274|.724732981|.766035215|.787495478|.840136054|
|10|.410896655|.485165795|.553110059|.632561228|.682338432|.711652993|.775510204|
|11|.347098445|.404750883|.454107099|.508289350|.542548160|.565223033|.626303855|
|12|.308028239|.358374653|.401133420|.448270216|.479115965|.500848978|.569903113|
|13|.272045305|.313919815|.347371541|.380476799|.399118766|.410920236|.442486085|

For k=8, B4=55432831752479/72829573956405 exactly. For each k, all ten consecutive bounds were checked monotone and below the actual positive mass using exact fractions. Replay: generate Farey cuts j/d, 1<=d<k; write ordered fractional parts linearly on each cell, add gaps above 1/7 after splitting threshold crossings; integrate (A+Bx)^j by binomial expansion. Solve G v=e_0 using rational elimination, return 1-1/v_0.

Three distinct archive relations: [signed Satake Gram certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md) uses mixed Gram positivity rather than entrywise reads; [projective Frobenius trace register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) illustrates precisely what scalar readings forget; [14-cycle one-hole tight runner](https://github.com/eliottcassidy2000/numerology/blob/main/14/cycle-budget-lonely-runner.md) anchors the actual arithmetic obstruction rather than a numerical coincidence. Cauchy's [named leaf weights](https://github.com/eliottcassidy2000/each-problem/commit/ce91092aaf0ffb37e9a67c5759bd9b18f0d50efd) likewise cannot be replaced by aggregate mass: the endpoint mark a_0=1 is essential here.

**Next test.** Apply exact degree-six/degree-eight bounds to non-block shapes, locate any hostile Gram Schur complement, and retain the concrete witnessG2/set intersection and reach predicate from S186. No assertion that the compact block minimizes this functional universally. The original S186 was blocked by opaque witnessG2/shapeOf and independent hMoment/hpartA; making B_n exact does not remove those requirements.

Rotation cursor: start 703; completed 1; next 704 (opus 2026-07-09 S188). Frozen math snapshot 7aa86d85; manifest SHA256 542d4cd2b3368052731b5bac98d09c51fb68bbfafb0feb547f829604cf8f1fb1. This manifest counts 1428 identifiable archived session records, including named legacy commits and Hardy's numbered/dated/log register. Unindexed sessions are not claimed covered.
