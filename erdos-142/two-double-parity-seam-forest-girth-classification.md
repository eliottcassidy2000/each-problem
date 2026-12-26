# Erdős #142: complete forest/girth classification on one literal blocker seam

Let S be any finite 3-AP-free set of exterior target labels, normalized with min S=0. In offsets relative to the first target, take an old 3-AP-free set at distance H>max S. Retain only one seam between two disjoint bands of old offsets, upper parents u and lower children w, with edges u→w iff u−2w∈S. This is the literal one-seam setting of the [three-target cutoff](https://github.com/eliottcassidy2000/each-problem/commit/8e1ccdeff48c55fa493f3d3b17bc121dcd9e68c6). We classify the smallest cycle possible over old sets, or show every board is a forest. Witnesses hold for arbitrarily large H/max S. The layer separation and AP-freeness are essential.

* If some positive even difference occurs twice in S, the minimum girth is 4.
* Otherwise if a parity class has at least three labels, the minimum girth is 6.
* Otherwise if at most one parity class has two labels, every seam is a forest.
* In the remaining 2+2 case, write the labels as a,a+2h and b,b+2k, with a and b of opposite parity. If the two half-gaps are in ratio 2:1 the seam is always a forest. In every other remaining case the minimum girth is 8. (The h=k subcase has already given girth 4.)

## The new 2+2 case

A parent sees only labels of its own parity and has degree at most two. Delete parent leaves and contract each two-edge path through a parent to an edge between its two child vertices. Each label pair yields exactly one potential parent for any two children at the corresponding half-gap. Thus this multigraph has steps h and k; when they differ it is simple. A 4-cycle is possible only for a repeated positive even target gap. A 6-cycle in the original seam would contract to a triangle, whose three distances are drawn from h,k. This requires larger step twice smaller step, and would be an AP in the child set, impossible. For that exact ratio there cannot be any longer cycle either: its smallest child would have its two neighbors at the two positive steps, completing an AP. In fact the child graph has maximum degree two: neither two positive steps nor two negative steps can coexist at a child. With unequal steps not in ratio 2:1, the smallest possible cycle is therefore eight.

To attain it, use the four child offsets W+c with c∈{0,h,k,h+k}. The parent offsets, after subtracting 2W, are
```
2h+a,  2h+2k+a,  2k+b,  2h+2k+b.
```
These implement the four sides of the child rectangle. The child set is AP-free exactly when h≠k and neither is twice the other. The parents form two different parity pairs; an AP would have to take one pair as endpoints. Its midpoint could land in the other pair exactly if
```
a−b ∈ {k−2h, k, 2k−h, −h}.
```
But these are precisely the four equations making one of the two target-pair midpoints a target in the other pair. They are excluded by target AP-freeness. The two narrow bands together remain AP-free for large W, since in a mixed triple one gap is bounded and the other tends to infinity. Each of the four parents already uses both of its possible target labels, so this is an induced eight-cycle.

The preceding cases are the repeated-difference four-cycle and the same-parity-three reflected-sum hexagon from the earlier note. When the four-cycle test fails, the hexagon cannot acquire a chord, since a chord would create a four-cycle. The one-double case contracts to a subgraph of disjoint fixed-step rails. This completes the classification of a single seam. It does not prove a cheap-cover population for actual extremizers, a signed mean, or the fixed-length asymptotic.
