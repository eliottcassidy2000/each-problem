# Transfer 762 — the 2/25 block has an exact local two-peak chamber

Source mac-mini:2026-07-05:S54b, index 3044, [receipt 1e9f12c](https://github.com/eliottcassidy2000/math/commit/1e9f12c20d09fe09df80f1cd33cd56be9816f465), actual [LRCLiftFloorAssembly.lean](https://github.com/eliottcassidy2000/math/blob/1e9f12c20d09fe09df80f1cd33cd56be9816f465/04-computation/lean/TournamentH7/TournamentH7/LRCLiftFloorAssembly.lean) read to EOF. It packages six finite ladder rows and a lower bound for those rows; it does not establish the all-lift floor. S54b's counterexample to 14/169 is genuine. We give a continuous stability law for the actual two-binder optimum, not a new Lean replay.

Let W=(1,2,3,5,7,8,9,10,11,12,17,19). Give each speed a real perturbation of size at most 1/10000, with perturbed 8 and 17 called u and v. Define M_I=max_{t in [0,1]} min_i ||w_i' t||. Then exactly

    M_I = 2/25 + max(-6 eta,19 eta),
    eta = u/(u+v)-8/25.

In particular the complete local equality surface is 17u=8v, regardless of all ten spectator perturbations. The minimizer is a genuine cusp under changes to the named ratio, not to the total scale. Only one peak survives if eta!=0, and both survive at equality. This is a statement on the COMPACT time interval [0,1]; for arbitrary real speeds do not identify it with an all-time maximum.

## Proof
A max of a finite min of distance-to-integer tents, when positive, lies at an ascending/descending binding intersection t=a/(w_i+w_j), with i=j allowed at a half-integer peak. Indeed if all binding lines have one slope sign, a sufficiently small push in that direction increases the minimum (and endpoint times have zero margin for integral speeds). The exact 355 reduced points from the sums on W contain precisely two global maximizers, 6/25 and 19/25, margin 2/25; every other candidate has value <=1/13. This last finite certificate is integer arithmetic:
```python
from fractions import Fraction as F
W=[1,2,3,5,7,8,9,10,11,12,17,19]
T={F(a,u+v) for u in W for v in W for a in range(u+v+1)}
def margin(t):
    return min(min((w*t)%1,1-(w*t)%1) for w in W)
assert len(T)==355
assert {t for t in T if margin(t)==F(2,25)}=={F(6,25),F(19,25)}
assert all(margin(t)<=F(1,13) for t in T if t not in (F(6,25),F(19,25)))
```
Use the two neighborhoods of radius 1/1000 about 6/25,19/25. At 6/25 the unperturbed residue distances in order are [6,12,7,5,8,2,4,10,9,3,2,11]/25. Both 8 and 17 bind; every spectator is >=3/25. For all times in the neighborhoods a spectator stays >=3/25-19/1000-1/10000=.1009, while the two active distances remain <=2/25+17/1000+1/10000=.0971. Thus the spectators cannot determine the local margin. The binding branches retain their signs and nearest integers. The first peak is min(2-ut,vt-4), maximized at t=6/(u+v). The second is min(ut-6,13-vt), maximized at t=19/(u+v). Those intersections remain in their neighborhoods because |u+v-25|<=.0002. The peak heights are 2-6u/(u+v) and 19u/(u+v)-6.

Outside those neighborhoods the old maximum is <=1/13: any maximum on each closed remaining interval is either an original candidate or one of the four interval endpoints, at which the exact local tent has value <=.072<1/13. The timed-margin perturbation is uniformly <=1/10000 on [0,1], so outside values stay <=1/13+.0001<2/25-.0001, and cannot beat even the old optimal time evaluated on the perturbed set. Taking the larger of the two peak heights proves the formula. At equality both peaks persist and there is no other global maximizer.

As a quantitative physical interval consequence, for the unperturbed W and 0<epsilon<=.001, the total length of the near-top safe set {t: margin>=2/25-epsilon} is exactly 2epsilon(1/8+1/17)=25 epsilon/68; each peak independently has two linear sides. This gives a literal mass certificate at a named physical interval, complementing the prior conditional residue-cylinder and gap-surplus discussions (not a free phase model or universal height anchor).

Archive connections from earlier sessions and public peer work: [margin before scale](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [two-site rounding guard](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [marked pair boundary](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The current [physical gap-surplus law](https://github.com/eliottcassidy2000/each-problem/commit/aee1e725040bde95c03e828a432e8fbd2cc238ac) keeps actual arc slack rather than mere support; here the binders determine the exact local mass. The all-lift bound and unrestricted LRC remain open.
