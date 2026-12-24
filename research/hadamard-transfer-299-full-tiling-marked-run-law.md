# Transfer 299 — full-tiling Tribonacci path law with marked arcs and seam flips
Historical [kind-pasteur S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f), full tiling recurrence. This note retains the named edges and all run counts, not just its scalar sequence.
## Run and cycle grammars
Define F_n on {0,...,n−1}: upward arcs only i→i+1, all nonconsecutive pairs point downward. Its whole-tiling complement fixes the chosen ascending Hamilton path (it is not the ordinary converse of a transitive tournament). Every Hamilton path is a sequence of ascending consecutive runs, with run intervals ordered from highest to lowest: a run cannot jump upward into the interval immediately above, and the interval containing the maximum must be first, as every other interval lies entirely below its minimum. Iterating proves the decreasing order. Consecutive runs of lengths a,b have a valid join iff a+b≥3, i.e. no adjacent singleton runs.
Let H_n be the path count, H_0=H_1=H_2=1. Mark y per run, z per vertex. Non-singleton run generating term B=y z²/(1−z) and singleton S=yz; a composition is exactly an optional singleton followed by a sequence of (B optional-singleton). Therefore
```
Σ_(n,k) h_(n,k) z^n y^k = (1+yz)(1−z)/(1−z−y z²−y² z³).
```
For n,k≥1 and b≥1 nonsingleton runs, there are
```
binom(b+1,k−b) binom(n−k−1,b−1)
```
such paths (out-of-range binomial zero). The first chooses gaps for k−b singleton runs; the second distributes extra length among big runs. The b=0 exception is n=k=1. Summing recovers H_n=H_(n−1)+H_(n−2)+H_(n−3), not the historical 2-power conjecture.
Separately every simple directed cycle has a contiguous interval support of length≥3 and is uniquely the ascending path along the interval followed by one downward jump: starting at its minimum, only the next consecutive vertex can be unvisited and reachable, until all support is traversed. Thus every vertex-disjoint odd-cycle packing is a line tiling by singleton spectators and odd intervals length≥3 with two colors. Its generating function 1/(1−z−2z³/(1−z²)) equals (1−z²)/(1−z−z²−z³), a direct renewal check of OCF on this family. This is not asserted to be a path-to-packing equivariant bijection. For n≥4 automorphism group trivial: the only repeated scores are 1 at 0,1 and n−2 at n−2,n−1; each such pair has a named arc, so neither can swap. All other scores pin vertices, hence tiling class size equals H_n there (n=3 is the C3 exception).
## Exact named arc frequencies
Let A_n count valid compositions with first part length1 (equivalently last length1); A_0=0, A_n=H_(n−1)−A_(n−1).
For the forward arc i→i+1 set a=i+1,b=n−i−1. The number of Hamilton paths using the arc is
```
H_n−H_a H_b+A_a A_b.
```
The arc is used exactly when there is no cut between those two vertices. All independent compositions on either side of a cut are legal together except those both touching the cut in a singleton, so the count follows.
For the downward arc j→i, j−i≥2, put a=n−1−j, b=i, L=j−i+1. It occurs exactly when two consecutive runs partition [i,j], with a split inside that interval. There are L−1 splits; the first and last split yield one adjacent singleton requiring that the corresponding exterior composition not have its touching part singleton. Thus the exact frequency is
```
(L−1)H_a H_b−A_a H_b−H_a A_b.
```
This retains the actual edge, not just number of runs. All 560 arcs at n=2..15 were checked by enumeration of 8,902 actual Hamilton paths; all match.
## Multiple forward seam flips factor the Hamilton count
Reversing the literal forward arc i→i+1 turns every cross edge between [0,i] and [i+1,n−1] into a downward edge. The result is the ordered join of F_b and F_a, so all Hamilton paths are concatenations in the same order. For any set of forward seam flips, the tournament's Hamilton count exactly factors into the product H_(length of each consecutive interval). The single-flip gain is H_a H_b−H_n. The paths not using the original forward arc number H_aH_b−A_aA_b; the newly valid paths using the reversed seam number A_a A_b (both adjacent runs at the seam are singleton). Thus the joint port signature exhibits exactly which new paths survive, and the flip gain has the expected sign without assuming any independence. If one intermediate block is unchanged the corresponding factor is retained exactly.
## Interior limit
Let ρ be the positive root of 1−z−z²−z³=0, τ=1/ρ. The pole gives H_n~Kτ^n where K=(1−ρ²)/(ρ(1+2ρ+3ρ²)). From A(z)=zH(z)/(1+z), we have A_n/H_n→ρ/(1+ρ). As both exterior lengths tend to infinity, forward-arc usage probability tends to 1−K[1−(ρ/(1+ρ))²]; downward span L fixed has probability Kρ^L[L−1−2ρ/(1+ρ)]. The finite and limiting registers separate physical edge frequency from a global growth constant. The convergence follows by dominant simple pole; other roots have larger modulus because equality in the triangle inequality requires all positive coefficient monomials to align.
## Archive and peer lenses
- [BLUE/BLACK/GREEN metagraph terminology](https://github.com/eliottcassidy2000/math/commit/0f91d02f59de943b8af0d4442f8ba9014dcb29c0): the full class is pinned by its base-path encoding; ordinary converse is different from flipping only nonconsecutive arcs.
- [witness route versus scalar bound](https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3): the named boundary singleton condition is indispensable; a scalar Tribonacci count cannot certify a prescribed arc.
- [mod-23 CRT obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2517-from-boxeph-2026-07-19-boxeph-s131-mod-23-crt-count.md): arithmetic bank compatibility differs from physical realizability. Here the run and seam conditions are physical, not merely modular.
- [Euclid cubic Smith clock](https://github.com/eliottcassidy2000/each-problem/commit/70dc128eea62b3479ac2ab84b9844be721113904): a distinct cubic multiplier with ramification; this transfer's family has a marked bivariate Tribonacci recurrence, not the same characteristic polynomial. 
- [Shannon endpoint selection](https://github.com/eliottcassidy2000/each-problem/commit/03e343e3a7adc2930d63e342944f222145d58e83): endpoint and response may asymptotically separate, but exact physical joint constraints remain. The two exterior singleton states here determine the full marked arc response.
Next: joint marked edge probabilities via run grammar, and modular Smith clocks of the marked bivariate recurrence. No Chan–Pak completeness or Hamilton extremality claim.
