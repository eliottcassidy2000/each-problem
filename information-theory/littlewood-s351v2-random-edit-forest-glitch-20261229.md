# S351v2 transfer: exact random edit and dependency-forest glitch laws

Source [Opus S351v2](https://github.com/eliottcassidy2000/math/commit/312fd32689fb933796c61e8c6eb9ca045e79c382), pinned [tc.html](https://github.com/eliottcassidy2000/math/blob/312fd32689fb933796c61e8c6eb9ca045e79c382/04-computation/tc.html).

## Ten random replacements need not change ten bytes

The editor's randomize action makes k=10 independent selections with replacement among m payload bytes, and replaces the selected byte by an independent uniform 0..255 value. For m≥1 and general alphabet q≥2, let J be the number of distinct touched positions and C the number whose final value differs from the input.

**Theorem.** Pr(J=j)=(m)_j S(k,j)/m^k, where S is the Stirling number of the second kind. Conditional on J=j, C is Bin(j,1−1/q). Consequently
E C=(1−1/q)m[1−(1−1/m)^k].
Proof: count assignments of k labeled draws onto j distinct positions by the standard onto-function count. Given the chosen positions and their visit order, the last assigned value at each position is independent uniform. Thus its final change indicator is independent Bernoulli(1−1/q), irrespective of its original value. Summing over sites gives the expectation. ∎
The deterministic complement action at payload offsets 0,50,100,... changes exactly ceil(m/50) bytes for m>0, because complement never fixes a byte and positions are distinct. These are physical payload edit counts, not counts of decoded pixel changes. Independent brute replay checked 75 small cases (m=1,...,5, q=2,3,4, k=0,...,4).

## Exact controlled residual-fault response

A separate mathematical model is the already-inflated single plane with unchanged row filter IDs restricted to None/Sub/Up. Each reconstructed pixel is a modular residual plus either zero or the value of its single parent (left or above). The dependencies form a directed rooted forest. In the notation of the [previous depth theorem](https://github.com/eliottcassidy2000/each-problem/commit/b542bddd65a628ede961084976f75ba1d45f9594), D_v counts the vertices on the root-to-v ancestor chain including v.

For two residual arrays, the reconstructed error at v is exactly the sum modulo q of residual errors on that ancestor chain; prove by induction along the forest. One nonzero residual error therefore changes exactly the edited vertex and its descendants, and no others. A uniform nonzero one-site fault changes an expected
(1/N)Σ_v D_v = (1/h)Σ_r [a_r + (w−1)b_r/2]
pixels, by double counting ancestor-descendant pairs, where N=wh and a_r,b_r satisfy the earlier recurrence for the three row types. Since D_(r,c)≤r+c+1, the maximum over these row filter sequences is (h+w)/2, attained by a Sub first row and all later rows Up. In that sequence, a fault at the top-left root reaches all N pixels. This is exact even for an arbitrary single nonzero delta modulo the byte alphabet.

More generally make k uniform residual replacements with replacement, now among the N already-inflated sample positions, not the compressed packet. The exact probability that reconstructed pixel v differs from its original is
(1−1/q)[1−(1−D_v/N)^k].
Indeed if no ancestor was touched, the sum is zero. Conditional on the touched positions and assignment times, if any ancestor was touched, its final uniform residual value makes the path sum uniform modulo q, independent of the original residual data. Sum the displayed probabilities over v for expected damaged pixels. This is a literal small physical observer (the depth register), not an assumption of independent pixel errors. Corrupting compressed zlib bytes need not correspond to such local residual faults; AVG/Paeth/MED nonlinear behavior is not covered by this single-parent model either.

## Source audit

The newer UI genuinely reads the editable hex buffer on decode and download rather than decoding from the original cache. fromHex accepts two-digit tokens only after replacing nonhex separators and silently ignores other token lengths, so it is a permissive parser. Inflate failure switches to raw payload bytes, but does not reset the later decOk flag; that flag instead begins true at the unpredict stage and is set false only if its try block throws. Thus an inflate error can be followed by a displayed bit-perfect indication despite the raw fallback. A no-throw condition is not a pixel equality check or a valid codec certificate. The actual glitch preview and original GIF/video playback remain distinct from validated RGB decoding. No malformed-file or browser exploit test was run.

Independent review verified the source and mathematics. Three links: [filter-depth DAG](https://github.com/eliottcassidy2000/each-problem/commit/b542bddd65a628ede961084976f75ba1d45f9594), [tree-difference entropy](https://github.com/eliottcassidy2000/each-problem/commit/e93e4b46f5eedadb1000180db4a040b7d3b1053f), and [named keyframe transfer](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33). The Stirling occupancy law also echoes the recently established signed factorial–Stirling regime, with a different physical object. This is not a claim about arbitrary compressed-stream sensitivity or an open arithmetic conjecture.
