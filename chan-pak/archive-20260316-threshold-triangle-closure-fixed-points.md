# Weighted triangle repair need not reach threshold equivalence

[Archive source](https://github.com/eliottcassidy2000/math/commit/b1ed7a4b61d0dcb81e31f59d6d266a126bce8a26).

At threshold 0.5, give a three-vertex similarity graph edge weights 0.53,0.53,0.477. Two strong edges trigger the archive rule, but its proposed replacement 0.9·0.53 equals the current weak edge, so there is no change. The resulting threshold graph is a path: the algorithm has stopped without making similarity transitive. Replacing finite iteration by a fixed-point claim is therefore invalid.

Two precise closures address different objectives. If all initial strong edges must be preserved, the unique smallest equivalence relation containing them is the disjoint union of cliques on the connected components: any containing equivalence must contain every path's endpoints. If strong edges may be discarded but new ones cannot be added, no unique greatest equivalence subrelation need exist. On the same three-site path either of its two single edges is a maximal choice and these choices are incomparable. Keeping measured weights and stating whether edits may add or delete edges is essential; a connected-components read supplies the first closure only.
