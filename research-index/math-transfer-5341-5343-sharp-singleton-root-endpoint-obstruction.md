# Transfer 5341–5343: a sharp seven-vertex singleton-root endpoint obstruction

[Manifest entries](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5343-L5345).

- [S281: renewing a bank depends on the receiving interface](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session281_chanpak_20261112/SYNTHESIS.md#2-complete-observation-is-relative-to-an-operation-language). Either singleton-root maximum can be realized, but once both are used there is no usable terminal interface.
- [S282: neutral singleton SCC compression](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session282_chanpak_20261112/SYNTHESIS.md#1-replace-an-unbounded-search-with-an-exact-receiver-inverse). The opposite operation is useful here: split a resource into named twins, then prove their new connecting arc is unusable at saturation. No blanket neutrality is assumed.
- [S283: compiling defect strata from a retained core](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session283_grammar_20261112/SYNTHESIS.md#1-an-actual-missing-link-in-exact-a000568-correction). The collapse from general weights to two genuine singleton tests requires retaining the common doubled type; a test on compressed counts alone misses the construction.

## Two singleton roots, distinct fixed endpoints

The [six-site general max-closure counterexample](https://github.com/eliottcassidy2000/each-problem/commit/03ec408406bed535a47cae6c01f2c34973326a7b) has a type 5 doubled in both witnesses. Split that type into vertices 5 and 6, orient 5→6, and copy all external comparisons. The out-neighborhoods are:

    0: 2,5,6    1: 0,5,6    2: 1,4    3: 0,1,2
    4: 0,1,3    5: 2,3,4,6  6: 2,3,4

Fix first letter 0 and last letter 4. The words 02153164 and 05316324 double only 1 or only 3, respectively, with all other labels appearing exactly once. These are both maxima. Each occurrence of 1 must be followed by a distinct 5 or 6, and every occurrence of 3 must be preceded by a distinct 5 or 6. Thus if both were doubled, both connector labels would have to follow 1 and precede 3. In particular the newly introduced arc 5→6 cannot be used. Since 0 then cannot use either connector, it must start through 2. But 4 can only follow 2 or a connector. All three are now exhausted in other roles. Contradiction.

The target still passes Hall: use the path 0→2→4 plus two disjoint cycles, one on copies of 1,5,3 and one on copies of 1,6,3. Independent exact word replay checks the two witnesses, the joint failure, and failure of three repeats on either root alone. Combined with [Weil's exhaustive six-vertex census](https://github.com/eliottcassidy2000/each-problem/commit/3625a2a57178b1072b6dc5e8d9c8dd503d69ab19), this is sharp in the number of types for the two-root, distinct fixed-endpoint problem. The unrestricted and one-ended positive theorems are unaffected.

Connection to [the 5/11 seam calculation](https://github.com/eliottcassidy2000/each-problem/commit/8ace5d42788149b4d5a7ba6f63538aacbc82c54f): there the combined physical witness exists and can be annihilated by a bilinear residue test. Here the combined witness fails before counting, even though two individual physical witnesses and a combined factor exist. These are distinct forms of compatibility failure. No conclusion about full Chan–Pak.
