# Exact odd girth of thin exterior blocker graphs

Use the [shielded blocker setup](https://github.com/eliottcassidy2000/each-problem/commit/1157876): distance coordinates satisfy u≥L>H>0 and each increasing edge is u→2u+c for some exterior offset c in [0,H]. If the old shore is 3-AP-free, every odd cycle has length at least
```
2 floor(2L/H)+3.
```
For every rational ratio L/H>1 this bound is attained by integral AP-free shores after a common scaling. This is a worst-case physical graph theorem, not an extremizer theorem.

## Linearize inside dyadic shells

Define J(u)=j+u/(L 2^j)−1 for L 2^j≤u<L 2^(j+1). It is continuous, satisfies J(2u)=J(u)+1, and has slope at most 1/(2L) throughout [2L,infinity). Consequently an increasing edge has J-increment in [1,1+H/(2L)]. Around an odd cycle of length g choose the traversal with more increasing than decreasing steps. The unperturbed excess is an odd integer ≥1 and there are at most (g−1)/2 decreasing steps. Telescoping gives g≥1+4L/H.

If equality holds, write k=2L/H. There must be k+1 increasing edges all with c=0 and k decreasing edges all using c=H. Equality in the slope bound also requires the lower endpoint of a decreasing edge to be ≤2L−H/2, whereas its upper endpoint is ≥2L+H. Thus no two decreasing edges are consecutive, so there is exactly one run of two increasing edges. If its initial distance is u, the following decreasing edge takes 4u to 2u−H/2, which must be ≤2L−H/2. As u≥L this forces u=L. The remaining alternating moves reduce the successive lower endpoints by exactly H/2. Thus the old shore contains the three-term progression with distance labels L,L+H/2,L+H (k>2). Equality cannot occur. Since g is odd the stated bound follows. For sharpness at every rational ratio, use the [perturbed zigzag construction](https://github.com/eliottcassidy2000/each-problem/commit/e5d6b142b753ff99fc5f139928a04b20a28be622) with k=floor(2L/H)+1; it gives a spanning odd cycle of length 2k+1 with both shores AP-free. The lower bound just proved rules out any shorter odd cycle even if additional blocker edges occur.

## Rounding improvement

The same phase can replace log₂(u) in the older LP rounding. Choose uniform θ mod 1 and use the parity of floor(J(u)−θ). For each half-valued source of an increasing-edge fan, mark the bad interval where an increment above the base one causes a second shell crossing. Because all fan offsets are nonnegative, these bad intervals are nested, and their union has length at most H/(2L). Deleting the marks makes the half-valued graph bipartite. Buying all marks and the cheaper remaining color shore gives τ≤(1+H/(2L))τ* by the same averaging argument, improving the earlier logarithmic phase coefficient. It still does not settle the best integrality-gap constant, cheap covers for actual near-extremizers, or either signed mean.
