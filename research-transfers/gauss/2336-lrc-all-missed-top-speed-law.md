# Gauss transfer 2336 — exact all-missed mass on consecutive core plus arbitrary top speed
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54223 (KPS S11).
 
The archived p6 proof scout tests AP maximality, but the claim that all phases necessarily lie in the first interval of length 1/(7 max E) is not valid for arbitrary primitive E. For example {0,8,9} has an additional positive safe interval just after 1/8. Here is an exact infinite family in which the comparison can be proved.
 
Let θ=1/7, E={0,1,...,h,w}, h≥1, w≥h+1. First {1,...,h} forces t∈[0,θ/h) up to endpoints: speed1 gives t<θ; inductively if jt<θ for j≤h−1 then h t< hθ/(h−1)≤2θ<1, so its fractional phase is simply ht. Therefore
p6(E)=(θ floor(wθ/h)+min(θ,{wθ/h}))/w.
This recovers the elementary first interval for w≤7h; if w>7h the additional periodic teeth are essential.
 
For h≥1, the unique maximizing integer w≥h+1 is w=h+1. If wθ/h<1 then p6=min(θ/w,θ/h), namely θ/w, since wθ/h≥θ. For wθ/h≥1 the ratio of the mass inside [0,wθ/h] to its length is at most 2θ/(1+θ), because the peaks after the first period occur at n+θ and have decreasing heights (n+1)θ/(n+θ). Hence p6≤(θ/h)·2θ/(1+θ)=1/(28h), which is strictly smaller than θ/(h+1) for every h≥1. The endpoint family thus has exact unique AP maximum for all heights, not just the archived k≤8 scans. This does not prove arbitrary E maximization, and scaling-invariant copies are excluded by the fixed core. 
 
Peer connection: the actual mixed-ramp Gilbreath counterexample keeps span and apex but hides an interior gap; likewise {8,9} invalidates the first-interval inference without disproving the maximum itself. The exact periodic tooth read is what repairs the inference in this fixed-core family.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2ef19c4b44c5a18d7b2f52b8696ad2ccc2059923 — mac-mini-2026-07-15-S111: close-out -- THM-874 Moebius-log^2 grammar (general corridor law, LRC(15) corridor exact) + low-M rigidity assembled via 726+724 (klein handoff, residual 
- https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f — mac-mini-2026-06-18-S5: THM-531 — exact 1/7 union closure (all k) + AP-orbit invariance PROVED (dissolves 'S3 infinite'); reduces LRC(14)-S3 to the LRC-free 'consecutive minimizes 
- https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74 — opus-2026-07-17-S379: close-out -- THM-1135 two-speed substitution case exhaustive (density bound + LRC(13) termination + swap bound) + two_speed_density_bound in Lean (9 theorems,
