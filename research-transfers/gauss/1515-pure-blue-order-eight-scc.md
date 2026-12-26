# Transfer 1515 — Pure-blue count at order eight and SCC factor law

Source: https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514 (Opus April3 S27). The archived n=8 zero is suspect due to incompatible tile ordering. Use the literal path-order reflection with no external tile map.

Let the base path 0→1→…→n−1 be fixed; a bit for each lex ordered nonconsecutive pair (i,j) records a backwards arc j→i. Reflection sends pair (i,j) to (n−1−j,n−1−i). A tiling is blue precisely when fixed by this involution. For a tournament class all tilings are exactly the edge masks obtained by reading its directed Hamilton paths in path order; identical masks correspond to an automorphism, hence H/|Aut| distinct masks. A pure-blue class is one where all those masks are fixed.

Exact replay: for each n generate all fixed masks by choosing a bit independently on each reflected orbit. Skip if already assigned. Construct adjacency, enumerate all directed Hamilton paths by DFS on unused vertices, convert each path to a lex ordered mask with the same pair rule, deduplicate. Mark every fixed mask produced by this class visited. Every class containing a fixed mask appears once; pure iff the whole deduplicated mask set is fixed. This is complete without enumerating nonblue classes. Results (n,fixed masks, classes meeting fixed set,pure count):
    3,2,2,2
    4,4,2,1
    5,16,8,3
    6,64,12,2
    7,512,88,4
    8,4096,176,3
At n8 the three representative masks (in the zero-based lex nonconsecutive indexing above) are 0 (H=1, unique mask), 1048577 (H=9, unique mask), 262208 (H=9, unique mask). All 4096 fixed masks visited; 61,480 Hamilton paths enumerated in the 176 representatives. These are respectively all singleton SCCs, two C3 SCCs separated by singleton pair, and two C3 SCCs surrounding singleton pair (the exact order can alternatively be recovered from the masks). The corrected sequence through8 is 2,1,3,2,4,3.

General structural result: let SCCs ordered from source to sink be B1,…,Br. Every Hamilton path concatenates independent Hamilton paths in the SCCs. Reflection reverses the SCC list and converses each component's path-order mask. Therefore purity is equivalent to: paired SCCs have singleton tiling fibers, each is converse-isomorphic to its partner; if r is odd, the central SCC is pure-blue. Necessity by independent choice of one partner's path, sufficiency by concatenating. Let A(z)=sum z^|B| over strong classes with singleton tiling fibers (including K1), P(z) over strong pure-blue classes. Every nonempty pure-blue tournament has series
    (1+P(z))/(1−A(z²)) − 1.
Each paired SCC choice is arbitrary singleton-fiber B, with its converse forced across the center. In particular restricting A to K1 and C3 and the central choice likewise yields the lower bound coefficients of (1+z+z³)/(1−z²−z⁶)−1. This gives infinitely many pure-blue classes and a Fibonacci-like recurrence along even sizes. It does not assume those are all possible singleton-fiber strong classes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/50658c542624ff5ef41867cfcfffae142da3f807 — fixed anchor survives drift.
- https://github.com/eliottcassidy2000/math/commit/fd902d639b0cc43bb9fb01847075f9a67bc7e535 — switch divisibility as per-mark check.
- https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65 — pointwise subset lemma.
Here the class is determined by actual path-order masks, not a numerical score or a floating choice of grid coordinates.
