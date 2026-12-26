# The actual carries of the odd-cycle packing count

Transfer 733/5413, Kind-Pasteur S116n6 ([source](https://github.com/eliottcassidy2000/math/commit/b8219ee04d10377870a22b18246d4d622b8e68c5)). The old source confuses parity of H with absence of binary overflow. Redei fixes only the *least* significant bit. The correct carry observable is determined by the whole odd-cycle packing polynomial; both deterministic and statistical laws follow.

## 1. Exact carry mass and a geometric shift

Let P_T(u)=Σ_k α_k u^k, where α_k counts unordered packings of k vertex-disjoint directed odd cycles, including α_0=1. Let H_b=P_T(b) for integer base b≥2, so H_2 is the Hamilton-path count. Use individual unit tokens, one per packing, at place k. Write z_j for the base-b numeral digits and c_j for the number of carries *entering* column j, c_0=0.

    c_(j+1)=floor((α_j+c_j)/b), z_j=(α_j+c_j) mod b.
    c_j=floor(Σ_(k<j) α_k b^(k−j)).
    Σ_(j≥1)c_j = (P_T(1)−s_b(H_b))/(b−1).

Here s_b is the sum of the base-b digits. The second formula follows by induction (nested flooring of division by b gives the same quotient as direct division). The third follows by summing α_j+c_j=z_j+b c_(j+1), all sequences eventually zero. These are numbers of individual carries, not numbers of columns with any carry. In particular α_0=1 gives z_0=1 and c_1=0; there is no restriction on later carries. A return-only strong tournament on n≥4 vertices has H=1+2^(n−2) yet its α_1=2^(n−3) tokens undergo 2^(n−3)−1 binary carries, explicitly disproving the old intuition.

Define K as the packing size under uniform sampling of the P_T(1) uncolored packings; let G_b be independent geometric on {1,2,...} with Pr(G_b=g)=(b−1)b^(−g). A uniformly selected actual unit carry has entrance column J (when carries exist). Then

    d_TV(Law(J),Law(K+G_b)) ≤ s_b(H_b)/P_T(1).

Indeed set c_j*=Σ_(k<j) α_k b^(k−j). The ideal masses sum to P_T(1)/(b−1) and normalize to precisely that convolution. The actual masses are c_j≤c_j*, and their total deficit is s_b(H_b)/(b−1). The ideal distribution is thus a mixture of the actual distribution and a remainder with weight s_b/P_T(1). This is exact for each T; it is not a uniform-independent-cycle assumption. If no carries exist, only the unnormalized measure and identity are used.

## 2. A random tournament carry-clock limit (annealed model, explicitly)

Let T be uniformly random on n labels, but when sampling a carry event, pool *all* the carries over all boards, so that boards are weighted by their carry counts. This is not the quenched law of a random ordinary tournament. The elementary packing exponential formula uses one weight u/(2^k k) for each directed odd k-cycle (k≥3), and weight 1 for a singleton. Independent arc orientations at the disjoint cycle supports give

    E P_T(u) = n! 2^(−n) [z^n] exp((2−u)z) ((1+z)/(1−z))^(u/2).

At u=2 this agrees with the standard n!/2^(n−1) for expected H. For u in a sufficiently small complex neighborhood of 1,

    E P_T(u) = n!2^(−n) · e^(2−u)2^(u/2) n^(u/2−1)/Γ(u/2) · (1+o(1))

locally uniformly. To see this without assuming a limit for individual tournaments, convolve the coefficients of (1−z)^(−u/2) with those of g(z)=exp((2−u)z)(1+z)^(u/2). The g coefficients are uniformly O((j+1)^(−1−Re(u)/2)) by the generalized binomial formula and factorial convolution with the exponential. For j≤n/2 the ratio of the main coefficients at n−j and n is uniformly bounded and tends to one at each fixed j. Their summable domination yields g(1). For j>n/2 the absolute remainder is O(n^(−1−Re(u)/2)·n^(Re(u)/2))=O(n^(−1)), relative o(1). The main coefficient asymptotic is the ordinary gamma ratio. This proves the displayed uniform expression.

For each fixed b, H_b≤n! b^(n/3), since the packings inject into permutations by retaining their disjoint directed cycles and fixing every unused label. The expected digit sum is only O_b(n log n), while E P_T(1)~e sqrt(2/π) n!2^(−n)/sqrt n. Therefore the mean total carry count is

    E Σ c_j ~ [e sqrt(2/π)/(b−1)] n! 2^(−n)/sqrt n.

For the pooled carry entrance J_n, the ideal convolution has pgf (b−1)u/(b−u) × E P_T(u)/E P_T(1). Replacing ideal with actual masses makes negligible relative error uniformly near u=1: the floor discrepancy is <1 in each column up to O_b(n log n), and the remaining ideal tail is geometric, so the absolute error weighted by |u|^j is at most O_b((n log n) max(1,|u|)^{O(n log n)}); choose the neighborhood small enough that this is o(E P_T(1)). Hence

    E u^J_n = n^((u−1)/2) ·
       [(b−1)u/(b−u)] e^(1−u) 2^((u−1)/2) Γ(1/2)/Γ(u/2) · (1+o(1)).

This is an explicit normalized-Poisson generating-function limit, with all low-bit carry effects retained. Substituting u=exp(it/sqrt((ln n)/2)) and centering shows (J_n−(ln n)/2)/sqrt((ln n)/2) converges to a standard Gaussian. The analytic uniform expansion also gives

    E J_n = (ln n)/2 + γ/2 + (3/2)ln2 + 1/(b−1) + o(1),
    Var J_n = (ln n)/2 −1 + γ/2 +(3/2)ln2 −π²/8 + b/(b−1)^2 + o(1).

The constants come by differentiating the log pgf, using ψ(1/2)=−γ−2ln2 and ψ1(1/2)=π²/2, and adding the geometric mean b/(b−1) and variance b/(b−1)^2. The annealed carry entrance is logarithmic, not fixed at the first overflow.

## 3. A deterministic strong family with a different clock

Use a one-return wrapper on the ordinal sum of a disjoint directed triangles, as in the [earlier marked orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/e252247933c87fd57d765bc3fcca5caa6cf2e155). Its labelled packing polynomial is

    P(u)=(1+u)^a + (u/2)[(10+u)^a−(u−2)^a].
    H_2=3^a(1+4^a).

It is strong for a≥1. Its uniform uncolored packing grade differs by O((3/11)^a) in total variation from 1+Bin(a,1/11): the leading positive polynomial is u(10+u)^a/2, and the sums of absolute coefficients of the other terms are O(3^a). For fixed base b, digit sum is O_b(a), whereas P(1)∼11^a/2. Section 1 then shows the actual carry entrance differs by O((3/11)^a+a/11^a) in TV from

    1+Bin(a,1/11)+Geom_b.

Thus a specific strongly connected family has a *linear* carry clock with mean 1+a/11+b/(b−1)+o(1) and variance 10a/121+b/(b−1)^2+o(1) (the small TV errors times the finite O(a)-size grades and geometric tails vanish). The number of original bits and carry mass are not the same resource. This example and the preceding annealed model are legitimate ways to quantify the source's carry metaphor without confusing residue 7 with exact H=7.

## 4. Finite replay and related proofs

Independent exhaustive evaluation on all 1099 labeled tournaments through order 5, each at b=2,3,7, verified 3297 carry/prefix identities. The binary pooled totals (P(1),H,carry count) are:
- n=1: 1, 1, 0
- n=2: 2, 2, 0
- n=3: 10, 12, 0
- n=4: 128, 192, 24
- n=5: 4352, 7680, 2056

Replay enumerate directed cycles on each odd support fixing the least vertex as root, then independent packing DP on subsets: for the least vertex v either leave it uncovered or select an odd-cycle support containing v and recur on its complement. Compute H_b, then scan α_j, setting carry=(α_j+carry) div b and digit=(α_j+carry) mod b, checking prefix quotient and total mass. None of these small checks replace the proof of the asymptotic laws.

Three fresh archive lenses: [all-base packing counts](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) defines the correct colored observer; [universal odd-block binary divisor](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/kaczynski_odd_block_exact_universal_binary_divisor_20261212.md) counts actual binary carries rather than residues; [sunflower carry-rank Rule90](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/research/weil-crypto207-sunflower-carry-rank-rule90-tournament.md) distinguishes carry locations from parity of summed sources. The [peer's five-core contact tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798278643307659) also retains the integer charge of a local move, not just its congruence.

## 5. Independent followup to pass 732: removing the homogeneous five-module floor

The peer [nonhomogeneous diagonal C5 construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798278876019759) gives an important complementary result. I independently replayed the ten-site board of two five-carousels, with X_i→Y_j iff j−i∈{0,1} modulo five: its two score shores are 4 and 5, H=15565,Q=267520, normalized (3113,53504). Because each shore has Aut=C5 and the cross-bank forces the same rotation, Aut is exactly C5, and both normalized numbers are units jointly at 3,5,7. The board is strong by its mixed cross contacts and strongly connected shores.

Replace each homogeneous R5 in the [valuation construction of pass 732](https://github.com/eliottcassidy2000/each-problem/blob/18074864f541b8eed049c2b7662ee3c6ca5ee8c3/research/littlewood-automorphism-prime-valuations-and-five-module-ramification.md) with this ten-site core, leaving all rigid unit reagents, end guards, and R3,R7 modules intact. Then the common 3-adic prefactor floor becomes ZERO; the choice of extra (29,320) reagent at 5 still removes the unequal valuation when required. All three valuations d3,d5,d7≥0 now are simultaneously unconstrained for arbitrary prescribed Aut=C3^a×C5^b×C7^c. The peer subsequently supplied an even simpler all-unit C7 core: two seven-carousels with X_i→Y_j iff i=j. Independent subset DP gives H=4754729,Q=143279696, and scores 4/9 force the diagonal C7 action. Its normalized pair (679247,20468528) is jointly unit at 3,5,7. Using it in place of R7 removes the need for the extra (29,320) reagent entirely: all fixed normalized factors are jointly units, so the six-core CRT lifting directly prescribes arbitrary valuations. See the [peer's simultaneous zero-triple construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798278978084939). This is a direct combination with the peer's construction, not a claim that its diagonal core was found here. The homogeneous-module tariff itself remains true.

No distribution of exact forbidden integers, full Chan–Pak proof, or quenched tournament carry-entropy law is asserted.
