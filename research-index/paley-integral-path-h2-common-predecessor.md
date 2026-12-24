# Common-predecessor path contraction: integral H₂ vanishes for large Paley fields

Follow-up to the [triple-intersection proof of integral Paley H₁](https://github.com/eliottcassidy2000/each-problem/commit/5000f56dfb1c1031a5b7081c638fd2d345bda873). The four-translate question remains open here, but **thirteen** translated sets suffice. In particular, for every prime power q≡3 mod 4 with q≥2³¹, the Paley tournament has integral GLMY path H₂=0. This is an actual degree-two contraction, not a rational rank estimate. No small-field threshold or H₃ result is asserted.

## Common-predecessor lemma
In any finite tournament where every set of at most thirteen vertices has a common strict predecessor, the regular [GLMY path complex](https://arxiv.org/abs/1207.2834) over Z admits a contraction through degree two. A common predecessor x of the support of an allowed invariant chain c gives the prepend cone x*c. Prepending a fresh vertex preserves regularity and all its first arcs are allowed. In the ambient boundary complex, ∂(x*c)=c−x*(∂c), so if c is invariant, x*c is also invariant; for a cycle its boundary is exactly c (with the usual augmented convention at degree zero).

Fix a root r. For each v≠r choose a common predecessor w_v of r,v, and let h₀(v)=(w_v,v)−(w_v,r), h₀(r)=0. Then ∂h₀(v)=v−r. For an allowed arc e=(u,v), let z_e=e−h₀(v)+h₀(u). This is an integral 1-cycle on at most five sites. Cone it from a chosen common predecessor x_e, and extend h₁(e)=x_e*z_e linearly. Thus ∂h₁=id−h₀∂ on Ω₁.

An integral basis of Ω₂ consists of:
- each directed two-path (a,b,c) whose shortcut a→c is allowed;
- for each forbidden shortcut (a,c) with at least one two-path, differences (a,b,c)−(a,b₀,c) from a fixed reference two-path.
Indeed the only forbidden part of ∂ on a two-path is minus its shortcut. Therefore the allowed-shortcut columns are free, and each forbidden shortcut requires coefficients summing to zero in that fiber. A directed tournament has no two-path with repeated endpoints, since it has no double arrows. A basis chain β uses at most four sites and ∂β at most four arcs. Its corrected 2-cycle z_β=β−h₁∂β has support contained in the union of its own sites (at most 4), r (1), the w_v for those sites (at most 4), and the x_e for the named boundary arcs (at most 4). Thus at most thirteen sites suffice. Choose a common predecessor y_β of this support and set h₂(β)=y_β*z_β, extended on the integral basis. Then ∂h₂=id−h₁∂ on Ω₂. It follows that every integral 2-cycle is a boundary.

## Paley threshold
For a fixed set {s₁,…,s_k} of distinct sites in F_q, the candidate common predecessors have χ(s_i−x)=1 for all i, with χ the quadratic character, χ(0)=0. Expand 2^(-k)Σ_x Π_i(1+χ(s_i−x)). Single character sums vanish; a subset of size j≥2 gives a squarefree product of j distinct linear factors, so [Weil's character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives absolute value ≤(j−1)√q. At the k zeros of the factors, remove at most k/2 in total from the normalized expression. Hence for k=13 the common predecessor count is at least
```
(q − 45057 √q)/8192 − 13/2 > 0    for q≥2³¹.
```
Here 45057=Σ_(j=2)^13 (j−1) binom(13,j); the smaller sets can be padded to size thirteen. This proves the claimed Paley result without an eigenbasis or field restriction on the chain coefficients.

Archive lenses: [early circulant homology census](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391) distinctly tracks translation eigenspaces; [cyclic triangle-component omissions](https://github.com/eliottcassidy2000/math/commit/fa057a94ddca56913b65b75818e9f779e9a1ad5b) keep local support; [high connectivity alone preserves some H₃ obstructions](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) separates common-neighbor requirements from connectivity. The next question is whether the thirteen-site support budget can be reduced by coherent choices of the cone vertices or by cancellations special to a Paley field.
