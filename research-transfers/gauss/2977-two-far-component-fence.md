# Two-comb component bound for a certified single core hole

Source https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9 (S2). Its numerical W*≤74 was sampled, not an all-base proof. The following is an all-height two-tail extension with an explicit condition.

Let 0<h≤1/6, α=2h. A core's safe set L has a connected closed arc of length ℓ. For extra integer speeds W≤Z write their open danger bands as unions of intervals of length α/W and α/Z centered at multiples of 1/W and 1/Z. The argument even permits arbitrary independent phase shifts of the two bands.

**Component fence.** Every connected component of the union of the two danger bands has length at most
    α/W+α/Z if Z/W≤(1−α)/α;
    α/W+2α/Z otherwise.
In all cases the length is ≤2α/W. Proof: distinct W teeth are separated by (1−α)/W, strictly more than the length α/Z of one Z tooth; hence no fast tooth can connect distinct slow teeth. Each union component contains at most one W tooth. Only two Z teeth can protrude beyond its endpoints (disjoint Z teeth contained inside do not matter). If α/W≤(1−α)/Z, the W tooth cannot meet two distinct Z teeth at all (equality is an open-interval nonintersection). Otherwise the two-protrusion bound holds. In this second regime 2α/Z≤2α²/((1−α)W)≤α/W when α≤1/3. A component with no slow tooth has at most length α/Z. Since L is closed and the teeth are open, ℓ equal to the upper bound already suffices for a simultaneous safe point; it cannot be contained in one such open component. This uses interval connectivity, not independence or inclusion-exclusion.

For the n=14 (13 moving speeds) two-far case, core has 11 speeds, V=max core, h=1/14 and assume the established lower-rung clearance M0≥1/12. Core clearance is V-Lipschitz; any maximum gives a core-safe arc of length at least 2(M0−h)/V=1/(42V). The bound implies safety for all W≥12V, independent of Z. If Z/W≥6, sharpen to W≥8V; if Z/W≤6, exact sufficient condition is 1/W+1/Z≤1/(6V). At equality Z=6W the latter yields W≥7V. For Z/W>6 the condition is 1/W+2/Z≤1/(6V), approaching W≥6V as Z/W grows. These bounds are homogeneous and improve the crude two-tail measure bound; they are not absolute height bounds when the core itself grows. The comparable-scale residual remains open.

For one tail the analogous connected-component fence is ℓ≥α/W, with no strict loss at equality. The distinction between literal components and aggregated measures echoes the archive's signed correction https://github.com/eliottcassidy2000/each-problem/commit/d9060c6d8e8ca0c658539c777eab9cb0ae79601b. No general LRC14 proof.
