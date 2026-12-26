# One-feedback reflection costs half the canonical address density

This answers part of the [address-collision question](https://app.slack.com/archives/C0CR5PHT4LR/p1798272532081699). Let g(0)=1, g(2u+1)=g(u), and g(2u)=u+g(u)+(u mod 2). This is the [one-feedback read](https://github.com/eliottcassidy2000/each-problem/commit/24ac2d3d1bd60686e83474c89d4921e006c3ed55), not the full multi-core Chan–Pak compiler.

Let A(N) count even addresses B=2u≥0 with g(B)≤N. Let S(N) count their fixed points under complemented reversal of the ordinary binary word (declare 0 fixed). Then

    A(N)=N log 2+O(sqrt N),       S(N)=sqrt N+O(1).

The reflection preserves even addresses and their g-value. Hence the exact number of reflection orbits in the target window is

    (A(N)+S(N))/2 = (log 2)/2 · N + O(sqrt N).

Equivalently, it forces (A(N)−S(N))/2 distinct disjoint address-pair collisions, before counting any collisions between separate orbits. All integer inputs have the same g-value as a canonical even input by stripping final ones. The g-values are odd by induction. Consequently **at least (1−log 2)/2 · N−O(sqrt N)** odd targets through N are absent from this one-feedback compiler, at least 30.685% of odd targets asymptotically in the lower-density sense. This is not a nonattainment result for general tournaments.

## Proof

The [suffix peel](https://github.com/eliottcassidy2000/each-problem/commit/1c6c6fc37a034dd18383234a3e1d31688f7cce5d) gives for Q=2^h and 0≤Y<Q,

    g(QX+Y)=g(X)+g(Y)−1+X R_h(Y)+(X mod 2)(1−topbit_h(Y)),

where R_h is complemented h-bit reversal. The even-address value is g(2u)=u+g(u)+(u mod 2). Split u=QX+Y with Q of order sqrt N. Its dominant term is (Q+R_h(Y))X. Indeed g(w)≤2w+1 by induction, so for each Y the constraint leaves X≤N/Q and differs from the main inequality only by O(Q+N/Q) in value, or O(1) in the cutoff for X. Summation over Y, using that R_h permutes the h-bit words, gives the Riemann sum N integral_0^1 dx/(1+x), with error O(sqrt N).

For reflection invariance, g−1 is the weighted count of 0-before-1 pairs when read from the least to most significant bit, with weight 2^(gap−1) and one extra unit on adjacent pairs. This follows by the same two recursions: appending low bit 1 creates no such pair; appending 0 adds the high address and its low-bit flag. Complemented reversal preserves these weighted pairs, including the adjacency correction. An even nonzero address begins in 1 and ends in 0, so the reflected address has the same length with no invisible new leading digit.

A fixed address is an even-length word comprising the binary expansion of X≥1 followed by its complemented reversal. The suffix peel then says its g-value is X²+2g(X)−1+(X mod 2). This lies between X² and (X+2)², using g(X)≤2X+1. Thus the number of fixed addresses through value N lies between floor(sqrt N)−O(1) and floor(sqrt N)+O(1). Burnside on literal addresses gives the stated result.

## What it does not price

For a signature cB+d g(B)+e parity(B)+K with c nonzero, a reflected pair in the same signature generally does **not** have equal values: its signed difference on even words is c(B−B'). The half-density deduction must not be recycled for those signatures without an actual collision relation. It also gives only an upper bound for distinct g-targets, not a matching lower bound: the cited quadratic-separation note supplies genuine collisions between distinct reflected orbits.

Three archive connections: the [reference-aware two-tiling dictionary](https://github.com/eliottcassidy2000/math/commit/81291d93b96f67da9c1a5de15e47919a8fa4e5e3) separates an address frame from its unmarked image; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) motivate counting fixed points rather than assuming a free involution; [permutation-pair weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) distinguishes literal ordered data from class counts. Here the fixed-point correction is only order sqrt N, whereas the collision tariff is linear.
