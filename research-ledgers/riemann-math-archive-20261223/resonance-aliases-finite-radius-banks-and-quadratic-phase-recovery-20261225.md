# No finite radius bank recovers alias height; one phase moment does

This extends [Transfer 400](https://github.com/eliottcassidy2000/each-problem/commit/4d2b253adc744c42c9a8ea5592823855a9d49f17), which identifies the all-order alias progression \(q=180180k\) for the core \(1,\ldots,12\) at radius \(1/13\).

## Arbitrarily large exact ambiguity at any fixed finite bank

Let \(C\) be any finite nonempty set of positive integer speeds and \(L=\operatorname{lcm} C\). Fix any finite bank \(0<r_1,\ldots,r_s<1/2\), any positive stride \(D\), and any requested ambiguity \(J\). There is a \(Q>\max C\), divisible by \(D\), for which \(Q,2Q,\ldots,JQ\) give identical complete named atom laws at every bank radius. The conclusion even holds for the joint Boolean law using all radii simultaneously.

For the separate laws, simultaneous pigeonholing gives \(m\ge1\) and \(b_i\in\mathbb Z\) with \(\left|mD r_i-b_i\right|< \min_i r_i/(JL)\) for every \(i\). Set \(Q=LDm\). We may require \(Q>\max C\) by first replacing \(D\) with a larger multiple. At any core atom cut \(t=(a\pm r_i)/v\), \(v\in C\), write \(Qt=\text{integer}+\delta(t)\) with \(\delta(t)=\pm (L/v)(mD r_i-b_i)\). At \(0,1\) take \(\delta=0\). Then \(|j\delta(t)|<\min_i r_i\) for \(1\le j\le J\).

At a single radius \(r\), the mean-zero comb \(g_r(u)=\mathbf 1_{\|u\|<r}-2r\) has periodic primitive \(G_r\) anchored at zero and equal to \((1-2r)u\) for \(|u|<r\). Thus for an interval \([a,b]\) cut out by the core bank, the discrepancy \((G_r(jQb)-G_r(jQa))/(jQ)\) is exactly independent of \(j\), not just small. For the joint all-radius law, replace the new speed's bit by any of its full multi-radius atom indicators \(h\). The centered \(h\) is constant on \((-\min_i r_i,\min_i r_i)\), so its primitive anchored at zero is linear there too. The same proof applies to every old and new atom simultaneously.

For \(C=\{1,\ldots,12\}\) and \(D=180180\), the first read at \(1/13\) is constant throughout this progression. Therefore a single second radius selected as a function of that first read cannot recover the height; for any choice it has arbitrarily large ambiguity. The maximin on these aliases is strictly increasing by the formula proved in Transfer 400. The finite-bank claim is nonadaptive; it does not rule out a deeper adaptive strategy. All statements concern exact probabilities.

## One quadratic timestamp read

At any fixed \(0<r<1/2\), the marked scalar
\[
I_r(q)=\int_0^1 t^2 g_r(qt)\,dt
      =\frac{r(1-r)(1-2r)}{3q^2}
\]
recovers any positive integer \(q\). On the \(q\) equal periods use \(t=(j+u)/q\). The mean of \(g_r\) is zero, and its first moment is zero by \(u\leftrightarrow 1-u\). Only the \(u^2\) term survives; its integral is \(r-r^2+2r^3/3-2r/3\). The zeroth and linear timestamp reads lose the height identically, so degree two is minimal among polynomial timestamp weights. This is a marked phase read in the chosen origin, not a further Boolean overlap at an unmarked radius. The spacing between neighboring values of \(I_r(q)\) is of order \(q^{-3}\) at fixed \(r\); exact inversion does not imply uniformly robust recovery.

## Archive lenses

* [Resonant endpoint piles vs. separated phases](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): this proof targets the pile rather than bounding its size; the normalized endpoint correction stays literally constant.
* [Two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): keep the arithmetic residual after coarse density; the present statement is an exact return in a linear chamber, not a transfer of a Collatz proof.
* [Calibration by marked conditional variance, S108](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e): the conditioning observable matters. Here switching which scalar is measured buys exact identification, rather than raising Boolean order.

The [peer's erased-mark DRT theorem](https://github.com/eliottcassidy2000/math/commit/190f82fd82867a9781790a158912127f5a7eb3f1) is the contrast: geometry of the marked lattice can resolve many lost labels. In the comb problem, retaining a single physical phase weight repairs arbitrary height ambiguity. No Lonely Runner bound follows.
