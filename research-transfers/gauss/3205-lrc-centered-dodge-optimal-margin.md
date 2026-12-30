# Centered dodge with optimized common margin

Source [S16 FarElementRate](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e), actual Lean code in the commit: exists_antipode_dodge and dodge_within. Historical rate w>=V/epsilon uses a one-sided 1/w displacement to reach an antipode.

New proof: if the core clearance at t is at least h+epsilon and max speed V, append w. For any target c in [h,1/2], the nearest point t' with ||wt'||>=c is at distance <=c/w (distance to nearest boundary of the forbidden arcs). Thus the new common margin is at least c-h whenever epsilon-Vc/w>=c-h. Optimize c: c=min(1/2, w(h+epsilon)/(w+V)). If w epsilon>= Vh, this gives

    new epsilon = min(1/2-h, (w epsilon - Vh)/(w+V)).

This includes the boundary epsilon'=0. When all input data are rational, nearest valid points are rational clipped interval endpoints, so this gives a direct arithmetic witness. For one added runner at h=1/14 the threshold w>=V/(14 epsilon) is *14 times smaller* than the original one-sided antipode threshold. The factor is sharp for a theorem using only a symmetric local core interval: place its center at a w-integer and give it radius epsilon/V. If w epsilon/V<h, the whole interval is bad.

There is an exact sharper centered local multi-tail test from transfer 3203. For a sequence of increasingly large tails a constructive iterated certificate uses V_j=max(V,w_1,...,w_j) and the formula above at each step; keep either the explicit optimized new margin or stop and use the joint interval test. This does not certify the still-unproved global dispatch predicates hfloor/hpartA. Source-reported Lean proof of the original kernel is distinct from this paper proof; no Lean replay claimed.