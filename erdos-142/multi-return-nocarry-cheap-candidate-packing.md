# Erdős #142: packing many translated cheap candidates without carries

This upgrades a single [fine-bank return](https://github.com/eliottcassidy2000/each-problem/commit/70a8cde6d5b5ce07c3ecb0ad09ef16138dfce288) from one cheap translate to a conditional many-translate packing. It also gives a necessary lower bound on the attainable blocker budget in an actual extremizer. Neither signed mean is derived.

Let A⊂[0,N) be AP-free, B=A outside an interval I, and C a nonempty subset of A. Let t be a positive integer with t>2 diam(C), and suppose C+jt lies in J for every 1≤j≤K, where J⊂I and 2J−J⊂I (interpreted with the ambient interval; this excludes any progression with two sites in J and a third in B). For K≥2 let m=floor(K/2). Suppose for each j the literal total number of exterior blocker edges on C+jt is at most Γ|C|. Then for every Q>0 there exists an AP-free set of genuinely new sites in J having at least
`|C| r₃(m) [1−r₃(K)/m−Γ/Q]`
points, each with at most Q blocker edges to B. The bound is useful when positive.

Proof. Choose an AP-free S⊂[0,m) of size r₃(m), and average b=1,…,m. Every union of C+jt over j∈b+S is AP-free: in a possible AP the offset index difference is multiplied by t while the difference from the three C coordinates has absolute value at most 2 diam(C). The offset difference must vanish; AP-freeness of S forces all three offsets equal, and that of C then rules out a nonconstant AP. All (c,j) are distinct as sites. For fixed c the j with c+jt in A are AP-free in [1,K], so there are at most r₃(K). For each element of S, translating it through b averages the occupation by at most r₃(K)/m per c. For each j the high-blocker fraction is at most Γ/Q. Subtract both bad populations in the average and pick one b.

There is also a net-insertion form with no arbitrary Q. Over b the average number of genuinely new sites, minus the total blocker-edge budget on those sites, is at least |C|r₃(m)[1−r₃(K)/m−Γ]. Select a b attaining that difference; delete one exterior endpoint of each blocker edge and insert the fresh sites. The deletion cost is at most the summed edge count, and no progression can use two new sites and one retained exterior site by the shielding condition. For an actual maximum A, or with deficit Δ=r₃(N)−|A|, this gives the necessary inequality
`|C| r₃(m) [1−r₃(K)/m−Γ] ≤ |A ∩ I| + Δ.`
No claim is made that summing blocker edges is an efficient shared cover. This is a useful exact obstruction to a return criterion that predicts an excessively cheap large no-carry bank.

## One sufficiently fine and sufficiently late return

In the [negative-frequency two-shift read](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef), let D(t) be the normalized retained weighted loss. Pointwise 1−cos(jθ)≤j²(1−cos θ), hence D(jt)≤j²D(t). If the shield also holds on negative translates, D(t)≤ρ²/(2K²) suffices for a uniform Γ=(P²Wρ²+4P²V)/|C| in the displayed packing. Discarded mass V is charged once at its full bound for each shift, not multiplied by K².

To force t beyond h₀=2 diam(C) in a window of length H>h₀, use the prior lazy-frequency collision C_r and put a=(1−ρ²/(4K²))^(2r), with 0<ρ<2K. In the Fejér proof the total weight of |h|≤h₀ is
`W₀=1+2h₀−h₀(h₀+1)/(H+1).`
It follows that
`(H+1) C_r > W₀ + (H+1−W₀) a`
forces h₀<t≤H with the requisite D(t). This simply charges the excluded short indices at their full possible value 1. The available buffer must still support K H, and an actual near-extremizer may not meet this stronger collision deadline. Neither the near-extremizer deadline nor a signed-mean limit is assumed or proved.
