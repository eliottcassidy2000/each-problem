# S284 — sharp pair-event tariff, beyond the Lean algebraic spine

Source [S284, THM-750 renumbered from THM-748](https://github.com/eliottcassidy2000/math/blob/b3b8ed235fa44ca4561cca944bb966048030f5d8/04-computation/lean/TournamentH7/TournamentH7/LRCClosedBudget.lean) (archive record 3757). The source formally proves kappaD_bound = 3 delta/(2W). We strengthen it analytically; no new Lean compilation claimed.

For death put delta=j_up-j_lo>0, a=W²/((W+j_up)(W+j_lo)) in (0,1], and phase phi in [0,1]. The signed normalized correction is
```
f(phi)=W kappaD/delta = a(max(phi-x,0))-phi²/2.
```
For x>=0, f>=-1/2 and f<=phi-phi²/2<=1/2. Both signs are sharp in the unfenced continuous phase model: at x=1, phi approaches 1 the lower value is -1/2, and x=0, phi approaches 1, W grows with fixed slopes for the upper value. This yields **delta/(2W)**, three times better than the existing universally proved bound.

If 0<=x<=1, exact extrema over the closed continuous phase interval are
```
min f = min(-x²/2, a(1-x)-1/2)
max f = max(0, a²/2-a*x) when a>=x; otherwise 0.
```
Indeed on [0,x] the function is -phi²/2, and on [x,1] it is concave with stationary point a. Continuous closure is used at phi=1; an aligned actual event at phase zero is read as zero in the source. Birth is the reflected formula x->1-x, phi->1-phi, with the source's explicit aligned-event convention. The phase-zero birth *raw expression* may not vanish; it is the piecewise evK that skips it.

For a fence lambda<=x<=1-lambda, 0<lambda<=1/2, and a>=1-lambda/2, the minimum at any x is at least -(1-lambda)²/2, since a lambda -1/2 >= -(1-lambda)²/2. The maximum <=1/2-lambda <=(1-lambda)²/2. Sharp at x=phi=1-lambda. Thus the fenced pair-event tariff is exactly (1-lambda)² delta/(2W) over continuous phases. With lambda=1/14, it is **169 delta/(392W)**. Both source tails satisfy a>=27/28 because W>=924,J<=11 and W>=588,J<=9, even bounding both slopes by J. This is a local sharp bound: no assertion all geometric events hit the extremizer simultaneously.

## Named vertex sharpening

At a particular event with fixed x and W>=Wz, let a0=Wz²/((Wz+j_up)(Wz+j_lo)). The exact supremum over W>=Wz and independent continuous phase is
```
W |kappa|/delta <= max(x²/2, 1/2-a0(1-x), 1/2-x, 0)
```
with x replaced by 1-x for birth. The proof uses monotonicity of f in a and the extrema above, with supremum a->1. Discrete residues can only improve this.

Using the integer event lists in [S283's replay](./euclid-s283-tail-pole-certificate.js), sum outward-rounded per-pair bounds (accuracy 1e-6):
| Shape | death+birth events | old 3delta/2 sum | new named bound |
|---|---:|---:|---:|
| B={1}, J=11 |98|1083|206.460682|
| B={1,2,3}, J=9 |90|741|139.211350|

These are bounds for W times the sum of absolute pair-event terms alone, not the much smaller signed total E(W) from S283. Exact rational cross-multiplication verified 48,128 pair-phase checks (all pair events, phi=1/64,...,1 and W=Wz,Wz+1,Wz+99,100000Wz). The theorem is independent of that finite test.

## Structural links

A pair event can cancel its own two lobes, much like the signed midpoint-wall capacity S7, the blue majorization orbit monotonicity S128, and the phase-independent far-peel envelope S101. Preserving both nonnegative components sharpens the tariff; using only the sum of their sizes loses a factor three. The peer S18 single-defect apex receiver distinguishes the singular ambient lattice from the physical binary subset: our fence is an analogous physical restriction, not a claim of shared Smith factors. For formalization replace the absolute-sub triangle step by upper and lower inequalities for the normalized max-minus-quadratic. The rational exact branch extremization is independent of the geometric composition still missing from Lean.
