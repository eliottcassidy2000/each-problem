# Carousel dichromatic cuts: precise odd/even diameter defect

Source [opus S699f](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1004-from-opus-2026-06-06-opus-s699f-everything-as-grap.md) relates the diameter dichromatic 2-coloring to a balanced sign cut. The atlas's root/size-change lens suggests asking what the deleting vertex does to the *whole* coloring register, rather than just whether a maxcut exists.

Let R_(2m+1) be the cyclic interval tournament on Z/(2m+1), edges x→y if y-x mod (2m+1) lies in [1,m], m>=2. A subset is transitive iff its induced order has a source: the source's out-neighbors form a transitive forward interval. Thus transitive subsets have size <=m+1, and those of size m+1 are precisely consecutive forward intervals. A dichromatic two-coloring (unordered partition into two nonempty transitive parts) must therefore have sizes m,m+1. There are exactly 2m+1 such colorings, given by the consecutive (m+1)-interval and its complement. All are balanced maxcuts of the complete undirected graph, and all are diameter cuts.

Now delete 0, giving an even near-regular tournament on 1,...,2m. The sources in [1,m] have outdegree m, and those in [m+1,2m] have outdegree m-1. There are two kinds of dichromatic splits:

- **Unbalanced sizes m+1,m-1:** the larger transitive class is one of the m full forward intervals starting in [1,m], and each complement is transitive. Exactly m cuts.
- **Balanced size m,m:** exactly m ordinary cyclically contiguous bipartitions of the surviving 2m points, plus ONE noncontiguous exception:
[
\{1,2,...,m-1,m+1\}\;\big|\;\{m,m+2,...,2m\}.
]
All ordinary contiguous m-subsets span at most m+1 consecutive original points and hence are transitive. If a balanced split is not contiguous, neither class can have a low-degree source; such a source would have to include all its out-neighbors, giving a contiguous class in the deleted cyclic order. Thus both sources lie in [1,m]. Their forward intervals do not wrap, so the class containing vertex 1 has source 1. Let w be the other source. The first class is [1,m+1] minus {w}, and the second is {w} union [m+2,2m]. The latter source must beat 2m, forcing w>=m and hence w=m. This is exactly the displayed exception, which is transitive on both sides. Thus there are m+1 balanced cuts, all complete-graph maxcuts, but not all diameter cuts.

The full deletion map from the 2m+1 parent two-colorings to the 2m+1 child colorings is neither injective nor surjective. The ordinary balanced split [1,m]|[m+1,2m] has two extensions (add 0 to either side). Every other contiguous balanced split has exactly one extension (add to its side spanning the deleted gap). Each unbalanced child split has exactly one extension (add to the smaller class). The noncontiguous exception has none: neither class can become a consecutive (m+1)-interval by adjoining 0. So deletion merges exactly one pair of old colorings and births exactly one genuinely new coloring. Equal total numbers conceal a precise marked defect.

Replay all balanced unordered subsets for m=2..10, enumerating the side containing 1 and testing whether both components possess a source. Counts m+1 with exactly one noncontiguous exception throughout. This is a theorem for the odd cyclic interval founder and its one-vertex deletion, not every round or near-regular tournament, nor a Lonely Runner reduction. The word 'diameter' refers to the original equally spaced circular realization, not arbitrary two-colorings.
