# Transfer 643 — exact AP length spectrum and the common-phase one-runner collar

Source [Klein S326](https://github.com/eliottcassidy2000/math/commit/eb64387aa1909aa8202bced79bbaa075a1d3a4a1) replaces a single largest interval with measure and component count, losing too much at a small next speed. It asks for the actual component-length distribution. Here is its exact AP form, a sharp limitation of phase-free length accounting, and an all-height common-phase repair at the final collar.

## 1. Every AP good-component length, with a short-mass bound

For C=[1..m] and threshold δ, split [0,1] into adjacent Farey fractions a/b<c/d of order m; bc−ad=1, b,d≤m, b+d>m. The core lower envelope is min(bt−a,c−dt). Indeed any rational j/v≤a/b with v≤m expresses (j,v)=u(a,b)+z(c,d) with z=bj−av≤0 and u=cv−dj≥1; hence vt−j≥bt−a. The right-side argument is symmetric. The two Farey endpoints themselves attain the two owner lines.

Thus the good portion is [a/b+δ/b,c/d−δ/d] when nonempty, with positive length
 L(b,d)=(1−δ(b+d))/(bd).
There is exactly one Farey adjacent pair for each ordered coprime denominator pair b,d≤m, b+d>m. This is the exact multiset of lengths; zero lengths are isolated threshold points, not positive components. For δ=1/n and n=m+r, r≥2, group them by s=n−h with 1≤h≤r−1; lengths h/[n b(s−b)], s−m≤b≤m, gcd(b,s)=1. In particular the longest is exactly (r−1)/(nm), attained by b,d=1,m. At fixed r and large m, *every* component is shorter than c/w for w=O(m); the length-only long-component reservoir is literally zero.

At any positive δ, b+d>m gives max(b,d)>m/2, so L≤2/(m min(b,d)). Components of length≥c/w must have min(b,d)≤floor(2w/(cm)). For each such smaller denominator b, at most b possible other denominators lie between m−b+1 and m. Their total lengths, including both orientations, are ≤4/m per b. Consequently the total mass in components of length≥c/w is at most (4/m) floor(2w/(cm)), capped by total mass. The O(w/m²) bound is uniform over δ and makes precise why relying only on long intervals can fail at speeds comparable to the core.

For a single component of length L, against an arbitrary phase of a new runner w, the sharp worst-case surviving mass is [ (1−2δ) floor(wL)+max(0,{wL}−2δ)]/w (separate complete periods and the remaining partial period). Summing over components is valid even when their phases are unrelated. But the same actual new speed places a *common* phase on all components, so the sum can be much too low. For S326's δ=1/14 AP successive additions, exact rational results:
|m, new w=m+1|length-only lower|actual minimum over one common phase|
|--:|--:|--:|
|7|121/980|521/1960|
|8|95/1176|1597/8820|
|9|11/315|1217/8820|
|10|13/770|10931/194040|
|11|1/462|6617/194040|
|12|0|0|
On this bank all minima occur at phase0. The archived count-only lower already turns negative at m=7→8; the exact length bank supplies a positive lower bound there, and common phase much more. Claim about phase0 minimizers is finite to this displayed bank.

## 2. All-height collar: arbitrary common phase fails only on the exact next AP speed

**Theorem.** Let Q=m+1≥4, δ=1/(Q+1), new integer w≥Q. Then the old AP core [1..m] admits a positive-measure strict good set after adding ||wt+θ||>δ for every common real phase θ, except precisely w=Q and θ≡0 (where strict survival has zero measure).

All positive components now have b+d=Q; each contains its mediant p/Q, with p running through the complete unit group of Q. Exact endpoint offsets from p/Q are −1/[bQ(Q+1)] and +1/[dQ(Q+1)]. At each center all old speeds have norm≥1/Q, thus slack 1/[Q(Q+1)].

Let h=Q/gcd(w,Q). The center phases w p/Q are exactly the unit residues mod h divided by h (or one center 0 for h=1). Reduction of units is surjective, including composite Q, by CRT.

- h≥3: choose the two opposite unit phases ±1/h. Their circular separation s=min(2/h,1−2/h). For Q≥4, s>2/(Q+1) (check h=3 separately; for Q≥6, s≥2/Q). After *any* common translation, at least one is norm≥s/2>δ. This is a strict old center, so a positive open neighborhood survives. For Q≥6, its slack at the new runner is ≥1/[Q(Q+1)], giving good length ≥2/[wQ(Q+1)] by the w-Lipschitz bound. These are named center phases; replacing them by a histogram would not furnish the argument.
- h=1 or 2: all center phases coincide (0 or 1/2). Their projected component intervals have a connected union centered there, with extreme endpoints ±w/[Q(Q+1)] realized by the b=1 or d=1 components. On the circle the image union has measure min(1,2w/[Q(Q+1)]). Any common danger arc has measure2δ; thus the surviving old measure is at least [min(1,2w/[Q(Q+1)])−2δ]/w, positive whenever w>Q. This uses μ(image of a measurable set under t↦wt)≤w μ(set). At w=Q the image arc is precisely centered at0 with radiusδ; its whole positive-length interior can be killed only at θ=0. Other common phases leave an open portion.
- At the exceptional w=Q, θ=0, the resulting full AP [1..Q] has maximin 1/(Q+1), so equality points but no strict good interval.

This closes the last AP one-killer collar for *all* heights and arbitrary additive phase, using only actual old Farey component centers and the two extreme owners. It does not prove the general small-speed compact case. As one concrete distinction, [1..12]+14 has zero length-only guarantee at δ1/14 (every component shorter than one new danger tooth), yet the exact minimum over common phases is 4637/194040, attained at phase0. The length distribution by itself is not sufficient; the joint relative positions are a separate register.

## Exact replay and connections

`python phase.py`: exact Farey-cell verification, 851 common-phase minimizations (Q=4..40, w=Q..2Q), six source AP sequential steps. To minimize, use phase breakpoints ±δ−w·endpoint modulo1; on each phase cell the surviving measure is affine, so minimum occurs at a breakpoint. Periodic antiderivative evaluates each interval without a search in t. These checks corroborate the all-height proof rather than replace it.

- [Opus S438 inflation velocity correction](https://github.com/eliottcassidy2000/math/commit/e72a287eb7f6de77d46cefd33b169d5092243851): score summaries fail to determine H even if an inflation rule closes. Length-only vs common-phase here is the analogous distinct ownership ledger.
- [Opus S117 Farey complexity unification](https://github.com/eliottcassidy2000/math/commit/83a512894749fc11e9e10d77dce151c81ef78e18): this exact AP spectrum prices each denominator sum by one parameter h, and the final collar has only h=1. This does not solve the general mediant crux.
- [Klein S102b seven-translate uniqueness](https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96): unit inversion provides the center selector, here generalized to reductions over every divisor of Q rather than a single prime clock.
- [Peer multiple-owner endpoint estimate](https://github.com/eliottcassidy2000/each-problem/commit/87f968f524369425bccff1ebb07fa46054cfc425) similarly keeps two actual extremes. Here the choice is either two opposite center classes or the two extreme owners in a common center fiber.

Index 4207, source klein:2026-07-18:S326; transfer 643/5047. No unrestricted LRC claim.
