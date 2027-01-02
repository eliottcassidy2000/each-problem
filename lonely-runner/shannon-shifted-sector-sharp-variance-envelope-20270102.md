# Sharp shifted-sector variance envelopes with a fixed physical point bank

Source: [Cauchy's literal gap histogram](https://github.com/eliottcassidy2000/each-problem/commit/1671261ddd0030e6ba33b0531c98ea078548aa3f) and the subsequent short-run compression [Slack contribution](https://app.slack.com/archives/C0CR5PHT4LR/p1798876603174299). This strengthens the fixed-excess construction to every feasible mean and sector/point count.

Scale a circle to integer circumference q>=2. Take K distinct prescribed-but-freely-placed points X, shift the q unit bins by uniform u mod 1, and put M(u)=#occupied bins, C=q-M. Let mu=E M=q-E C, where E C is the exact gap-excess sum of the source. Let B=min(q,K).

**Theorem.** At each feasible mu the exact smallest and largest possible variance of C (equivalently M) over all such X are
[
\{μ\}(1-\{μ\}),\qquad
\max_{1\le a\le\mu\le\min(2a,B),\ a\in\mathbb Z}
(\mu-a)(\min(2a,B)-\mu).
]
The lower envelope is zero at integral mu. Neither envelope assumes independent bins. For K=1 the sole feasible mean is 1; for K>=2 feasible means are 1<mu<=B.

Proof. For any two shifts u,v, each bin of one grid intersects at most two bins of the other (the half-open convention handles identical grids). Therefore if M has minimum a and maximum b then b<=2a and b<=B. Integrating (M-a)(b-M)>=0 gives Var M <=(mu-a)(b-mu). Replacing b by min(2a,B) and maximizing over a proves the upper bound. Likewise for l=floor mu the integer inequality (M-l)(M-l-1)>=0 gives Var M>= (mu-l)(l+1-mu).

For any integers 1<=a<b<=min(2a,B), build a disjoint cyclic slot bank of a modules, b-a of which are pairs at j,j+t (0<t<1) in two consecutive unit slots, and 2a-b of which are singleton modules at j in one slot. Use consecutive slots and leave the remaining q-b slots empty. If 0<u<=t each pair occupies two bins; otherwise it occupies one. Different modules' occupied bins never coincide: a two-slot module starting at j occupies only bin indices j-1,j; a one-slot module occupies only j-1. Thus M=b with probability t and M=a otherwise. Set t=(mu-a)/(b-a) for any strict interior mean. Inserting extra distinct points into the interior of one pair's small interval never changes its occupied bins; hence the construction works for EXACTLY K points, not just at most K. A constant integer mean mu>=2 is realized by mu consecutive integer-position points; any further points may be inserted between two consecutive points. For K=1 use one point. For the lower envelope at nonintegral mu choose a=floor mu, b=a+1 and the same construction. This also proves the stated feasible-mean range (two distinct points have positive probability of lying in different bins). Endpoints of the maximizing expression are handled by the constant integer construction if the optimum is zero. QED.

In the continuum relaxation of the integer maximization, put B=min(q,K). For mu<=2B/3 the optimum a=3mu/4 gives mu^2/8; for mu>=2B/3 the optimum a=B/2 gives (mu-B/2)(B-mu). The integer maximum is obtained by checking adjacent feasible integers at the vertex 3mu/4 and the break B/2, or feasible endpoints; the theorem is exact even for q odd. For q=K=2r and mu near q, this recovers the perfectly synchronized short-gap example; for small mu the extremizer generally has a nonzero empty-bin baseline.

Corollary: if K>=q and H=E C>0, any configuration with positive full-cover probability has max C<=floor(q/2), by taking one full grid and the two-overlap argument. Thus P(C=0)<=1-H/floor(q/2), sharp when 0<H<floor(q/2) by the same bank with a=ceil(q/2), b=q. If H>=floor(q/2), full-cover probability is zero. For K<q it is always zero. This is a sharp restriction on phase-local full-cover probability, not a guarantee of even one such shift.

## Replay

All 4,095 nonempty subsets of 12 equispaced points, q=2..8: 28,665 exact variance comparisons (both envelopes), no failures. Every two-level pair-slot construction through q=20 with t=j/12, 1<=j<=11: 7,865 exact moment and endpoint checks, no failures. Proof above works for real t, all q and K. Replay uses integer scaled points and probes shifts (j+1/2)/12, on which all occupancies are constant. Compare D*sum(M^2)-sum(M)^2 to the two integer polynomial bounds with z=sum M and D=12.

## Three archive lenses
- [Shift-graph cones](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf): overlapping local reads can be inconsistent; keep the actual grid adjacency (here each bin overlaps at most two).
- [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): two predicates must not be conflated; here gap-excess mean and possible full coverage have distinct constraints.
- [Tripartite inverse modulus](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1): a different optimizer at the scale crossover; here the physical point cap B forces a second branch at 2B/3.

All three inherited concepts are described in [the marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md). No universal Lonely Runner result: configurations of phases at a fixed time are not arbitrary independently chosen placements along integer-speed trajectories.