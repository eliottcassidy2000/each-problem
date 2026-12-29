# S276: sharp short-tile suppression in a fixed Hamilton-spine chart

Source: [archived S276](https://github.com/eliottcassidy2000/math/commit/0e25c1051e5359144fa9cb148aa242d7637db78b). All probabilities are for uniform labeled tournaments conditioned on the named Hamilton path 0→1→…→n−1. A tile is an unpinned arc e={i,j}, j−i≥2. A neutral flip means that T and T^e are isomorphic, not that their path counts merely agree.

## Theorem

Uniformly in i,j, for j−i≥3 the neutral probability is 2^{2−n}+O(n^4 2^{−2n}). For gap two, write k=i+1,j=i+2 and put
- L={0,…,n−1} minus {i,k,j,i−2,j+2} (ignore out-of-range entries);
- f_l = 2+1{l=i−1 or l=j+1}, l∈L.

Then
p_{i,i+2}= 2^{8−3n} Σ_{l∈L} 2^{f_l}+O(n²2^{−4n}).
In particular, uniformly across all short tile positions, p_{i,i+2}=(1024n+O(1))2^{−3n}. The archive's structural short-tile suppression is therefore exponentially strong; there is no hook-length law asserting that every distinct longer gap gives a distinct leading probability. These are physical tile probabilities, not equal-weight probabilities on the simple metagraph.

## Proof

A neutral witness is a permutation π with πT=T^e. On unordered pairs the permutation carries orientation signs. In each orbit, following the orientation around the orbit requires an even number of discrepancies when the signed orbit product is positive, and an odd number when it is negative. With exactly one discrepancy there must be exactly one negative orbit, containing e. The negative orbits are precisely the antipodal pair orbit in each even vertex cycle: endpoints eventually swap iff they belong to the same even cycle and are opposite. In particular π has exactly one even vertex cycle, and i,j are antipodes therein.

For π=(i j), the only constraints are equality of the i and j contacts to each exterior vertex. For gap≥3 each equality uses at most one pinned edge; the n−2 constraints are mutually independent and each costs a factor 1/2. For gap2 the middle k has opposite pinned contacts, so this witness is impossible.

Here is the general counting bound. If the moved support has size s, its c vertex cycles have c≤s/2. The s(n−s) edges to fixed vertices have c(n−s) pair orbits. Among the binom(s,2) internal pairs at most s/2 are fixed, and the others have orbit length at least 2. Thus the signed linear constraints on free orientations, before conditioning, have rank at least
R=(s−c)(n−s)+s(s−2)/4 ≥ s(2n−s−2)/4.
Inconsistent signs give probability zero. The only spine bits that can be involved are incident to moved sites, at most 2s of them; conditioning raises the bound by at most 2^{2s}. At most n^s permutations move s labels. Other witnesses than the transposition must have s≥4 because their unique even cycle makes them odd. The logarithm of n^s 2^{2s−s(2n−s−2)/4} is convex in s; its secant on [4,n] has slope at most −n/5 for large n, so the complete sum is O(n^4 2^{−2n}). This proves the long-gap statement.

## Short tiles: exact four-cycle union

The middle k must belong to the unique even vertex cycle. If k is fixed, all contacts of that cycle toward k are identical. If k belongs to an odd vertex cycle of length b, contacts between it and the even cycle of length a are constant on the gcd(a,b) cyclic pair orbits. As gcd(a,b) is odd and divides a/2, the antipodes i,j still have identical contacts to k. Both contradict the forced path i→k→j. In particular the even cycle has length at least four.

A support-four witness has cycle (i,k,j,l) or its inverse. Its adjacent-edge orbit must form i→k→j→l→i: the path already pins the first two adjacent edges, and e is in the other orbit. Its two antipodal orientations are unrestricted when we allow either permutation direction: the equality of their signs selects one of the two directions. Every outside vertex must have the same contact to all four sites. This is impossible exactly when l=i−2 or l=j+2, since a fixed vertex then lies between consecutive pinned contacts to two support sites and sees them with opposite directions. For every remaining l there is at most one pinned contact to each outside vertex and equality costs 2^{-3} independently of that pin. Inside, f_l pinned edges lie in the four adjacent-edge orbit, so fixing its remaining bits costs 2^{−(4−f_l)}. Multiply to get 2^{8+f_l−3n}. Furthermore these events are disjoint for distinct l: the l' of a different cycle is outside the first one and sees i,j identically, whereas its own cycle forces j→l'→i. Their probabilities therefore add exactly.

Every remaining witness has s≥6 and s−c≥5: its unique even cycle has length ≥4, others have odd lengths ≥3. Apply the previous rank bound. For fixed 6≤s≤23, the sum is O(n^{23}2^{−5n})=o(n²2^{−4n}); for s≥24 use R≥sn/4−s/2 and n^s≤2^{sn/24} for all sufficiently large n, making the remaining geometric sum o(n²2^{−4n}). This proves the theorem, including the uniform O(1) correction to the leading multiplicity (there are n−O(1) legal l and at most two carry f_l=3).

## Exact finite replay

For every n=4,…,7, every gap-two tile, and every one of 2^binom(n−1,2) pinned-spine words, the per-l counts equaled 2^{binom(n−1,2)+8+f_l−3n}; the unions equaled their sums. At order 7 there are five gap-two tiles; the four-cycle union counts are 64,80,64,80,64 out of 32768. Other witnesses in the theorem are bounded analytically; the finite union replay is not a full enumeration of all witness permutations.

Three prior lenses: [signed permutation displacement](https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8), [matched local cut profiles](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), and [finite invariant incomparability](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8). The two-apex converse separator in the contemporaneous Slack discussion likewise keeps named contacts rather than only aggregate counts.

Scope: not a statement about arbitrary unmarked arc rates, Chan–Pak, or the Hamilton path maximum.
