# Erdős #142: deterministic rainbow blockers from plateau maximality

2026-12-26. This keeps prospectively inserted sites as colors, extending the [named blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) and [fixed-budget exchange](https://github.com/eliottcassidy2000/each-problem/commit/cecb0b9b040f55e8f92f8621d43c3e1c128c3514) arguments. It concerns actual maximum or near-maximum interval sets. It does not manufacture a low-cover batch, settle either signed mean, or give the fixed-length asymptotic.

Let A⊂[0,N) be 3-AP-free, let B be any AP-free subset of the outer half [N+ceil(H/2),N+H) of a right extension, and put Δ=r₃(N+H)−|A|. Color the blocker edge {a,b} by x∈B when a<b and 2b−a=x. No AP can use two new points and one old point: the smaller extrapolation of two new points is already at least N. For S⊂B let τ(S) be the vertex cover number of the union of its blocker graphs on A. A minimum deletion followed by inserting all of S leaves an AP-free set in the extended interval, so
```
τ(S) ≥ |S|−Δ   for every S⊂B.
```

## Integral matching, and the simultaneous fractional improvement

There exist at least ceil((|B|−Δ)/3) literal disjoint blockers with different candidate colors whenever |B|>Δ. Indeed choose a maximal rainbow edge matching of size m. All edges of unused colors hit one of its 2m endpoints, or it could be extended. Apply the deletion inequality to those |B|−m unused colors.

There is also a fractional packing with old-site load ≤1 and **each** color load ≤1/2, and total mass at least (|B|−Δ)/2. On a plateau with Δ=0 this means every single color has exactly one-half load, not just an average. For the LP dual let α_x,β_a≥0 be color and old-site prices, with α_x+β_a+β_b≥1 for every colored blocker. For 0≤t≤1/2 put S_t={x:α_x<1−2t}, D_t={a:β_a≥t}. Then D_t hits all blockers of S_t. Integrating the deletion inequality yields
```
(1/2) Σ_x(1−α_x)_+ ≤ Σ_a min(β_a,1/2) + Δ/2,
```
so the dual objective (1/2)Σα+Σβ is at least (|B|−Δ)/2. Finite LP duality gives the asserted simultaneous packing.

In particular on a plateau one may take B to be any actual maximum in the outer half of the extension. This gives Ω(r₃(floor(H/2))) named vertex-disjoint blocker triples without a random model, quantitative Roth input, or good-shell hypothesis. The triples block exterior insertions; they are not the cheap-seam cross-fold matchings.

## One-sided geometry rules out the extremal three-color obstruction

If τ(B)≥3 and at least three colors are nonempty, at least **two** different candidate colors have disjoint blockers. Suppose not. Since edges of different colors all intersect, every color must contain a disjoint pair of edges. To see this, a pairwise-intersecting simple graph family is a star or a triangle. For a triangle, all other colors' edges must lie in its three vertices, yielding a two-vertex cover. For a star with two edges ab,ac, any other color either uses a or uses bc, so {a,b} covers everything; a single edge is covered by its two endpoints and meets all other edges. Empty colors can be ignored.

Fix two disjoint edges ab,cd of one color. Every other edge lies across {a,b}|{c,d}. A second color's disjoint pair can be written ac,bd. The third nonempty color's edges must be ad,bc, and it needs both. Now all three colors are forced to be the three opposite-edge pairings on the four vertices, and any fourth nonempty color is impossible. But for four ordered old vertices a'<b'<c'<d', the matching {a'd',b'c'} cannot be monochromatic: 2d'−a' > 2c'−b'. Thus the obstruction cannot occur with one-sided AP blockers.

Consequently **on an exact plateau, every three candidate colors in such an outer-half AP-free batch admit two disjoint differently colored blockers**. Each color is nonempty by τ({x})≥1 and their union has τ≥3. This local strengthening of the generic one-third bound is not yet a better large-batch matching constant.
 
Three archive lenses: [marked Erdős #935 fractional covers](https://github.com/eliottcassidy2000/math/commit/0bcdbd6aa2253b18f4d628c03b38608647ab3634) suggest putting prices on actual shared channels; [rainbow octahedral packing](https://github.com/eliottcassidy2000/math/commit/0db9e0f59e231527c71a8ef7bbf9e135ed3e899e) motivates keeping all owners rather than one projected witness; [Dickman fractional inversion](https://github.com/eliottcassidy2000/math/commit/12b56f7fa4b8bc45255163cf23dfdc8ccf7c44ff) suggests integrating literal thresholds rather than modeling them as independent samples.
