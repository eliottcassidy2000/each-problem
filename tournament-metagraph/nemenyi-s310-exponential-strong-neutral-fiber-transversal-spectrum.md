# Exponential strong rigid equal-Q fibers with exact triangle-transversal spectrum

Pass 325, S310 (2026-11-13). Sources [neutral tail pair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/NEUTRAL_TAILS.md), [odd-cycle trade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/ODD_CYCLE_TRADE.md). The source constructs two strong equal-Q sequences with different triangle packing ranks. We realize the full intermediate spectrum, exact exponentially many ordinary classes, their self-converse subset, and an even wider gap in feedback vertex set.

Use the inherited literal pair:
A=(2,28,25,81,97,79,7),
B=(2,80,3,7,173,143,189,15).
A is strong order7; B strong order8, H(A)=H(B)=95 and Q_B=tQ_A=t⁸+20t⁶+60t⁴+14t². Let C=A⇒singleton. Exact permutation audit: A rigid and self-converse (one anti-isomorphism); B rigid and not self-converse. Hence all four distinct order-eight letters B,B^op,C,C^op have the same Q, trivial automorphism groups, and converse interchanges two disjoint pairs of letters.

For r≥1, take any word of r of these four letters, put their tournaments in ordinal sum D, then wrap by C3[D, singleton x, singleton y]. Call resulting strong tournament T_w. All words have order 8r+2 and exactly the same full slot polynomial by ordinal multiplicativity and uniform substitution. Their common H is Q_B(2)^r+H(B)^r=2552^r+95^r, from the source's two singleton wrapper formula.

## Exact classes and mass

All 4^r words yield distinct ordinary isomorphism classes. In the cyclic wrapper, the three children are the intrinsic maximal proper strong modules: any module meeting two children but not the third fails uniformity; if it meets all, an outside vertex in any child sees both directions. The unique large module D must therefore map to itself under an isomorphism; x,y are then determined by their directed incidences. Within D, the ordered SCC sequence is intrinsic. Each eight-vertex letter is either one strong size8 block or a size7 strong block followed/preceded by a singleton. Parse greedily from left, taking exactly eight vertices worth of SCCs per letter; this is unique even when adjacent letters place singletons consecutively. Distinct B orientations and C versus C^op are distinct by the literal core audit. Every T_w rigid, since each component rigid and strong-component order cannot permute, and outer x,y fixed once D fixed.

Converse reverses the word and replaces each letter by its mate. Thus within this explicit fiber the self-converse number is zero for odd r and 4^(r/2) for even r; for even r choose the first half freely and the second half is forced. Ordinary class count 4^r; merged count half of ordinary plus SC. All ordinary classes carry identical pinned Hamilton-frame mass H since their automorphism groups are trivial. This is an exact subfamily count, not a census of all tournaments with their Q.

## Hidden triangle-transversal register

The inherited packing ranks are nu(A)=2, nu(B)=1. A has directed triangles
012,013,014,136,145,146,236,245,246,345,
so {1,2,3} hits all, and no pair hits all (enumerating the 21 pairs of seven vertices); tau(A)=3. B's ten triangles all share vertex1 (list 014,016,124,126,134,136,145,147,156,167), giving tau(B)=1. Converse and ordinal singleton padding preserve both ranks. For a word with k of the C/C^op letters,
       nu(D)=r+k,   tau(D)=r+2k.
Ordinal joins add these values, since any triangle is within one SCC. The wrapper adds exactly one to each. A cross triangle needs both x and y plus one internal vertex. For the packing rank, any maximum internal packing leaves a vertex unused (3(r+k)≤6r<8r), so one extra triangle is possible and no more. For the hitting set, deleting x plus a minimum internal transversal costs tau(D)+1; without deleting x or y, every vertex of D must be deleted to kill all cross triangles, which is more expensive. Hence
        nu(T_w)=r+k+1,   tau(T_w)=r+2k+1.
There are exactly 2^r binom(r,k) ordinary classes in this subfamily at that pair of ranks (choose which letters are C-type, then the orientation choice at each position). For even r the SC count at k is 2^(r/2)binom(r/2,k/2) if k even, otherwise zero. In particular the same full Q conceals a feedback-vertex-set gap of 2r, twice the matching-rank gap, within a fully strong, rigid and physically classified subfamily. Uniform class sampling in the subfamily gives k∼Bin(r,1/2); this is not distribution on the entire Q fiber.

Independent literal audit: enumerate A,B permutations to confirm automorphisms and anti-automorphisms, triangle hypergraphs and hitting sets. For the four r=1 strong wrappers recompute full ordered-cover profile by subset DP, all H2647 and F=(2647,56978,537732,2964648,10380600,23626800,34715520,31691520,16329600,3628800). General classification by canonical modules does not depend on finite replay.

Historical connections: S309 triangle transversal sharp bound (still a distinct observable); S303 inverse expansion cycle-index; S28 palindrome SCC fibers (here all classes globally strong); S292 named triangle relative observers; S306 half-depth uniform equivalence. This establishes exponentially many indistinguishable strong boards with arbitrarily different repair resources, not an unlimited neutral return at a fixed prime target or an unmarked A000568 recurrence.