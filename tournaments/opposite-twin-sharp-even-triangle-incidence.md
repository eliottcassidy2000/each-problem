# An opposite twin attains the sharp even triangle-incidence bound

Let c(e) count directed triangles containing arc e. The [even-order upper bound](https://github.com/eliottcassidy2000/each-problem/commit/df761e6c6e1066d7cead74aaa64e1989a1355a46) says every tournament of order 4k has min_e c(e)≤k−1. This bound is attained whenever there is a doubly regular tournament of order 4k−1. The construction leaves every old arc unchanged. By [Reid–Brown](https://doi.org/10.1016/0097-3165(72)90098-2), the premise is equivalent to existence of a skew Hadamard matrix of order 4k; it holds, in particular, for the Paley orders 4k−1 that are prime powers. No assumption of existence at every order is made.

Start with a doubly regular tournament T of order 4k−1, and pick a vertex a. Put U=N⁺(a), W=N⁻(a); both sizes are 2k−1. Add a vertex x with

    a → x,    U → x,    x → W.

Thus x sees the old vertices other than a opposite to a. This makes a nearly regular tournament: a and U have outdegree 2k, x and W have outdegree 2k−1.

## Triangle counts

In the old doubly regular tournament every ordered pair has k−1 common outneighbors and k−1 common inneighbors, and every arc belongs to k directed triangles. These identities also follow by splitting the 4k−3 third vertices of an arc into the four contact classes using regularity.

- For u in U, the arc u→x returns in two steps through precisely the vertices w in W with w→u. They are the common inneighbors of a and u, so its triangle count is k−1.
- For w in W, the arc x→w returns through a and through the common outneighbors of a and w, giving 1+(k−1)=k.
- The arc a→x returns via all of W, giving 2k−1.
- All old arcs retain the k old witnesses. Those that gain a triangle are precisely w→a and w→u with w in W and u in U. For each w the latter arcs number k−1 by the same common-outneighbor argument.

In particular the minimum is exactly k−1, attained at the 2k−1 arcs from U to x. A complete histogram, with multiplicities added when entries coincide at small k, is:

| Count | Multiplicity |
|---:|---:|
| k−1 | 2k−1 |
| k | (2k−1)(3k) |
| k+1 | k(2k−1) |
| 2k−1 | 1 |

Direct modular construction of the Paley tournaments and triangle enumeration at old orders 3, 7, 11, 19, 23, 31, 43, and 47 verified this table. This proves sharpness on an infinite family of even orders, not the existence of an extremizer for every k or a classification of extremizers. In terms of reverse two-step reachability under vertex deletion, an arc's entire return set is precisely its list of third triangle vertices.

Archive connections: [score-balancing equality](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/tournament-odd-score-balancing-gap-equality-and-stability.md) uses equal-size shores but leaves an interface free; [Moore exterior diameter](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/littlewood_moore_exterior_diameter_double_shell_20261212.md) indexes literal intermediates to analyze a deletion; [append-only Ferrers envelope](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/tournament-append-only-ferrers-majorization-score-envelope.md) separates fixing old arcs from meeting a score target. Here an opposite attachment simultaneously fixes the old arcs and controls each new return count.
