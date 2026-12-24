# Opus March S40 transfer: a stable near-maximal disjoint-pair spectrum and exact 53-defect tariff

2026-12-24 · pass 383/5,413 · manifest index 119/raw120. [Pinned S40](https://github.com/eliottcassidy2000/math/commit/ab63289a5d32ecfafe8dc95c79e5f62548c4e473) proposes an i2 jump law for a fixed number of odd cycles. The small sampled tables cannot be taken as all-order pair spectra. [THM-1370](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md) already settles H=21, and [THM-4940](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) gives full low-count packing inventories and base-gap calculations. The new direction is to FIX the missing-disjoint-pair count, independent of how many cycles the tournament has, and prove a sharp normalized-spectrum stabilization law with an exact 53-defect tariff.

## 1. The right additive defect and its all-order stabilization

Let c=α1 be the number of literal directed simple odd cycles and D=α2 the number of unordered vertex-disjoint odd-cycle pairs. Put
    δ = binom(c,2)−D = |E(Ω(T))|.
This is the loss from the maximum disjoint-pair count at that c. Write F_T(x)=I(Ω(T),x) and normalize
    R_T(x)=F_T(x)/(1+x)^c.
The x² coefficient in the expansion at zero is exactly −δ; R multiplies under ordinal joins by OCF and the ordinary component decomposition. Singleton SCCs are invisible. A directed-triangle SCC is also invisible to R, since it contributes c=1, δ=0, F=1+x. For every other nontrivial SCC S, Ω(S) is connected, by the [physical SCC/conflict-image theorem](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md), so with c_S≥2 it satisfies δ_S≥c_S−1≥c_S/2.

It follows that for fixed δ, every normalized R_T comes from a core of non-triangle strong components with TOTAL odd-cycle count ≤2δ. There are finitely many possible such components by Moon's cycle bound below. Removing arbitrary triangle components does not change R. Thus for fixed δ the possible normalized rational functions at exact c stabilize, monotonically by adding triangle SCCs, precisely by
    c≥2δ.
This is a sharp threshold for stabilization of the ENTIRE normalized polynomial spectrum, not necessarily the least c realizing just a pair count. Indeed δ copies of the unique strong four-vertex board give
    R=(1+2x)^δ/(1+x)^(2δ).
Its pole at x=−1 has order exactly 2δ and cannot occur for c<2δ, since the denominator of any R_T at cycle count c divides (1+x)^c. This is a direct proof that every fixed-defect profile is attainable at every sufficiently large cycle count and that the universal stabilization cutoff cannot be improved. For δ=0 the spectrum is just R=1; all tournaments in that class are ordinal joins of triangles and singletons.

The same core-removal argument gives an exact all-size grammar for the nontrivial tournament vertex order: for each admissible ordered word of non-triangle strong pieces with total cycle count s, vertex count v and defect δ, use c−s triangle components in any positions, giving nontrivial physical order v+3(c−s); arbitrary singleton padding increases the ordinary vertex order. This separates the named core from the scalar deficit and contrasts with an unbounded-order sample. It also gives a general exact finite decision algorithm for each δ even when c is arbitrarily large.

## 2. A sharper finite truncation independent of c

By [Moon 1966, theorem and corollary](https://doi.org/10.4153/CMB-1966-038-7), any strong n-tournament has at least n−l+1 cycles of length l and an induced strong subtournament of every smaller order at least three. At n=2m+1, m≥2, the number of odd cycles is therefore c≥m². At least four conflict vertices are universal: at least one n-cycle and three (n−2)-cycles, each having too many sites to be disjoint from any cycle of length≥3. Hence
    δ ≥ 4c−10 ≥ 4m²−10.
In particular any strong order≥9 contains a strong order-nine board with δ≥54. Odd-cycle conflict graphs under induced vertex deletion are induced subgraphs on their retained cycles, so δ cannot decrease on enlarging that board. Thus the complete strong-piece inventory for δ≤53 has order≤8. More generally take m=floor((n−1)/2): for every strong order n≥5, δ≥4m²−10 by using the largest odd strong subtournament, hence the order cutoff is at most 2 floor(sqrt((δ+10)/4))+2 (with the small orders handled separately). This is independent of the arbitrarily large total α1 of the tournament.

Full canonical augmentation through order eight gives class counts 1,2,4,12,56,456,6880 at sizes 2,…,8. Strong class counts are 0,1,1,6,35,353,6008. Retaining δ≤53 gives precisely the following inventory (d=α2; no α3 in a strong piece of order≤8). Counts of classes and their canonical masks included. Convention: bit ij for i<j in lexicographic order is 1 iff i→j; labels ordered by nondecreasing score, then minimize the bitmask over all permutations within score groups.

    n   c   δ   d   canonical masks
    3   1   0   0   2
    4   2   1   0   4
    5   4   6   0   8,258
    5   5  10   0   97
    5   6  15   0   68
    5   7  21   0   76,40
    6   6  14   1   8706
    6   7  21   0   8196,2050
    6   8  28   0   16
    6   9  35   1   2056,260
    6   9  36   0   3074,321
    6  10  43   2   8865
    7   9  33   3   559106
    7  10  43   2   133122,557060

There are 20 distinct strong classes including C3 and 19 nontriangle classes in this entire band, no order-eight class. (Counts by order 3,4,5,6,7,8: 1,1,6,9,3,0.) The multiset of eligible masks determines the full physical all-size grammar, not just the polynomial. At the profile level the distinct atom pairs (δ,c) are
    (1,2),(6,4),(10,5),(14,6),(15,6),(21,7),(28,8),(33,9),(35,9),(36,9),(43,10).
For each pair the atomic F is 1+c x+(binom(c,2)−δ)x², independent of which listed strong class produces it. Take every product of these F with total defect δ, and pad by (1+x)^(c−Σ c_atom) when the exponent is nonnegative. This is the complete packing polynomial spectrum at exact (c,δ≤53), at every tournament order collectively. For the class-level version use the masks and their physical orders, allow arbitrary ordered joins and insert singleton components.

## 3. Exact tariff for a pair count, all c

Define g(δ) as the least possible odd-cycle count at conflict defect δ. The minimum ignores zero-cost triangles, so it is exactly the minimum additive cost in the positive strong inventory. For δ≤53:
    g(0)=0,
    g(d)=min_{(e,w) atom,e≤d} (w+g(d−e)).
Hence pair (c,D) with δ=binom(c,2)−D≤53 is attainable iff c≥g(δ). The full table, indexed by d in each horizontal row, is

    d 0–9:    0,2,4,6,8,10,4,6,8,10
    d 10–19:  5,7,8,10,6,6,8,10,12,14
    d 20–29: 10,7,9,11,11,11,13,11,8,10
    d 30–39: 12,12,14,9,11,9,9,11,13,13
    d 40–49: 15,13,13,10,12,14,14,15,15,14
    d 50–53: 15,15,17,15

In particular for c≥17, every pair count from binom(c,2)−53 up to binom(c,2) occurs. Sharp for that whole simultaneous band: δ=52 needs c≥17. The original H=21 obstructions (c,D)=(4,3),(6,2),(8,1),(10,0) have defects 3,13,27,45 and tariffs 6,10,11,14 respectively. They cannot occur, providing a different all-order *pair-profile* certificate using a finite fixed-defect grammar rather than a Hamilton height floor. This is consistent with THM-1370 and THM-4940, not a novelty claim for the H=21 omission. For c=10 the only strong low-count possibilities are the three masks above, all with D=2, but across arbitrary SCC joins D is NOT always two: exact all-order D set is
    {2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45}.
The jump therefore belongs to strong cores or small-order restrictions, not the marginal c by itself.

## 4. Growth bound for the general existence tariff

Even for δ beyond the tabulated region, g(δ) is finite and on square-root scale. Trivially g(δ)≥ceil((1+sqrt(1+8δ))/2) for δ>0. The [S39 extreme-backarc core](https://github.com/eliottcassidy2000/each-problem/commit/766a39cd9c08b5876fc3879d693d7704a2b8d219) on k+3 vertices gives c=2^k mutually intersecting cycles (all contain both reversed-arc endpoints), hence a defect coin e_k=binom(2^k,2) of cost 2^k, k≥1. Greedy subtraction in decreasing coin order is exact because e_1=1. The ratios e_(k+1)/e_k=4+2/(2^k−1) bound the digits by four for k≥2 and five at k=1. If K is largest coin used, the total cost is at most 4Σ_(k=2)^K 2^k+10≤8·2^K+10. Here 2^K≤sqrt(2δ)+1. Thus g(δ)=Θ(sqrt δ) (and g≤2δ trivially). So the existence tariff is substantially smaller than the sharp 2δ stabilization tariff for retaining *all* normalized packing profiles. This is an exact constructive square-root bound, not optimal constant or proof of the unrestricted H-spectrum.

## Replay and further question

The canonical extension procedure adds a vertex with each of 2^(n−1) possible incident orientation words to each previous isomorphism representative, then canonicalizes within sorted score groups. Deleting a vertex proves this reaches every class. A strongly connected test uses forward and reverse bitset reachability. For each strong class enumerate directed cycles with one least vertex as root, no repeated sites, and count only odd lengths≥3; keep separate words even if the support mask repeats. Count intersections over all unordered cycle pairs, and retain e≤53. All candidate masks and multiplicity counts above are from this exact replay; the order bound proves no hidden larger core. The tariff recurrence is a finite integer DP, and the normalized-spectrum cutoff proof is independent of enumeration.

## Archive links
* [First-creator genealogy](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/first_creator_generation_20261108/PROOF.md): first birth of a scalar becomes first birth of a conflict-defect budget.
* [Two-flank branching inverse](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/chanpak_branching_inverse_20261122/TWO-FLANKS.md): separate channels before multiplication; the defect here is literally additive across SCCs.
* [Count-fiber grammar and hidden cycle trades](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/chan_pak_count_fiber_grammar_and_hidden_cycle_trades_20261126/README.md): this is a distinct core grammar at fixed conflict edge budget, with triangle padding factored out instead of singleton padding alone.
* The [peer base-four tail precedence law](https://github.com/eliottcassidy2000/each-problem/commit/75a972734a7ecceab204299ffb04d65ca1281975) keeps the actual slack in a carry relaxation. Here every admissible cost in the band comes from physical strong atoms. Unlike that carry extremum, the normalized cutoff is sharp from a pole-order obstruction.

Next question: characterize g(d) beyond the finite table, ideally its smallest asymptotic constant and the exceptions to nearest triangular-number rounding. This is separate from the Chan–Pak global spectrum.