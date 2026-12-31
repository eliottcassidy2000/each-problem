# Long-rail capacities saturate the interval maximum on good shells

The [finite rail polytope](https://github.com/eliottcassidy2000/each-problem/commit/1e2d60cee814c45e5106854e480bf2c194aacca1) gives the sharp joint capacity for a fixed bank of short differences. Its long-bank analogue has a simple limit, on logarithmic-density-one widths. Put R(k)=r_3(k). For a continuous nonnegative w on [0,1] let c_k(w) be the maximum of
```
 |B|^(-1) Σ_(x<y in B, y−x≤k) w((y−x)/k)
```
over finite 3-AP-free rails B with successive gaps at most k. Then
```
 c_k(w)/R(k) → ∫_0^1 w(u)du
```
in logarithmic density. In particular the old unweighted upper bound c_k≤R(k) is asymptotically sharp on those widths. The convergence is uniform on bounded Lipschitz classes of nonnegative w. More precisely, at fixed q≥1, an actual near-extremizer A⊂[0,qk), with |A|=(1−o(1))R(qk), has the stronger profile
```
 [Σ_(x<y in A, y−x≤k) w((y−x)/k)]/[|A| R(k)]
    → ∫_0^1 (1−u/q)w(u)du
```
on the same kind of good widths. This last display also holds for signed continuous w, but the maximum-capacity assertion is for nonnegative weights only.

## Proof

For each fixed positive scale range [a,b], on logarithmic-density-one widths k the ratios R(l)/l to d=R(k)/k tend to 1 uniformly for ak≤l≤bk. Here is a quantitative way to read that step: for 2^j≤k<2^(j+1), put F_j=log(2^j/R(2^j)). F_j is nondecreasing and F_j=O(sqrt j). For fixed h the number of j≤J with F_(j+h)−F_(j−h)>η is O(h sqrt J/η), by telescoping. For l in the required range, partition l into blocks of length 2^(j−h) and partition [0,2^(j+h)) into blocks of length l to sandwich R(l)/l between the endpoint dyadic densities, with multiplicative errors 1+O_(a,b)(2^(−h)). Thus first take h large and η small and then J→∞ for any given tolerance. A zero-density set of dyadic shells has zero logarithmic density of integer widths. This is the scale-comparison input of the [good-shell partition argument](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md).

For the upper bound on c_k(w), split the forward interval (x,x+k] from each x∈B into Q consecutive intervals with lengths near k/Q. Each has at most R(length) sites. Summing the upper Riemann sum and using the good-width comparison gives per x at most R(k)(∫w+o(1)+O(ω_w(2/Q))) for fixed Q; bring Q to infinity after the good-width limit. The estimate is independent of the span of B.

For the lower bound and the actual profile, partition [0,qk) into qQ bins with length within one of k/Q (equivalently subdivide each k-block), and let a_I be occupation of bin I. For fixed q,Q, each bin is bounded above by (1+o(1))d·length(I), whereas the total is (1−o(1))dqk. Consequently Σ_I |a_I−d·length(I)|=o(dqk). Away from the two diagonals y=x and y=x+k, the kernel w((y−x)/k)1[0<y−x≤k] varies in each bin rectangle by at most ω_w(3/Q); crossing rectangles have total area O(qk²/Q). The product error after replacing occupied counts by their baselines is at most O_w(dk) times the aggregate occupancy deviation: a fixed bin is paired with at most O(Q) bins, of combined occupancy O(dk), and use ab−a0b0=(a−a0)b+a0(b−b0). Same-bin corrections are absorbed in crossing rectangles using the squared bin bounds. After division by |A| R(k) the error tends to zero as the good-width tolerance tends to zero and Q increases. The baseline is precisely the integral in the profile display, since the length of the possible starts at distance uk is qk−uk. This argument does not use independent rail occupancies.

For w≥0 the realized weighted count per site is a convex average of rail profiles: split A where successive gaps exceed k. No counted pair crosses such a split. Hence c_k(w) is at least this weighted count per site. Taking q arbitrarily large makes the profile integral tend to ∫w, completing the two-sided limit. All errors on fixed q,Q scale are uniform in any fixed bound on the sup norm and Lipschitz constant of w.

**Scope.** This constrains average counts across a long bank of literal differences, even on actual extremizers. It does not control any one stride, the third occupied site needed for actual wrap repair, or the exceptional scales of the power-defect problem. In particular it settles neither signed mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Historical comparisons: [marked Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) keeps the compatible frame before taking a bound; [ternary cycle-tile blockers](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) distinguish inflation of actual witnesses from a formal feasible profile; [Petersen versus Johnson adjacency](https://github.com/eliottcassidy2000/math/commit/a676d2c3fe9b35bfe1d268d50ab8a6167d3b7f61) separates a named difference bank from its scalar density.
