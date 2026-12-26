# Transfer 1584 — strict king insertion excess in every strong tournament

Archive https://github.com/eliottcassidy2000/math/commit/8c683d11c8b9d3b60d561edddd9272c66085981e (Opus May 27 S1), THM-334. Prove strict inequality at every n≥5, not only n≤6.

Use the established odd-cycle packing identity H(T)=I(Ω(T),2). Fix maximum-outdegree vertex Q, set A=N⁺(Q), B=N⁻(Q), a=|A|, b=|B|. The difference H(T)−H(T−Q) counts exactly packs touching Q with weight 2^#cycles, hence ≥2 (# odd cycles through Q). In particular each arc x→y from A to B gives triangle Q→x→y→Q. For y∈B, d⁺(y)=1+a−t_y+d⁺_B(y)≤a, where t_y=|{x∈A:x→y}|. Sum:
  # triangles through Q = Σ t_y ≥ b+binom(b,2).
Therefore excess Δ=H(T)−H(T−Q)−2b ≥ b(b−1), strict when b≥2. Strongness gives b≥1.

If b=1 with sole in-neighbor y, t_y≥1. If t_y≥2 strict. If t_y=1 let x be the unique vertex of A beating y. Every vertex of A must reach x by a path contained in A, because x→y is the only exit from A and strongness forces a path to Q. Since n≥5, |A|≥3. There is a simple directed length-two path u→v→x inside A: if any site has distance at least two to x take the last two edges of a shortest path; otherwise all sites other than x beat x, and any arc between two gives the claim. Then Q→u→v→x→y→Q is a directed pentagon distinct from the only triangle through Q. Its single-cycle pack alone contributes another 2. Thus Δ≥2 also in this remaining case, uniformly.

This proves THM-334. The stronger linear conjecture Δ≥2(n−4) is not implied by this argument. The quadratic contact bound b(b−1) is independent of unmarked Hamilton-path counts and explains when the conjecture already follows (b(b−1)≥2(n−4)). This parallels Lagrange's exact equality criterion for S(T,v)=H(T) and Heraclitus's sparse-column atom bound: at least two named contacts already incur a strict charge, but a single contact requires a path witness.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b — opus-2026-03-21-S117: session close — universal k-nacci identity
- https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42 — klein-2026-07-20-S343: THM-1510 -- GMC(2) proved for every two-weight P in every degree via EMP (E[h^m] ~ c_d^m (dm)! e^{c_{d-1}/(c_d d)}, Laplace); NC2 stronger 2-D nullcone conj + NC2 => GMC(2); one formula generates both known witnesses and the Gamma ladder nu = 2/j shows n=3 minimal / n=2 impossible for the construction; gap reduced to the {-1,0,1} Bessel stratum
- https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae — opus-2026-05-29-S11: add omega disjointness fingerprints

Independent labelled enumeration through n=6: 40294 maximum-score marked strong boards; minimum excess by b (null means absent): {"3":[null,0],"4":[null,0],"5":[null,2,6],"6":[null,4,16]}. All satisfy the general inequalities. The proof, not this finite check, covers n≥7.
