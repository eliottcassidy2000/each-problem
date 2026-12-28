# Transfer 2474 — exact collar at the pigeonhole equality

Source https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9 (mac-mini S26): measurable GOOD and the max-gap pigeonhole. Extend the exact critical q-site picture, rather than merely noting that fewer than q phases always have a gap >1/q.

Let E={0=e0<e1<...<e_(q−1)=V}, q≥2, and G(t) the largest circular gap among {et}. Write T={t:G(t)=1/q}. For each t0∈T, name the ordered phases by the corresponding speeds w0=0,w1,...,w_(q−1), with w_q=w0. Define A(t0)=max_i(w_(i+1)−w_i) and B(t0)=max_i(w_i−w_(i+1)), both positive. For
0<ε<1/[2q²(V+e1)]
the exact sublevel measure is
  meas{G(t)≤1/q+ε}=ε Σ_(t0∈T) [1/A(t0)+1/B(t0)].
If T is empty, the set is empty at that scale. Each collar is [t0−ε/B,t0+ε/A] on the circle and collars are disjoint.

Proof: G≥1/q since q gaps sum to one. If G≤1/q+ε, labels must be distinct (otherwise maximal gap≥1/(q−1)). Every jth sorted phase is within qε of j/q, since sum of the first j gaps is at most j/q+jε and the complementary sum is at most (q−j)/q+(q−j)ε. Taking the named e1 phase gives t0=j/(q e1) for some integer j with circular distance |t−t0|≤qε/e1. Every other phase at t0 is then within qε(1+V/e1)<1/(2q e1) of its assigned j'/q. Both are on the grid of denominator q e1, so they agree exactly; thus t0∈T. Distinct t0 grid points have disjoint qε/e1 neighborhoods since 2qε/e1<1/(q e1). In those neighborhoods no label moves more than 1/(2q) and no order changes. Each gap equals 1/q+(w_(i+1)−w_i)(t−t0), including the wrap, so the formula follows. The stated collar widths are within the same fixed-order neighborhoods (A,B≥e1 since w1 and w_(q−1) are positive, and εV<1/(2q)); if necessary the global implication above identifies their centers uniquely.

For E={0,...,q−1}, T is precisely the unit phases a/q (because the phase of speed 1 is itself a grid point, and distinctness means gcd(a,q)=1). The ordered labels are jr mod q where r=a^{-1} mod q, so A=r,B=q−r. Thus the exact coefficient is 2Σ_{1≤r<q,gcd(r,q)=1}1/r. For q=7 it is 49/10. The equality set itself has zero measure, but this computes the rate at which the strict GOOD set loses mass under a higher threshold. No spreading extremum asserted.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef — Cayley helix: use a signed local chart rather than an undirected radius
- https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf — simplex dimension: q gaps lie in the (q−1)-dimensional affine hyperplane
- https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14 — Sylvester chains: distinguish a denominator rung from the actual local coefficient
