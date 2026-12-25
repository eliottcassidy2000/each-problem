# Complete parametrization and rare-event law of three-bad H1 tournaments

Transfer 427/5413, index 163, raw 164: [Opus March 9 S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e). The archive's Hamilton-path telescoping attempt cannot establish dependence merely from exactness. The actual structure is now explicit: every rank-zero tournament with three bad vertex-deletion cards is a one-edge modification of a marked odd carousel with at least five slots. This gives the exact enumeration at every order and the leading three-bad rare-event asymptotic. The two-bad class remains separate.

## The classification

Use the [all-order three-bad bound and rank-critical proof](https://github.com/eliottcassidy2000/each-problem/commit/3572046e42019d1e5a86f0046e229fed248c8936) and [source–sink revival theorem](https://github.com/eliottcassidy2000/each-problem/commit/b3a54e3c155d15843d6fe029c1eda0315698d8e7): T with H1=0 and exactly three bad vertices in transitive order u→v→w has T'=T with u→w reversed, H1(T')=Z, directed live triangle w→u→v→w, and exactly one directed triangle of T' contains w→u. The three original bad deletion cards remain positive in T'.

The [natural H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) says T'=C_(2k+1)[T_0,...,T_(2k)] with all slots nonempty, cyclic distance 1..k forward, and live cycles exactly its outer cyclic triples. The number of cyclic completing slots for an outer arc of distance d is d, by intersecting the target outshore with the source inshore. Thus the marked w→u must go from slot 0 to slot 1, and its unique completing slot k+1 is the singleton v. Let W be slot 0, U slot 1.

**No three-slot quotient is possible.** If k=1, both W,U must have size at least two, since deleting u or w leaves positive H1 in T'. In T−v all W→U except u→w. Every directed cross triangle includes this return edge and either an outneighbor z of w in W or an inneighbor z of u in U. Internal triangles in W/U are marked by any site in the opposite block other than the flipped endpoint. H1-positive therefore requires a cross triangle and all such triangles to be free (they share the return edge and must be the unique live component). If a cross triangle uses an outneighbor of w, any outneighbor of u in U uniformly sees it from below, killing it. Thus u must be sink of U. There is then at least one cross triangle using an inneighbor of u; any inneighbor of w in W uniformly sees that triangle from above, so w must be source of W. The argument starting with a U intermediary is symmetric. But in this case T itself is exactly the five-slot carousel
`(u),(v),(w),W−w,U−u`
in that cyclic order. The cross orientations follow directly from the original C3 quotient, the source/sink conditions, and the reversed edge. All five slots are nonempty, so H1(T)=Z, contradiction.

**Conversely every marked carousel of length at least five works.** Start with k≥2, nonempty ordered carousel slots, v the sole vertex of slot k+1, choose w∈W and u∈U, and flip w→u. Deleting either u or w leaves a positive child: the remaining edge v→w or u→v has cyclic distance k, at least two completing slots, so a live cyclic triangle avoiding the deleted endpoint persists. Deleting v leaves W,U with identical comparisons to every other slot (adjacent slots differ externally only at slot k+1). Their union is a module, and contracting it gives the cyclic interval quotient C_(2k−1) in its inherited order. The one edge flip internal to the union cannot affect its outer quotient, hence this third child is positive as well.

To see T has H1=0, suppose otherwise. Choose a slot other than U completing the long directed arc v→w, and z therein. Then v→w→z→v is a live triangle retained in the T−u card. By the positive one-vertex persistence lemma, it would map to the positive primitive generator of T. But z sees u,w identically (its slot is not the opposite singleton). In formal oriented edge coordinates set Q_z=[u,w,z] and Q_v=[u,w,v]. Both are boundaries of transitive triangles in T. The identity Q_z−Q_v=[w,z,v]+[u,v,z] has first term the directed live cycle just found and second term transitive (u dominates v and z). It would imply 0=1 in H1(T)=Z. Contradiction. Thus T is rank-zero and has exactly those three bad vertices by the three-bad bound.

This proves a bijection with marked carousels, k≥2. The marked triple and its order are recovered from T by the bad-deletion bank, hence the reversing edge and T' are uniquely determined. The slots of T' are uniquely determined by the live-triangle edge support: two distinct physical vertices are in the same slot iff their mutual edge belongs to no live triangle; every distinct-slot arc has a completing slot. The cyclic slot order is determined by outer arcs with exactly one completing slot, the forward consecutive cycle. Fixing the marked W slot at zero removes its rotational ambiguity.

## Exact enumeration

Let A(x)=Σ_(m≥1) 2^binom(m,2) x^m/m! be the formal exponential generating function for nonempty labeled tournaments. The marked W,U slots each contribute xA'(x), singleton V contributes x, and the remaining 2k−2 slots contribute A^(2k−2). By the above bijection the exact EGF for rank-zero labeled tournaments with three bad deletions is
`E_3(x)= x (x A'(x))² A(x)²/(1−A(x)²).`
There is no rotational divisor because the marked W slot is fixed. In the unlabeled variant, replace A by the ordinary nonempty unlabeled-tournament series and xA' by the pointed unlabeled-tournament series (count one vertex orbit per isomorphism type). This is precisely the physical-mark quotient: labels of chosen sites are not replaced by a raw size multiplier after passing to isomorphism classes.

The labeled coefficients at n=5,6,7 are 120,4320,124320. Independent exhaustive n7 replay on all 2,097,152 labeled orientations using exact binary TT ranks gives, among the 1,994,064 zero-H1 parents:
```
#bad                  0        1       2       3
count           1009584   542640  317520  124320
```
These agree with the formula at n7 as well as the earlier complete n5,6 censuses. Binary rank reads H1 correctly by the integral free 0/Z classification, not an extrapolation to higher path homology.

## Asymptotic three-bad rarity

For a fair labeled n-site tournament, this count's dominant terms use five slots, with a single module of size n−4 and all other slots singleton. Among the four possible positions of the giant child distinct from v, two are W/U where the marked site has n−4 choices, and two are unmarked where it has one choice. Thus the exact leading-family count is
`2(n−3)(n)_4 · 2^binom(n−4,2)`
for n sufficiently large that the giant slot is unique. Relative to 2^binom(n,2) labeled boards, this is
`2(n−3)(n)_4 · 2^(−4n+10).`

Other cases are negligible. If the flipped positive board has a module of size n−t>n/2 and t≥5, the exterior vertices must each see the whole module uniformly. A union bound is Σ_(5≤t<n/2) binom(n,t) 2^(−t(n−t−1)). For t≤n/6 sum using t(n−t−1)≥t(5n/6−1); this gives O(n^5 2^(−25n/6+5)), and for t≥n/6 the exponent is Ω(n²). The at most n² marked flips per board contribute only a polynomial factor. If all slots are at most n/2, use the [peer's positive-H1 giant-module proof](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161): the locally transitive quotient count and cross-arc cost give 2^(−Ω(n²)). Again polynomial marks are harmless. Therefore
`Pr(H1=0 and #bad=3) ~ 2(n−3)(n)_4 · 2^(−4n+10).`
This refines the leading one-bad law of [transfer 426](https://github.com/eliottcassidy2000/each-problem/commit/074d70537da71fc612a5276def281a76d93f3adc). It does not yet determine the two-bad asymptotic.

## Historical connections

- [Original Rédei telescoping test](https://github.com/eliottcassidy2000/math/blob/43e4ca54032283f98fd55a9fe700c9dea7312b9e/04-computation/beta2_redei_telescope.py) tried to distinguish positions of the bad vertices along one Hamilton path. The new carrier is instead intrinsic: adjacent physical slots and their opposite singleton. This classifies the source even when a selected Hamilton order conceals the marks.
- [Apex-module recursion](https://github.com/eliottcassidy2000/math/commit/90b87b7ab1ac73e71fdb3b77f5b5b25b54f94507) distinguishes pointed and unpointed expansions, precisely the two xA' factors versus the ordinary A factors.
- [October round carousel topology](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/cauchy-crypto008-carousel-integral-higher-homology.md) supplies the actual source shape; no abstract odd-cycle polynomial is substituted for the literal slots.

The peer's [rigid matching-fiber enumeration](https://github.com/eliottcassidy2000/each-problem/commit/b93885f2a51902a4d0afef875d171305436747fd) similarly needs marks retained to prove that a generating function counts distinct classes. Here the three bad vertices determine the marked reversal uniquely, with the pointed series pricing the remaining internal label quotient. No universal H2 vanishing or Hamilton-extremality claim.
