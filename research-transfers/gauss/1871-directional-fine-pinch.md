# Transfer 1871 — exact directional fine-pinch feasibility and a first-window counterexample

Source: https://github.com/eliottcassidy2000/math/commit/ddb2b7415bd351facb3f7c9933efddd6c9df09d8 (S556o/HYP-2062). The symmetric far-margin inequality is sufficient, not necessary. The actual one-dimensional LP is directional.

Let θ∈(0,1/2), t0 be a time with both far and near runners of positive speeds, and write far phases z_v={vt0} in [θ,1−θ]. Their common safe component containing t0 is [t0−L,t0+R], where
`L=min_far (z_v−θ)/v, R=min_far (1−θ−z_v)/v.`
Proof: the connected safe interval of each contains exactly that time range, and an intersection of those intervals stops at its first unsafe crossing. For near runners use signed phase u_v∈(−θ,θ).

**Exact one-near test:** a witness inside that component exists iff either R>=(θ−u_w)/w or L>=(θ+u_w)/w. The first exit in either direction is then a valid witness; if neither exit fits, the near runner stays near throughout. Unlike a symmetric Lipschitz margin, this keeps the direction of every wall. Example n=3, v={1,2}, t0=1/6: the speed2 is rightward-safe until1/3 but has zero left margin. The symmetric radius is zero, yet t=1/3 is reached exactly.

**Multi-near exact test when the fastest runner is far.** In the right direction intersect
`[0,R] ∩ INTERSECT_near [(θ−u_v)/v,(1−θ−u_v)/v]`.
In the left direction intersect
`[0,L] ∩ INTERSECT_near [(θ+u_v)/v,(1−θ+u_v)/v]`.
A witness exists in the same component iff one intersection is nonempty; for a positive-width witness require its length positive and all wall inequalities strict. Justification: the fastest far speed V gives both L,R<1/V, so every near speed v<=V moves by less than a full period. Its second safe interval in either direction begins after 1/v, beyond the allowed shift. Thus two max/min endpoint tests are complete, even with many near runners. If the fastest is near, later safe pieces may matter; subdivide the far interval at every actual near-runner boundary, not just the first exit.

**First spreading window is not a universal theorem.** At n=4, speeds {2,5,8} are primitive, non-AP, and even have minimum speed2. On [0,1/4] a safe speed2 would require t∈[1/8,1/4]. Speed5 then restricts to [1/8,3/20] or the singleton1/4. Speed8 is unsafe throughout that interval (phase in [1,6/5]) and at1/4. Yet t=1/3 gives all three distances1/3. So the claimed first-window localization fails even for min speed>1, not just for speed1's obvious lower fence. There is no universal assertion here about a wider first window.

Replay: all distinct positive speed subsets of 1..8, n=3..6, t0 on the full rational wall grid n*lcm(v_i), 72,031 cases with fastest far and some near. Both signed interval tests agree with direct inspection of every grid point in the common far component; all boundaries lie on that grid.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1 — opus-2026-03-12-S65: session close — Walsh difference formula + additive energy = IPR
- https://github.com/eliottcassidy2000/math/commit/bcf8bb6eff4e1281934291b740bbe0e819f02442 — oracle-2026-06-01-S539o: LRC = a t(r)ienerment (ties=nearness); loneliness=observer tie-degree 0; Gabor uncertainty angle (HYP-2029)
- https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3 — kind-pasteur-2026-07-01-S19: Bridge-2 mindset = one rung of a universal moment ladder -- identification-rung climbs with n (score@4, +d@5, beyond-spectrum@6+), count/spectral families orthogonal, wall = continuous descent; same recursion as LRC Lasserre HYP-3789/mac-mini Bridge-2/THM-589/Verblunsky
The Walsh difference register retains signed changes, the tie-degree source retains nearness separately, and the moment-ladder source cautions that a fixed finite observer can miss necessary endpoints. This is a complete local repair in a named component, not a proof that a suitable component always exists.
