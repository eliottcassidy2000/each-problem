# How long does a height-efficient Collatz residue section take?

This is a deduction from the pinned Plasma estimates identified below, not an independent certification of their underlying manuscripts. All logs are base two. Use the shortcut T on positive integers, J for the count of odd departures, θ=log 3, γ=1−θ/2.

## Statement

Let Q tend to infinity with prime support in a fixed finite set of odd primes, e.g. Q=3^d 7^b, and N=log Q. Prescribe any fixed binary parity prefix, or even any prefix of length k=o(N). Let the rail set consist of the numbers 2^i s for i≥0 and s in {1,5,11,13,23,31}.

* Under the near-minimal height convention x≤Q^{1+o(1)}, the sharp leading budgets for reaching a rail from representatives of all classes mod Q are **N/γ = 4.818841679… N shortcuts and N/(2γ) = 2.409420839… N odd departures**, simultaneously. Subtracting the prefix makes no leading-order difference.
* More precisely, for any fixed positive saving in either coefficient only Q^{1−Ω(1)} distinct classes can be witnessed. This lower bound on budgets holds even for arbitrary moduli, no prescribed prefix and Q^{o(1)} arbitrarily chosen seed rails.
* Conversely there exists a height allowance Q^{1+o(1)} and a **single** pair (H,n) at the indicated rates such that every class has a representative first hitting 1 at H with J_H=n. One may synchronize even over *all* prefixes of length k. This is an asymptotic existence claim, not an effective threshold, a promise for every slowly growing allowance, or a claim of coverage at x≤C Q.
* At arbitrary polynomial height the weaker necessary budget is 2.409420839… N shortcuts. At that time threshold the candidate paths carrying full exponential size must have odd fraction 1/4 and require height at least Q^{1.454710419…−o(1)}. Sufficiency at this fast end is **not** asserted.

Compare the [six-rail controller](https://github.com/eliottcassidy2000/each-problem/commit/377128967a8cb7faebb7d6df79bf2e0f540da4ad), [fixed bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85), and [arbitrary even runs](https://github.com/eliottcassidy2000/each-problem/commit/2f59bf7c5a6f7457ac9eebe063fda1b0b209b62c). This changes the allowable suffix, not the Collatz map. The scale γ is familiar from [Inselmann](https://arxiv.org/abs/2402.03276). We give the lower argument for arbitrary full-exponent families and sparse moving targets to distinguish it from a density-only inference.

## 1. One physical clock for every class

Use the **fixed-time count** in [Plasma L14134](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14134_first_visits_in_growing_residue_classes/_proof.md), including its finite-place Subspace Theorem input. Set target y=1 and width ζ=1/4. For fixed η in (0,1), choose

    n = ceil((N+2k)/((1−η)(2−θ))),   H=2n,   W=2^H/3^n.

Append the bitwise complement of the desired prefix. This is a single length-2k word with exactly k odds. By parity coding it selects one class mod 2^{2k}, and CRT couples it to each named residue mod Q. Apply the cited fixed-time estimate with j=2k, i=k, m=2^{2k}Q. Both central errors H−2n and 2i−j vanish, and m≤W^{1−η}. Thus each class contains at least c W/(m√n) choices x in (3W/4,W) with T^H x=1, J_H=n and T^i x>1 for 0≤i<H. The estimate holds simultaneously, without any union-bound loss. Let η decrease in a sufficiently slow staircase after the fixed-η thresholds. Since k=o(N), log W=N+o(N). This proves the claimed common clocks, heights and counts. Some balancing is necessary for this direct use of the central estimate for very unbalanced prefixes longer than √N. In fact, the same argument works if k is large, with the height exponent measured in N+2k instead of N.

## 2. Why a full-exponent family cannot arrive early

Here and below the source for the two estimates on ternary offsets is [Plasma L14046, fixed odd count](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14046_power_sums_of_ternary_offsets/_proof.md). If B_{l,j}(z) counts length-l predecessors with j odd steps of a positive z, a word requires one residue of z modulo 3^j by the inverse affine formula. Each legal word gives at most one predecessor. Thus we may majorize B by the corresponding periodic word histogram.

**One block.** Suppose a collection of 2^{DN+o(N)} distinct current sites lies below 2^{DN+o(N)}, D>0. Take l/N→u with 0<u<D. Select a largest subcollection of common count j=J_l. It still has full exponent D. Parity coding gives at most (2^{DN−l+o(N)}+1) binom(l,j) inputs, so j=l/2+o(N). Output sites lie below Y=2^{(D−γu)N+o(N)}, since

    T^l x = 3^j 2^{−l} (x + c),  0≤c<2^l.

Crucially Y/3^j=2^{(D−u)N+o(N)}. We span enough whole ternary periods. At the collision order p=2 the L14046 transition b is 1/2; evaluating at j/l→1/2 gives a sum of squares over one period bounded by 2^{(2−θ/2)l+o(N)}. Consequently

    Σ_{z≤Y} B_{l,j}(z)^2 ≤ Y · 2^{(2−θ)l+o(N)}.

By Cauchy–Schwarz the image contains at least 2^{(D−γu)N+o(N)} distinct sites. It has full exponent at the new scale. Keep one history per output; the selected odd counts remain fixed. No independence of different blocks has been assumed.

**Iteration.** For any fixed 0<c<1/γ, split floor(cN) steps into a fixed number of nearly equal blocks with limiting size uN, u<1−γc. Starting at D=1 the argument applies at every cut. Thus every family of 2^{N+o(N)} starts below 2^{N+o(N)} contains histories with

    J_floor(cN) = cN/2+o(N),  and  2^{(1−γc)N+o(N)} distinct images.

This applies on subsequences too. More generally at time floor(cN) one cannot have a full-exponent family hitting any set of size ≤2^{(1−γc−ε)N}. Nor can such a family have J_floor(cN) below (c/2−ε)N.

If rail entry occurs by floor(cN), the entry site has O(N) bits by T(x)+1≤(3/2)(x+1). There are only O(N) possible entry sites per seed and O(N) dates, so at floor(cN) the entire family has at most Q^{o(1)} different images, even after leaving the rail. Impossible. For the odd-budget assertion split at floor(cN), choosing c just below 1/γ so that c/2 exceeds the proposed odd budget per N. Later entrants would already exceed their budget by that cut on the selected histories. If no fixed exponent gap existed in either assertion a subsequence would have full exponent, giving precisely this contradiction.

## 3. The faster end at polynomial height

For t=O(N), count actual first entries of length t and j odds and each of the Q^{o(1)} possible terminal sites. L14046 at p=∞ gives at most

    2^{t g(j/t)+o(N)},   g(p)=h₂(p)−θp for p≤1/3,
                          g(p)=(1−p)log(3/2) thereafter

per site, uniformly (bounded lengths cost O(1) in the logarithm). The unique peak is g(1/4)=log(4/3)=2γ. Thus full-exponent coverage forces some t≥(1/(2γ)−o(1))N. If the maximum allowed time meets this bound asymptotically, every bin carrying full exponent has t/N→1/(2γ) and j/t→1/4; fixed deviations cost a power.

Until first entry the sites are distinct, else a repeated pre-entry segment loops forever. So for terminal y≥1,

    log x = log y + t−θj − Σ_{odd departures v} log(1+1/(3v))
          ≥ t−θj−O(log(t+2)),

by the harmonic sum. This gives the fast-end height coefficient (1−θ/4)/(2γ)=1.454710419… . At such a bin the 7/4 debt 7j−4t is −9t/4+o(t), whereas the near-minimal-height synchronized construction has debt exactly −t/2. These are different operating points. A hit at one point does not convert an arbitrary start into a convergent one.

**Prefix debt, not just the last count.** For any fixed δ>0 the starts below Q^{1+o(1)} with

    max_{0≤r≤N/γ} |J_r−r/2| ≥ δN

number at most Q^{1−Ω_δ(1)}. Otherwise select a full-exponent subsequence with a common violating point on a fixed grid of mesh at most δN/2 ending strictly before N/γ. The loss in the deviation at the preceding grid point is at most δN/4+O(1), since the centered count changes by 1/2 per step. This contradicts the iteration at that grid point. Hence one may keep Q−o(Q) named residues in any synchronized one-per-class choice with the whole debt path 7J_r−4r=−r/2+o(N), uniformly through H=N/γ+o(N), by diagonalization and the bounded final increment. This is not an assertion about every chosen representative.

Finite check of the prefix operation alone: for each length 0 through 8, each binary word and its concatenated complement, invert the word modulo 2^{2k} by x↦2x or (2x−1)/3 starting from 0 in reverse order. Couple that residue to every class modulo 1,3,7,9,21,49,63 by CRT. All 78,183 tests reproduced the full marked word by forward iteration. This checks the indexing, not the analytic supply estimate.
