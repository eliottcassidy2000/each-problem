# Erdős #600: successive book thresholds

## Target and scope

For fixed r≥2, determine whether the difference e(n,r+1)−e(n,r) tends to infinity, and separately whether their ratio tends to one. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). Both questions are open in this docket. Finite host repair, fixed-order gains, or estimates on a subsequence do not yet settle either limit. The related Mantel-threshold optimization has its own directory at [Erdős #1033](../erdos-1033/README.md).

## Next proof test

On arbitrarily large windows even a summably small relative distance beyond the clone factor is covered. The missing step is a lower bound at every sufficiently large order, not just full windows. Try same-order repair on a connected extremizer; no current host construction guarantees this.

- [Beyond the clone limit](https://github.com/eliottcassidy2000/math/commit/a79ce1aafc66d1a2d748c44520bd9fccad0bf77e): for caps k and mk, the window extends past mN by `floor(N / (log N · (log log N)^(1+η)))`, retaining relative gap `1 / (log n · (log log n)^(1+ε))` throughout. Uses two-step bad-order growth and isolate padding. [Reusable mechanism](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/sparse-exception-charging).

## Earlier notes

- [ERDOS-600-1033.md](../euler/ERDOS-600-1033.md)
- [littlewood-erdos-600-spectral-insertion.md](../problems/littlewood-erdos-600-spectral-insertion.md)

## Full multiplicative blocks and three-join repair

[Full interval gap bound and same-order matching test](https://github.com/eliottcassidy2000/math/commit/711cf11e3a6fe87581166f154e63d68066bd8333). For any fixed 1<λ<2 there are arbitrarily large intervals [N,λN] where every integer order has a positive quantitative gap. [Half-gain progression host](https://github.com/eliottcassidy2000/math/commit/950d4805a2f710988492fc885eb9902655358016) shows a same-order gain of one half with no deletions in one near-quadratic family. Neither result reaches all extremizers at all orders.

## Full blocks and a three-join repair

The [multiplicative-block result](https://github.com/eliottcassidy2000/math/commit/711cf11e3a6fe87581166f154e63d68066bd8333) keeps the positive internal-edge gain under doubling. For any 1<λ<2 it finds arbitrarily late intervals [N,λN] with a lower gap envelope at every order.

The [same-order half-gain repair](https://github.com/eliottcassidy2000/math/commit/950d4805a2f710988492fc885eb9902655358016) uses an asymmetric low-tag table across all three joins. The all-new triangle is a controlled extra page, and every resulting edge has exactly two pages. It does not show that unrestricted extremizers have this pattern.

The [matching obstruction](https://github.com/eliottcassidy2000/math/commit/6071fd34e52f9cb722a069a6b2785331284ab8c1) gives a different target: bounded-gap extremizers must have a bounded cover of all low-positive-codegree missing edges. Neither this nor the host constructions settle an all-order limit.

- [One-join Hall criterion and sharp repair obstructions](unique-witness-capacity.md)

- [Exact parity test for cyclic tournament lifts](oriented-repair-parity-obstruction.md): an odd signed constraint cycle blocks one of five simultaneous book-safe insertions; the gap scales in connected hosts.

- [Petersen determinant saturation](petersen-determinant-saturation.md): every single insertion is blocked, but exactly three deletions suffice for a net gain on this fixed fifteen-vertex host. [Exact trade certificate](https://github.com/eliottcassidy2000/math/blob/59de03dd2d37eaa488052e0998dc8acbf9102c70/research/ramanujan_petersen_fifteen_exact_trade_radius_20261213.md).

### Weighted Catalan local decoder

[Signed cycle-space loss decoder](https://github.com/eliottcassidy2000/math/commit/3948f8509eb8dd028d587e343643394f56f3bac3) solves the exact weighted marked chart cost on small-cycle-rank hosts. One odd chord per nonbipartite component fixes the root rather than adding a check. Remaining checks and the bipartite imbalance give g·p^(β−o) states. This does not settle the unrestricted threshold gap.

## Higher holonomy in the marked decoder

[Mixed-depth gain Smith test](https://github.com/eliottcassidy2000/math/commit/5a701c2ca1512435b254694484a9e100e87ac8c6) replaces the single odd-cycle parity seam by one local depth per component and keeps the jointly scaled quota columns. Verified at 800 finite instances. This applies to marked gain charts, not to unrestricted book thresholds.

## Actual mod-five cost: third-relation extension

[The physical extension theorem](https://github.com/eliottcassidy2000/math/commit/d0e658d46d3e5d0fc6d367e81ba02ca58a468320) shows that an eight-port two-relation chart needs four new ports for any third relation, and equality is three disjoint blocks. Any three-relation space has at least ten ports. The ten- and eleven-port possibilities reduce to projectively thin cases; unrestricted Erdős #600 is not claimed.

### Maximum packing stability and witness reuse

[Coefficient three and stability](https://github.com/eliottcassidy2000/math/blob/ab8d1c0cb910e928e1f5d544b3e252e7860757a3/research/erdos600_maximum_packing_coefficient_three_20261214.md#stability-at-coefficient-3) give a near-complete balanced core, not an all-order gap. The [sharp missing-rectangle budget](https://github.com/eliottcassidy2000/math/blob/b49ce8b30cadf365af70606e4ada83c991f8d367/research/erdos600_witness_count_missing_rectangle_budget_20261214.md) charges each reused exterior witness to actual holes in the core cross matrix. With only linearly many holes, quadratically many distinct witnesses are necessary. The crown graph attains the sharper row-weighted bound.

[Hall-profile tensor compression](https://github.com/eliottcassidy2000/math/blob/11659170d5aa7078da91cc09eb8f1eb9e6994db2/research/erdos600_hole_component_tensor_hall_witness_compression_20261214.md) computes all cross-component witness reuse exactly by matching ordered mass profiles; the within-component induced-matching partition is separate. Next test: whether extremal cores force compressible cross components or expensive profiles without assuming a sparse hole graph.

[One-tree tomography](https://github.com/eliottcassidy2000/math/blob/6db02c11254d5538571f21f4d3feb2710b9095cc/research/erdos600_hall_tomography_one_tree_probe_sharp_scale_20261214.md) recovers every external Hall profile on shores bounded by H from one exact witness saving, at optimal probe size exp(Theta(H^(2/3))). Ordered Hall slopes can be assembled as trees without changing the readout. The lower bound counts profiles that already have tree realizations, not raw graph states.

[The single-ratio query exponent is sharp](https://github.com/eliottcassidy2000/math/blob/301bcf78160ae5cd9081d424fc59667cf1a6464a/research/erdos600_hall_tomography_tangent_probes_sharp_query_count_20261214.md): O(H^(2/3)) adaptive tangent probes suffice, while independent toggles in Farey gaps force Omega(H^(2/3)) complete-bipartite probes. General multiratio tree-query complexity and the all-order extremal separation are distinct open tasks.

[Exact signed-difference entropy](https://github.com/eliottcassidy2000/math/blob/0212d2f24f55caba19a8acef3f85e77b36abf8b3/research/erdos600_hall_signed_difference_entropy_and_one_probe_constant_20261214.md) improves the one-probe log-size upper coefficient from twice the lower coefficient to 7^(1/3) times it. This counts every possible collision class exactly on the leading scale; getting below that coefficient requires a construction that exploits dependence among collision events.

[Stable Hall cancellation](https://github.com/eliottcassidy2000/math/blob/865abeffb19c7d330475396eb6a438224e15b626/research/erdos600_hall_tensor_inverse_stability_torus_criterion_20261214.md) is equivalent to the known partner's prime-valuation Laurent polynomial having no unit-torus zero. Full exact profiles remain cancellative without this assumption; alternating powers of two show why errors can nevertheless amplify without bound. This prices perturbations of exact slope masses only.

[Sharp general rail conditioning](https://github.com/eliottcassidy2000/math/blob/23b1c94f676a017dfec647eb2c5b50dc25dd2dd4/research/erdos600_hall_tensor_unit_root_multiplicity_general_rails_20261214.md) extends the binomial example to arbitrary fixed rational-rail partners and independent separable products. It concerns full Hall-profile perturbations, not the all-order gap.

[Separable Hall probe banks](https://github.com/eliottcassidy2000/math/blob/5a04c0889b80d7490212b7e077d38c86f25e1dc7/research/erdos600_hall_joint_inverse_sharp_max_min_rail_orders_20261214.md) have exact log-budget exponent equal to the worst phase's least partner vanishing order. This sharpens the full-profile noise model without assuming a common inverse for the original graphs.

[Nonseparable killed-walk crossover](https://github.com/eliottcassidy2000/math/blob/8df310e13bec4058c0163e6e61a0bce8a74c656b/research/erdos600_hall_walk_drift_mass_gap_uniform_crossover_20261214.md) gives sharp Hall noise amplification uniformly through zero drift and zero killing. Its positivity condition is on the twisted transition operator; it does not identify general signed symbols or close the extremal gap.

[Moment pinning threshold](https://github.com/eliottcassidy2000/math/blob/897af4e8222fb2f74f41b747b323a0d86a242761/research/erdos600_hall_growing_moment_pins_sharp_binary_threshold_20261214.md): on a single binary rail the leading budget for any collision of moments through K is log₂ H=K(K+1)/2+O(1). Below a fixed fraction of the available log-budget the original Hall noise amplification remains attainable; mixed-rail identification is separate.

[Directional log-strip inversion](https://github.com/eliottcassidy2000/math/blob/8f4e5b9a312d023967c96422e54bb7cf5dfc37a4/research/erdos600_hall_strip_anisotropic_drift_sharp_crossover_20261214.md) prices normal drift, tangential drift, diffusion and killing separately and sharply. It is a bound for positive walk twists under an actual support constraint.

[Convex-window cancellation](https://github.com/eliottcassidy2000/math/blob/690385e3212a5f95b65be7019a0c28e3d1b111aa/research/erdos600_hall_convex_window_inradius_and_drift_chord_20261214.md) has sharp inverse scale from the inradius, the longest parallel drift chord and killing. It extends the strip model and requires nondegenerate jump second moments, not symmetric weights. This still concerns full-profile decoding.

[Cheap rounded Green witnesses](https://github.com/eliottcassidy2000/math/blob/2c9c29374ef6b39a085de31815b24ced24d81d09/research/erdos600_hall_green_columns_exact_coherent_and_budgeted_rounding_20261214.md) preserve the true lifetime scale of finite nonconvex windows under shore budget exp(O(exponent radius)). Exact T/(2−δT) is also the coherent or deterministic full-output constant. Classification of arbitrary exit geometry remains separate.

[Sparse-window Cheeger law](https://github.com/eliottcassidy2000/math/blob/1b0769499bd9ed54ba3da4d26083eb9a49a2e6ee/research/erdos600_hall_even_sublattice_leakage_weighted_cheeger_20261214.md) determines exact full-output Hall conditioning on arbitrary finite subsets of the coordinate-even lattice for nearest-neighbor jumps. It does not make an extremal graph surgery or close the #600 gap.

[Unequal sparse-exit certificates](https://github.com/eliottcassidy2000/math/blob/f14076d184e6ffa0c631aa4c773aacae4a7ff978/research/erdos600_hall_sparse_exit_unequal_weights_tree_and_minor_certificates_20261214.md) exactly minimize leakage with biased weights or arbitrary parent multiplicity. Fundamental cycles price sign and magnitude obstructions in the two-parent case.

[Exact unit-weight sparse amplification is NP-complete](https://github.com/eliottcassidy2000/math/blob/e2c9c1f84f5df468e24ae5496a48f6169824b3bb/research/erdos600_hall_sparse_maxcut_polynomial_bit_np_complete_20261214.md) for compact Hall data on one rail. The polynomial-bit MaxCut reduction has at most two parents per exit and a direct signed-indicator verifier. This is not the explicitly expanded tree decision problem or the open extremal question.

[Unequal exit algorithm](https://github.com/eliottcassidy2000/math/blob/659889c6edc6286bf7d688215209d0616d374408/research/erdos600_hall_sparse_unequal_exit_min_cut_gain_alphabet_20261214.md) gives fixed-parameter cuts under a common magnitude gauge, and exact polynomial-time cuts for fixed odd-cycle transversal and prime inventory even with inconsistent cycle gains. No hardness or tractability claim is made for unbounded gain inventory at a fixed positive transversal size.

[End-to-end fixed-parameter Hall inversion](https://github.com/eliottcassidy2000/math/blob/774a4aa89dfe74cfb953857f053e85f94d00dc48/research/erdos600_hall_find_unmarked_gain_and_parity_defects_fpt_20261214.md) finds both magnitude-defect rows and odd-cycle-transversal parents before decoding. A joint signed-gain row repair can also be found with the same partition method. This concerns compact sparse exits only.

[Approximate-gauge optimization](https://github.com/eliottcassidy2000/math/blob/b9dedb3a418e1bcba72b1f8d3af891ef380386f5/research/erdos600_hall_optimize_approximate_gauge_by_lifted_lp_20261214.md) finds the best tolerance up to a certified error over gauges with fixed marks. [Virtual gain-hub compression](https://github.com/eliottcassidy2000/math/blob/4a270684a04343818a56c4e11f52dc673845a2c8/research/erdos600_hall_gain_hubs_virtual_tree_small_free_alphabet_20261214.md) reduces exact enumeration to paired boundary incidences; [two-port balanced-block minimization](https://github.com/eliottcassidy2000/math/blob/9307d192cc9e97e68d9ce32bd4c387913a64e89f/research/erdos600_hall_two_hub_balanced_blocks_concave_trace_decoder_20261214.md) uses a linear number of boundary configurations despite arbitrary downward hinge lists. None settles the full #600 extremal gap.

[Two-port direction pruning](https://github.com/eliottcassidy2000/math/blob/d426d5b433829cea0d14b49589500065b13ff389/research/erdos600_hall_two_port_active_transport_grid_exact_20261214.md), [strong exact hardness at width two](https://github.com/eliottcassidy2000/math/blob/b2392a4308eaa421ed19e14b2008b1bfd543e616/research/erdos600_hall_width_two_strong_np_complete_integer_coefficients_20261214.md), and [FPT additive approximation](https://github.com/eliottcassidy2000/math/blob/4e16655bda69b818ebc64916cc1431b2d2caf9b8/research/erdos600_hall_width_additive_fpt_via_mass_truncation_20261214.md) delimit three separate compact Hall tasks. Small separators can transmit an exact subset product, but accurate enough rounding gives a logarithmic state alphabet. None is the #600 extremal gap.

[Pinned submodular evaluation](https://github.com/eliottcassidy2000/math/blob/3420eec97fcb08d343edffeaa353a9d90aa16961/research/erdos600_hall_affine_pinned_decoder_submodular_orthants_no_alphabet_20261214.md) and [rank-one free-boundary decoding](https://github.com/eliottcassidy2000/math/blob/a82396b3b09a3c0242d6919b2833978bfeb78991/research/erdos600_hall_rank_one_boundary_components_scalar_traces_20261214.md) remove magnitude alphabets in two regimes. [The exact smallest positive binary-weight leakage](https://github.com/eliottcassidy2000/math/blob/4240a641f3a7ac7647c81f6c8b016e1a21a44251/research/erdos600_hall_binary_integer_universal_leakage_gap_sharp_20261214.md) is 1/(2^n−1) with unary rows and 1/(2^(n−1)+1) in the simple unary-free class for n≥4. These are sharp results for the compact interface, not the all-order gap.

[Live-slot local cloning](https://github.com/eliottcassidy2000/math/blob/7cb640dc4f978d8d4bc56135d49fad584de98fdd/research/erdos600_exact_local_clone_matching_with_live_slots_20261214.md) gives a polynomial exact same-order cap-two repair at a marked pair: donors are whole old link pairs and each repair claims zero, one, or two slots. A maximum-weight matching gives the optimum within that local rule. The next extremal test is an unbounded matching gain at some marked pair; a global small-max-degree assumption is unavailable for large cap-one extremizers.

[Unmarked single-center repair is NP-complete](https://github.com/eliottcassidy2000/math/blob/645dcf8c83702410eccc262a4d29489b29e89168/research/erdos600_unmarked_single_center_cap_two_insertion_np_complete_20261214.md), even on cap-one inputs and with automatic eligibility. The exact hard-instance gain is 3m+2n+α(R). This separates arbitrary local instances from the donor-link matching algorithm; extremer-specific structure is still needed.

[Connected degree-eight hardness](https://github.com/eliottcassidy2000/math/blob/46e3a5edf7958a9200bc94c36aebb5e60af8f610/research/erdos600_single_center_hardness_connected_degree_eight_and_line_graph_dictionary_20261214.md) gives the unmarked complexity boundary even at a degree-two center. [Cubic-frame claw-free exact value](https://github.com/eliottcassidy2000/math/blob/4d32ba2e53eda6d22b5fc4856e2e005bd6b3c484/research/erdos600_cubic_frame_path_cycle_repair_exact_matching_deficiency_20261214.md) is n−k/2, with a sharp connected claw advantage. These refine local algorithms but do not close the extremal high-degree step.

[Quantitative parity-kernel repair](https://github.com/eliottcassidy2000/math/blob/80030bf9ad6c63c809caeeb0716c2c6896c77f6d/research/erdos600_triangle_parity_large_kernel_quantitative_gain_20261214.md): on a regular cap-one graph, binary triangle-kernel dimension d at least 16 log₂(2n) forces a same-order gain at least ed²/(192n²). Whether large actual extremizers force such a kernel is open.

[Median-aligned approximate parity](https://github.com/eliottcassidy2000/math/blob/4bd190fe21c2f143b6b6e28eea378fe294df6b6c/research/erdos600_progression_approximate_parity_cut_median_offset_20261214.md) gives a proportional repair even on minimal-kernel progression hosts, with sharp translated-interval threshold B/N=1/16 in that calculation. [Universal grid preferences](https://github.com/eliottcassidy2000/math/blob/cf3394e0dd1a09478e7a1adb7958e662f244a444/research/erdos600_norm_palette_universal_preference_grid_fixed_points_20261214.md) characterize norm-palette maximum cliques for every finite alphabet and rule out cycles in additively separable dependency models. The respective limitations are actual extremizers and unrestricted placement, not mathematical uncertainty in the finite formulas.

[One-guard feedback-arc packing](https://github.com/eliottcassidy2000/math/blob/4de410e0c3c739326d73ca9f624009ea6d42add0/research/erdos600_norm_palette_guarded_dependency_feedback_packing_20261214.md) exactly classifies the prescribed union dependency in the one-guard active-linear norm palette: coefficient degree bounds the number of guard values per deleted arrow. This is a placement-model criterion, not an extremal repair on arbitrary hosts.

[Butterfly transfer](https://github.com/eliottcassidy2000/math/blob/d4cc622a8ffbb79ca033ab3244da9fca3c805733/research/erdos600_butterfly_packet_transfers_square_root_gain_and_biclique_obstruction_20261214.md) and [unit-headroom classification](https://github.com/eliottcassidy2000/math/blob/035cbd3f5e0cef3ba69a353963bf38d4e3eb1e40/research/erdos600_unit_headroom_positive_quadratic_four_vertex_classification_20261214.md) extend balanced cloning in complete lifts, with a square-root gain and three exact four-vertex quadratic witnesses. [Arc-transitive guard law](https://github.com/eliottcassidy2000/math/blob/4aecfeb72bd377b5e72439c5f1656e47b7bfd10a/research/erdos600_paley_feedback_guard_arc_transitive_and_exact_eleven_20261214.md) prices a separate auxiliary placement model by feedback-set density; its Paley ratio tends to one-half, with exact certificates at small alphabets.

[Maximum unit resizing is NP-complete](https://github.com/eliottcassidy2000/math/blob/e59d9e90eafceda3e855764ad58e3eb15579354f/research/erdos600_maximum_unit_fiber_gain_np_complete_equal_weighted_degrees_20261214.md) even with equal eligible weighted degrees and only fiber sizes 1 and 3. Triangle fans reduce the exact gain to minimum bisection. This is the optimization boundary beyond [the two-or-four-site existence test](https://github.com/eliottcassidy2000/each-problem/blob/ee33f4c19f93bb9823e2614b9056aaaa2d0b140e/erdos-600/unit-fiber-actual-gain-two-or-four-site-certificate.md), not a complexity claim about extremal graphs.

[Target-gain certificates](https://github.com/eliottcassidy2000/math/blob/09ee758611cf8c603d9fb640e9155cda83306794/research/erdos600_unit_fiber_target_gain_fpt_small_support_kernel_20261214.md) give an unconditional FPT algorithm in the requested gain K, O(K²) changed fibers for any YES instance, and a bounded marked compression. The original weighted degree sidecars must survive trimming. This still concerns marked lifts.

[Sparse-interface target kernels](https://github.com/eliottcassidy2000/math/blob/9a603a207bd5bfdb8763ec5024b3b6f5ab0495c7/research/erdos600_unit_target_sparse_neighborhood_kernels_20261214.md) retain boundary neighborhoods, not full degree. They give planar O(K³) marked sites (O(K) capacity records), fixed-degeneracy polynomial kernels, and sharpen the bounded-degree dependence. This is a marked threshold guarantee, not an all-order extremal repair.

[Shallow-minor bit compression](https://github.com/eliottcassidy2000/math/blob/40f8811d211d245309c32d853a5e794ca5191e76/research/erdos600_unit_target_shallow_minor_bit_compression_20261214.md) extends the planar capacity quotient to every fixed excluded-minor class. Each boundary type either purchases a new torso edge or is a clique in the final torso; the proof only contracts radius-one stars. This is an exact auxiliary target-gain compression, not an extremal statement.

[Weighted-width decoder](https://github.com/eliottcassidy2000/math/blob/a0dca28c7bb0eb0104a46f222d5192395a0fcb3d/research/erdos600_unit_target_weighted_width_removes_logarithm_20261214.md) takes 2^O(√K) times a polynomial for fixed excluded minors, removing the logarithm. A live type carries only its incoming neighbor sum and chooses its net sign at forgetting. The sparse incidence graph, not the dense residual shore product, supplies the width bound.

[Long-arm resizing hardness](https://github.com/eliottcassidy2000/math/blob/ffb97a69efdcef7b9c2e2e7e34eac05f552abed3/research/erdos600_max_unit_gain_hard_almost_forest_bounded_expansion_20261214.md) retains the exact bisection objective on eligible graphs with polynomial girth, maximum average degree approaching two, and bounded expansion. The surviving obstruction is a dense center minor, not high local density. This separates sparsity from the fixed-excluded-minor decoding argument.

[Suppressed-core width decoder](https://github.com/eliottcassidy2000/math/blob/3e815959510f5f238b974adbcfbd96b3562ff4b7/research/erdos600_unit_resize_cycle_core_treewidth_exact_decoder_20261214.md) computes the exact optimum using ternary signs only on the cyclic skeleton and one global balance register. For fixed excluded minors its exponential cost depends on the largest biconnected skeleton block, not on attached trees, subdivided paths, or the target gain. This is an algorithm on marked lifts.

[Near-optimal score counting and compact-lift hardness](https://github.com/eliottcassidy2000/math/blob/36d09b48e60fc79e3909de0321dda727f28d1492/research/erdos600_near_optimal_counts_and_compact_actual_lift_exact_score_hardness_20261214.md) keep a polynomial window in the deficit from each named state's maximum. Remote arbitrary scores are #P-complete on compact actual lifts already at eligible degree one; eligible degree zero has bounded physical score marks. Neither statement concerns arbitrary edits of an Erdős #600 extremizer.

[Obstruction-boundary threshold counting](https://github.com/eliottcassidy2000/math/blob/667eb2af56427a8cec8f4a9ab6edffae5770943b/research/erdos600_threshold_counting_low_obstruction_packing_and_sampling_20261214.md) keeps all type profiles, not just optimal type assignments. It gives a fixed-minor square-root packing exponent and an almost-uniform threshold sampler, even if the suppressed residual core is wide. No decision-only cap or degree-tail truncation is used for counting.
