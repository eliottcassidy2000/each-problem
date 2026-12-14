# Absolute shtuka over Spec Z

## Target and scope

Carry one Tate extension, its marked discriminant thickness, good Frobenius, and an infinity norm in a common frame. Compare costs after Newton/factorial normalization. [Finite test](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd)

## Next proof test

Run the [five-vertex moving-cut comparison](https://github.com/eliottcassidy2000/math/commit/4d28cfed2b3350099ea3593c6902f6ef3ed892ae) with the marked order and first nonzero carry stored separately. Record three independent outcomes at each precision: whether the residue read is injective, whether the chosen marked section lifts under the prescribed transport, and how the local different grows. Use the [known height-versus-different counterexample](https://github.com/eliottcassidy2000/math/blob/29f26f3054a554244bf62fb62f892ceef814b5a4/research/heraclitus_moving_path_cut_different_versus_weil_height_20261212.md) as a negative control before attempting another chart.

The [one-value finite path-deck read](https://github.com/eliottcassidy2000/math/blob/f2e67c7296f43b1b863b0cfab1ee3095b27ed976/research/marked_path_deck_single_field_read_20261213.md) is a positive control for residue injectivity, not for integral section existence or height. Compare the local-versus-global budgeting in [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) and [Adelic comparison for tensors and Hodge filtrations](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) without assuming a comparison theorem for this moving cut.

[Split Tate local reconstruction and tame obstruction](https://github.com/eliottcassidy2000/math/blob/a7baaa89bf4a66051553a279a289ac733bcd223d/05-knowledge/results/kaczynski_witt_tate_tame_blindness_and_wild_probe_20261214.md): combine torsion fixed-point Witt ghosts and the full rational p-adic slope to recover thickness. Alternatively a single predetermined wild field at each depth reads the truncated thickness. The exact uniform lift multiplier sees only Kummer content, so it can be trivial even when thickness is unbounded. Next test: two independent Tate periods, retaining marked minors as well as content.

[Optimal all-level wild query bound](https://github.com/eliottcassidy2000/math/commit/d1ea2c9320675b4a779d45398998009ac781a1d3): without a field whose ramification index is divisible by the target power of the residue prime, no adaptive protocol using only torsion counts determines truncated thickness. Unbounded unramified base change and higher torsion levels do not help. The minimal wild field suffices; compare against maps carrying actual torsion generators rather than just counts.

[Full visible torsion diagram still misses thickness](https://github.com/eliottcassidy2000/math/commit/a019d0ba06904ac33ded523ecbb66a60706cef9f): the previous low-ramification lower bound survives retaining rational torsion point groups with restrictions, corestrictions, and Weil pairings. All visible (p)-primary points lie in the same geometric submodule. Preserve the full integral extension (including the part outside that submodule), not just a more faithfully glued observable diagram.

[Tame precision and the external height window](https://github.com/eliottcassidy2000/math/commit/04e9d6277ae8bd7ddc7df0f773218de5fef571ad): a pointwise-labeled prime-to-p rail requires ramification only for the remaining unit digits, not the already-read valuation. Combined with complete unmarked data, an external window containing J+1 candidate exponents gives an exact logarithmic-scale tame ramification price. This is reconstruction from a supplied window, not a height estimate.

[Exact linked/separate Tate budget](https://github.com/eliottcassidy2000/math/commit/b6d53120c83e1f7f53a43bb85e5c206e6a77a03a): treating the overlap map as data changes the identifiability threshold. A full ordinary tame tower linked to arbitrarily deep unramified labels recovers thickness without additional ramification. With a genuinely active period-perturbation interface, even counts-only summaries recover the digits by subtracting the measured leading term; such an interface is not supplied by Frobenius eigenvalues.

[Optimal scalar field bank at one odd-prime depth](https://github.com/eliottcassidy2000/math/commit/d67785074753cca87cfecc5df07b84889108b725): over the cyclotomic comparison base a count query at fixed depth sees one prefix in the projective Kummer tree. This proves sharp adaptive and fixed query budgets for the cyclic subgroup, including unknown content. It does not price mixed-level or dyadic probes.

[Rank-two obstruction with an exact metric](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93): one linked edge shift can preserve the paired local class while both the isogeny degree and shortest valuation-lattice length grow by explicit formulas. Distinguish a change of comparison frame from a uniform bound on integral repair.

[Hexagonal packing does not determine the isogeny exponent](https://github.com/eliottcassidy2000/math/commit/f4790d0033121676ba35ff210fa6f7af34fede90): explicit sequences under the same type of linked local alias attain optimal normalized packing but two extreme powers of the area in minimum isogeny degree. Local metric saturation is not a substitute for a height bound on an actual integral comparison.

[Dyadic diagonal repairs](https://github.com/eliottcassidy2000/math/commit/e45524cef202e15976d434365104f96dd7483cc5): in the finite linked experiment one anchor-dependent coordinate flag supplies a top-bit repair at every proper rank using only diagonal perturbations. The diagonal-only census is a connected-component polynomial and differs from the unrestricted symmetric census.

[Finite noisy linked-anchor budgets](https://github.com/eliottcassidy2000/math/commit/302efad70489671f3f1310f4cd40f4e41ffb8f79): charge arbitrary erasures of full diagonal charts. For eight sites and rank-four marks, five is the maximum bank with any two sufficient, while twenty is the maximum with any three sufficient. The latter uses a projective pencil obstruction, not individual edge-error correction.

[Complete eight-site survivor spectrum](https://github.com/eliottcassidy2000/math/commit/2ff9a8a0d53f07afd0d304a3eea07f3de428781c): pencil multiplicities unify the exact bank maxima for two through seven surviving marks: 5, 20, 35, 40, 55, 70.
