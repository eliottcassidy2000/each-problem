# Absolute shtuka over Spec Z

## Target and scope

Carry one Tate extension, its marked discriminant thickness, good Frobenius, and an infinity norm in a common frame. Compare costs after Newton/factorial normalization. [Finite test](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd)

## Next proof test

Run the [five-vertex moving-cut comparison](https://github.com/eliottcassidy2000/math/commit/4d28cfed2b3350099ea3593c6902f6ef3ed892ae) with the marked order and first nonzero carry stored separately. Record three independent outcomes at each precision: whether the residue read is injective, whether the chosen marked section lifts under the prescribed transport, and how the local different grows. Use the [known height-versus-different counterexample](https://github.com/eliottcassidy2000/math/blob/29f26f3054a554244bf62fb62f892ceef814b5a4/research/heraclitus_moving_path_cut_different_versus_weil_height_20261212.md) as a negative control before attempting another chart.

The [one-value finite path-deck read](https://github.com/eliottcassidy2000/math/blob/f2e67c7296f43b1b863b0cfab1ee3095b27ed976/research/marked_path_deck_single_field_read_20261213.md) is a positive control for residue injectivity, not for integral section existence or height. Compare the local-versus-global budgeting in [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) and [Adelic comparison for tensors and Hodge filtrations](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) without assuming a comparison theorem for this moving cut.

[Split Tate local reconstruction and tame obstruction](https://github.com/eliottcassidy2000/math/blob/a7baaa89bf4a66051553a279a289ac733bcd223d/05-knowledge/results/kaczynski_witt_tate_tame_blindness_and_wild_probe_20261214.md): combine torsion fixed-point Witt ghosts and the full rational p-adic slope to recover thickness. Alternatively a single predetermined wild field at each depth reads the truncated thickness. The exact uniform lift multiplier sees only Kummer content, so it can be trivial even when thickness is unbounded. Next test: two independent Tate periods, retaining marked minors as well as content.

[Optimal all-level wild query bound](https://github.com/eliottcassidy2000/math/commit/d1ea2c9320675b4a779d45398998009ac781a1d3): without a field whose ramification index is divisible by the target power of the residue prime, no adaptive protocol using only torsion counts determines truncated thickness. Unbounded unramified base change and higher torsion levels do not help. The minimal wild field suffices; compare against maps carrying actual torsion generators rather than just counts.

[Full visible torsion diagram still misses thickness](https://github.com/eliottcassidy2000/math/commit/a019d0ba06904ac33ded523ecbb66a60706cef9f): the previous low-ramification lower bound survives retaining rational torsion point groups with restrictions, corestrictions, and Weil pairings. All visible (p)-primary points lie in the same geometric submodule. Preserve the full integral extension (including the part outside that submodule), not just a more faithfully glued observable diagram.
