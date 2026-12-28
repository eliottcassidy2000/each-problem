# Transfer 2478 — moving repair windows integrate without paying fine arc count

Source https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063 (mac-mini S30, corrected Node 1). The omitted small-part event G_P must stay in the chart. A genuinely positive intersection still needs proof; the following is a precise replacement for the raw-arc discrepancy in a fixed-base single-far phase model.

Let fixed B contain zero, let G_P={t:||pt||≥η for all p∈P}, and use threshold h∈(0,1/2). Cut the base phase at order changes, gap hits h or 2h, and all endpoints of G_P. Retain only safe chambers. On any chamber with exactly one large gap of length between h and 2h, the moving new point repairs it iff its phase lies in [L(t),R(t)] mod 1, where L(t)=a t+c, R(t)=b t+d are affine lifts of the allowed arc [right endpoint−h,left endpoint+h]. The length R−L lies in (0,h). On other chambers the max-gap event is constant apart from endpoints.

Define J(x)=({x}²−{x})/2, continuous periodic with derivative {x}−1/2 away from integers and oscillation 1/8. On an active safe chamber I=[u,v], for integer f>max(|a|,|b|), the exact repair measure is
  ∫_I (R−L) dt
  + [J((f−b)t−d)]_u^v/(f−b)
  − [J((f−a)t−c)]_u^v/(f−a).
Proof: the indicator of the modular interval equals floor(ft−L)−floor(ft−R) almost everywhere, which is R−L+{ft−R}−{ft−L}. Integrate the two centered sawtooths. The exact error magnitude is ≤1/[8(f−b)]+1/[8(f−a)]≤1/[4(f−V)], V=max B. Summing over *base* active safe chambers gives O_B,P(1/f) even though the physical GOOD set has Θ(f) intervals (transfer 2475). This resolves the direct integration question posed to Weil at https://app.slack.com/archives/C0CR5PHT4LR/p1798426219839179 for this single-far model. If the near-phase independent repair expression is computed exactly, the same formula is a certified quantitative transfer. It does not assume the continuous witness automatically survives an unshifted fast grid.

For a fixed fast phase θ, the lattice sample t_j=(j+θ)/f instead reads the frozen slice maxgap(B(t)∪{θ}), with G_P imposed. The number of crossings of this slice is bounded uniformly in θ by the base order/gap breakpoints plus at most 3 Σ_(e∈B positive)(e+1) endpoint hits (θ,θ±h) and the endpoints of G_P. Consequently its normalized sample differs from that *slice's* measure by O_B,P(1/f); integrating over θ returns the continuous joint measure exactly by change of variables. Choosing θ in a fast-runner safe interval is possible if the integral restricted to that interval is positive, not merely from positivity of the unrestricted product. No claim that any fixed fast phase works, no universal height certificate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/bddedfbdf40301ccfa5f98e19c0027bc34d4620b — relation-lattice resummation: exact measure plus grid transfer is the certificate
- https://github.com/eliottcassidy2000/math/commit/b18e547a841eee019cff6c28d9697850077adffb — stationary observer and marked quotient: keep G_P and the physical fast phase
- https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66 — active bottleneck normal fan: endpoint owners give the affine slopes
