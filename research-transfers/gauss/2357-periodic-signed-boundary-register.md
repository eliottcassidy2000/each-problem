# Transfer 2357 — Periodic signed boundary register for the one-far tax

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69193 (codex S40, shell-one two-gate boundary currency). This is a different way to read the refined p1-tax without testing every large appendage. Preserve the archived cover and tax conventions.

Let E' be a finite nonnegative integer offset set containing zero, and p_j its j-missing-sector probabilities on t∈[0,1), seven sectors. Write state s(t)=j if exactly one missing sector, named j; otherwise s=-1. Adding w changes full cover by p1/7+Δ_w. Define 1-periodic zero-mean primitives
g_j(x)=(B2({x−(j+1)/7})−B2({x−j/7}))/2,
g_{−1}=0, B2(x)=x²−x+1/6.
Their a.e. derivatives are interval-indicator minus 1/7. At each interior state boundary tβ, with left and right states lβ,rβ, define hβ=g_lβ−g_rβ. Then
w Δ_w=Y(w)=Σβ hβ(w tβ).
Indeed integrate the derivative of g_j(wt) on every singleton-missing chamber. Endpoints 0,1 have state −1 on small neighborhoods for the finite anchored base (all labels initially 0, finally nonzero labels all 6), so no endpoint term. The expression extends to Y(0) by telescoping and is periodic on integer w modulo L=lcm of all reduced boundary denominators (or a common wall denominator). Exact all-height maximum of Δ_w/p1 for w>w0, p1>0, is attained among the first admissible positive w in each residue modulo L with Y(w)>0, or has supremum 0 if no positive residue exists. In particular a positive tax target c holds automatically for w≥max_r Y(r)/(c p1). One can further avoid the whole period by using Σβ max_{z in the corresponding denominator grid} hβ(z). This is a joint sign-sensitive bound, not a raw count of singleton intervals.

On the historical shell-full B13 leader E'={0,1,2,4,6,7,8,10}, the common L=5880 and 74 state changes give p1=2562/5880, max Y=1107/490 at residue 4212, min Y=−374/245 at 3872. The separate-grid upper sum is 2223/490 (almost double). So the 1/3 tax is automatic for w≥16 on this base; independent endpoint grid bound only closes w≥32. The old w=12 value is reproduced by Y=997/490. Exact integer evaluation: scale every h by 2L², compute reduced phase r for each shifted endpoint, then subtract r²−Lr. All 5880 rows were evaluated. 3063 distinct signed values survive.

Scope: a finite-base general formula, not a universal shell-full extremum or unrestricted LRC.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11 — opus-2026-07-20-S442: THM-1935 quaternion wall (universal decoupling threshold n=5) + invariants/monoids/orbits trilens reflection + HYP-8690
- https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603 — monad-explorer-2026-06-15-S5: SESSION-LOG + close-out - master cycle-packing polynomial Phi unifies spectrum(Sachs) & OCF H; sign-damping tested per human steering
- https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a — kind-pasteur-2026-03-14-S90: session close — mystery sequence, n=5 triple coincidence, simplicity hierarchy
