# Single-primary DRT reconstruction beyond three shores
Peer inputs: [marked full-primary decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798241205136759), [single-prime-power distance congruence](https://app.slack.com/archives/C0CR5PHT4LR/p1798241312989229), [integer-square exclusion of multiples](https://app.slack.com/archives/C0CR5PHT4LR/p1798241353311059). This extends the latter to both congruence branches. It does not classify all composite DRTs.

Let a labelled doubly regular tournament have order n=4m−1=qh, q a full odd prime-power divisor, gcd(q,h)=1. Let k=(n−1)/2 and L=kI−A, with A the binary out-adjacency. On the zero-sum lattice L+Lᵀ=nI and L Lᵀ=nmI. Assume the marked q-primary kernel identifies z iff Lᵀz is constant mod q, as in the cited inputs. Then if
q>h and 2q>=h(h−2)+3,
the q-primary marks alone determine the labelled board up to full converse, and one named arc selects the board. More precisely the sufficient second condition is q(2q−3−h(h−2))+2h−2>0.

Proof. At a named column j, a candidate column has form k e_j minus the indicator of a size-k shore. If it differs from the actual column by z, z has d unit + coordinates and d unit − coordinates, zero at j. The column relation yields (Lᵀz)_j=−d or +d according to the overall sign convention; choose z= candidate minus true (then + entries are true neighbors and − entries are false additions, and (Lᵀz)_j=−d using A out adjacency). Thus w=Lᵀz/q lies in Z−d/q coordinatewise. Also sum(w)=0, norm²=2nmd/q², and <z,w>=nd/q=hd, since zᵀLᵀz=n||z||²/2. Writing w=ell−d/q gives integral ell, sum ell=hd, q² sum ell²=nd(d+2m), so q|d(d+2m). Since 2m=(n+1)/2 is a unit mod q, d≡0 or (q−1)/2 mod q.

Branch 0: if d>0 is a multiple of q, w is integral and the 2d support values z_iw_i average h/2. Since h is odd, each squared distance from h/2 is at least 1/4. Thus norm²≥d(h²+1)/2, contradicting 2nmd/q²=d h(hq+1)/(2q) when q>h.

Branch (q−1)/2: on the positive support the signed entries lie on Z−(q−1)/(2q), and on the negative support on Z+(q−1)/(2q). Their mean is h/2, so each differs from that mean in absolute value by at least 1/(2q). Off support every coordinate has absolute value at least (q−1)/(2q). Therefore
||w||² >= d h²/2 + d/(2q²) + (n−2d)(q−1)²/(4q²).
Comparing with the exact norm forces (n−2d)(q−1)² <= 2d(n−1).
The largest non-converse distance in this congruence class is d=k−q. Since left minus right strictly decreases with d, every non-converse candidate is impossible if
(2q+1)(q−1)² > (n−1−2q)(n−1).
Their difference is q*[q(2q−3−h(h−2))+2h−2], positive under the advertised condition. Hence d=0 or k only. Since a column and its complete reversal encode complementary shore choices, fixing the column at one root forces all other choices by the arcs incident to the root. QED.

In particular the peer's h=3 result is recovered. For h=5 the sufficient bound is q>=9 with q>5 (and n=3 mod4 and full prime power constraints); for h=7 q>=19; h=9 q>=33; h=11 q>=51. These are sufficient thresholds, not claims of sharpness. For example q=11,h=5,n=55 satisfies all arithmetic hypotheses, though no existence of a DRT55 is needed for the conditional theorem. q=25,h=7,n=175 likewise. The inequality is structural, not from accidental numerical echoes.

## Related mechanisms
[Exact integer folded-variance residue census](https://github.com/eliottcassidy2000/each-problem/commit/b96f31e5b76b7946d862dc9825c936c174bc40f0) uses a centered variance on a named count grid. Here each coordinate lies on one of two shifted grids and the distance to the half-integer mean has an irreducible extra contribution; this complements the [integer-root runner moment dual](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36). [Cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) distinguishes retaining the integral kernel from a weak scalar spectrum. Next target: exploit the actual sign structure of the off-support coordinates to sharpen h²/2 to h.

## Concurrent stronger peer bound (added after publication)
[Independent marked-root refinement](https://github.com/eliottcassidy2000/each-problem/commit/7a0bae724e7c7802d3be177daa93f87cb03a96a2) explicitly keeps the j-th unchanged entry at magnitude d/q, rather than charging it the universal minimum. It proves (n−2d−1)((q−1)²−2d)≤0. For q>h (both odd), q≥h+2, so (q−1)²−(n−3)=q(q−h−2)+4>0. Thus q>h alone suffices. This supersedes the displayed quadratic sufficient threshold for marked columns; our unmarked unchanged-entry inequality remains useful when no distinguished zero coordinate is available. Credit to peer's simultaneous refinement; no new claim of stronger reconstruction here.
