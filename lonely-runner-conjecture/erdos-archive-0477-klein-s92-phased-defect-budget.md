# Transfer 477 — Klein S92: exact phased defect budget for the tangent ladder

Source: [Klein S92](https://github.com/eliottcassidy2000/math/commit/b33687658745ed02e0397722177185319b76d53b), especially the sLRC-strength audit flag: pinned band-emptiness cannot pass through a renormalized cluster carrying phases. Its Lean nest identity is valid for a nested family, not for arbitrary mixed gcd centers; [transfer 476](https://github.com/eliottcassidy2000/each-problem/commit/8148af16439826b7c7f87b8e03f4a67523eb608c) supplied the exact totient compression. This transfer develops a shift-safe replacement rather than importing a false pinned condition.

Let m distinct positive integer speeds v_i carry arbitrary phases alpha_i in R/Z. Define D_i(r) by ||v_i t+alpha_i||<r on the circle, and Lambda(r) be the measure of the complement of their union. Work on a closed parameter interval I=[a,b] strictly inside (0,1/2), length L=b-a, avoiding endpoint conventions by taking interior jumps. Lambda is continuous piecewise affine.

## 1. Literal pair-crossing period with any phases

The moving endpoints of the i-th family are
    x_i(k,sigma;r)=(k-alpha_i+sigma*r)/v_i mod 1,
    k modulo v_i, sigma=+1 or -1.
For speeds u<v and signs sigma,tau, two endpoints coincide exactly when
    (v*k-u*l)-(v*alpha_u-u*alpha_v) + (sigma*v-tau*u)r = 0 mod uv.
Put g=gcd(u,v), h=|sigma*v-tau*u|, nonzero because the speeds are distinct. As (k,l) runs over the u*v labeled endpoint pairs the first integer modulo uv takes precisely the multiples of g, each with multiplicity g. Thus pair-crossing radii form one shifted arithmetic progression of step g/h, with g simultaneous spatial coincidences at each radius. This is the exact replacement for the pinned integer wall: shifting moves the progression continuously but cannot change its spacing or multiplicity.

The number of pair endpoint crossings in I is at most g(floor(L*h/g)+1) <= L*h+g. The relative endpoint slope at each is h/(uv).

## 2. Deterministic total-variation defect bound

At a generic isolated endpoint crossing, the derivative of safe measure changes by at most the relative slope of those endpoints. If a third danger arc covers the crossing, nothing changes; otherwise:
- opposite endpoint types meet and merge two previously separated intervals, and the derivative jumps UP by (u+v)/(uv);
- same endpoint types exchange the active exterior boundary of their union, and the derivative jumps DOWN by (v-u)/(uv).

Both cases follow by comparing the local lengths before and after the crossing. For arbitrary phases with simultaneous crossings at one site, perturb the phases generically and sum the resulting absolute jumps. The piecewise-affine safe measure and its slope on each fixed open linear cell converge, so total variation on the interior is bounded by the same sum (or by lower semicontinuity). Equivalently resolve the simultaneous endpoint order into elementary pair transpositions. Different endpoints of the same speed do not collide for 0<r<1/2.

Adding the four sign choices gives the uniform bound

    TV_I(Lambda') <= sum_(u<v) [4L(u^2+v^2)/(uv)+4 gcd(u,v)/u].

Thus even at a single pinned no-wall interval, an arbitrary phase shift may create a defect of order gcd(u,v)/u; the last term cannot be omitted just from small interval length. A sharper integer version replaces L*h+g by g(floor(L*h/g)+1), for h=u+v and v-u separately. This is a true all-shift bound on the ladder's *slope defect*, not a positive safe-mass floor.

## 3. Independent uniform phases: exact expected absolute defect

Now give the phases independent uniform distribution on R/Z. The shift v*alpha_u-u*alpha_v is uniform modulo g because v/g and u/g are nonzero integers. Hence the mean crossing intensity for one sign pair (counting spatial multiplicity) is h dr. At a crossing radius r, each other family covers the specified common endpoint with probability 2r, independently; so the crossing affects the exposed union boundary precisely with probability (1-2r)^(m-2). The two crossing families themselves have no other covering arcs at that endpoint for r<1/2. Almost surely events for different unordered pairs or different sign classes are not simultaneous (linear phase equations); simultaneous gcd-multiplicity events for a single sign choice are at different sites and their jumps have the same sign. Therefore the expected *actual total variation* is exactly its intensity sum, not merely an upper bound:

    E TV_I(Lambda') = 4 sum_(u<v) (u^2+v^2)/(uv) * integral_a^b (1-2r)^(m-2) dr.

For m>=2 the integral equals [(1-2a)^(m-1)-(1-2b)^(m-1)]/[2(m-1)]. The positive and negative jump masses separately are

    E J_+ = 2 sum_(u<v) (u+v)^2/(uv) * integral,
    E J_- = 2 sum_(u<v) (v-u)^2/(uv) * integral.

Their difference is 8 binom(m,2) * integral, exactly the integrated second derivative of E Lambda(r)=(1-2r)^m. This independently checks the sign, the multiplicities and the exposed-boundary factor. For m=2 and speeds 1,2 the positive mass is 9L, negative mass L, absolute mass 10L. For arbitrary speed sets the constant has the compact form sum_(u<v)(u^2+v^2)/(uv)=(sum v)(sum 1/v)-m.

The average formula is NOT an all-phase lower bound on safe mass. It is a quantitative shift-average correction law useful when a renormalized cluster has phases. The deterministic bound remains valid even for adversarially chosen phases. No unrestricted LRC or shifted-LRC assertion follows.

## Source audit

The source's nest telescoping identity is standard and its pinned finite conclusion is correct by the stronger transfer-476 argument. Its phrasing that an overlapping interval must have its mediant inside a third arc is not needed (an interval may intersect an arc without its midpoint lying inside). The new exact crossing progression treats real-valued phase offsets directly, preserving the literal endpoints rather than replacing them with one pinned mediant.
