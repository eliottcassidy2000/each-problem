# Erdős #142: irregular fine returns pack without a squared phase penalty

The [arithmetic bank](https://github.com/eliottcassidy2000/each-problem/commit/0cbb01c30558fd5228beadc1d83654aa726b4795) used K multiples of one phase return, forcing its initial phase defect down by K². This alternative packs an irregular bank of returns at the **original** tolerance. It yields a necessary weighted capacity inequality for actual extremizers. It does not show their spectra meet the return count or give either signed mean.

Let A⊂[0,N) be 3-AP-free with deficit Δ=r₃(N)−|A|. Let I,J be intervals with 2J−J⊂I, and let B=A outside I. Let C⊂A be nonempty of diameter D. Take any bank T⊂[1,H] of integer shifts such that C+t⊂J. For each t let τ_t be the minimum vertex cover number of the graph on B whose edges complete a progression with some site of C+t; use w_t=(|C|−τ_t)_+. Write ℓ=D+1, b=4ℓ and n=ceil(H/b). Then

    |A∩I|+Δ ≥ [r₃(n)/( (2n+1)·4ℓ)] Σ_(t∈T) w_t.

A stronger distribution-sensitive version uses W: partition shifts into consecutive b-blocks and four remainder quarters of ℓ ticks. For each quarter sum over all b-blocks the maximum weight in that quarter (zero if absent); let W be the largest of the four sums. The right side is at least r₃(n)W/(2n+1). This can beat the displayed bound substantially if the cheap shifts are already separated.

Proof: discard all shifts of zero weight. In a best quarter choose at most one representative per occupied b-block, retaining that maximum weight. In the cyclic group of order 2n+1 any AP-free set in [0,n) is cyclically AP-free: the progression expression has absolute value at most 2(n−1), and hence cannot wrap to zero. Averaging its cyclic translations selects an ordinary AP-free subset of the occupied b-block indices of total weight at least r₃(n)W/(2n+1). The union of its copies C+t is itself AP-free. After writing t=bj+r inside the common quarter, the residual coordinate has diameter at most D+ℓ−1=2D; its three-term progression expression has absolute value at most 4D<b. Thus the b-block indices must form an actual AP, and all three indices agree. Inside one chosen block all sites come from a single translate of C. Different blocks are disjoint. The shield rules out two inserted sites and one exterior site. Cover all APs with two exterior sites by the union of the selected covers (cost at most the sum). This builds a 3-AP-free set of size at least |B| plus the retained weight. There is **no occupied-site subtraction**: A∩I has already been removed, so its old sites can be reused freely. Finally the four sums of block maxima together are at least Σ w_t/ℓ, which proves the weaker displayed form.

## A direct count from the retained fine frequencies

Use the normalized loss D_f(t), lazy signed walk collision C_r, and marked modulus from the [collision-Fejér return](https://github.com/eliottcassidy2000/each-problem/commit/70a8cde6d5b5ce07c3ecb0ad09ef16138dfce288), using a different subscript to distinguish the loss from the diameter D above. Let T={1≤t≤H:D_f(t)<ρ²/2}, and a=(1−ρ²/4)^(2r), 0<ρ<2. Fejér positivity gives the deterministic count

    |T| ≥ max(0, ((H+1)C_r−1−Ha)/(2(1−a))).

Indeed the zero coefficient contributes 1, the other weights sum to H, and each good positive time and its conjugate negative time can contribute at most 2(1−a) above the baseline a. This is a count of physical shifts, not just a return's existence. If the entire positive bank lies in a common shield, and the [negative spectrum estimate](https://github.com/eliottcassidy2000/each-problem/commit/5946e9f788eadd63455c935847976d50928cc8ef) gives Γ|C| blocker edges at each of these shifts, insert w_t≥(1−Γ)_+|C| in the capacity inequality. No step needs to replace ρ by ρ/K. The cost is a density and spacing requirement on the bank, explicit in the maxima W. In particular a single collision deadline still does not imply a useful exchange. Neither signed mean nor the fixed-length equivalent is proved.

Archive comparisons:
- [Same-area staircase exchange](https://github.com/eliottcassidy2000/math/commit/a279451a2dd2be9234092145dea76aa5820b330f) keeps physical positions after equal totals; here a block maximum is stronger than a return count.
- [Farey cellwise integration](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) motivates retaining the within-cell remainder until the cross-cell inequalities are checked.
- [Deep-well far peel](https://github.com/eliottcassidy2000/math/commit/741ee0b3f4f0f694fcdfe027d8f74a455ad881c3) distinguishes actual interval placement from a count of allowed residues; this is why the shield is a separate hypothesis.
