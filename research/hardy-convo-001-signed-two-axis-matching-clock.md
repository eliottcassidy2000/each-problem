# C001: signed two-axis transport, temporal return and a marked separation obstruction

Source: owner-supplied conversation, lines 1–500 read completely, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The mathematical question is whether the privileged separation of three in eight ordered levels can be derived from the two interleaved coupling axes and an eight-period clock, rather than imposed. The following finite algebra is a test of that geometry, not a statement about psychology, social groups, or the actual Bott periodicity theorem.

## Open versus closed eight-site carrier

Label sites 0,...,7. Keep edges (i,i+3), i=0,...,4. Assign even-start edges to matching A, odd-start edges to B. Interpret a matching as the permutation involution exchanging its endpoints and fixing unused sites. The union has three path components of sizes 3,3,2. The product of two alternately colored matching involutions on an alternating path of length k vertices is one k-cycle: starting at one end, the product traverses every other site toward the opposite end then the remaining sites back. Consequently AB on this open eight-site graph has cycle type (3,3,2) and order 6, not 8. Its actual ordinary order cannot be made 8 by choosing signs on the edges, because an alternating signed open forest with unmatched vertices fixed positively is gauge-equivalent to all-positive edges (switch signs successively along each tree).

Now close the carrier modulo 8, retaining the edges i->i+3 mod 8 and splitting them by start parity. This gives an eight-cycle with two perfect matchings. Without signs, AB has two 4-cycles and order 4. If each edge carries a sign and a matching acts as the symmetric signed exchange, then A²=B²=I. The product's two cycle blocks both traverse the entire eight-edge cycle over four applications. Let eta be the product of all eight edge signs. Then

(AB)^4=eta I, det(xI−AB)=(x^4−eta)^2.

Thus eta=+1 gives order 4; eta=−1 gives exact order 8 and spectrum the odd eighth roots, each twice. Individually A,B are orthogonal signed involutions with the same spectrum, regardless of eta; AB reads the extra seam. Under diagonal vertex sign changes, the only invariant of these edge labels is eta: use a spanning tree of the cycle to normalize seven signs, leaving the last as their original product. A single bit therefore captures the entire extra closed-seam register. This constructs a genuine finite monodromy of order eight but does not identify it with real K-theory.

## All even orders and odd separation

Let n be even and s odd with 0<s<n/2. On Z/n use i->i+s, alternating matching colors by i parity as above. Put g=gcd(n,s), m=n/(2g). There are g disjoint alternating cycles of length 2m, distinguished by i mod g. The sign product eta_j on component j is invariant under vertex gauge and the g signs classify it completely by the tree normalization. On that component AB has two permutation cycles of length m; the signed product after m steps traverses every edge once, giving eta_j. Therefore the exact all-order determinant and period are

det(xI−AB)=product_{j=0}^{g−1}(x^m−eta_j)^2,
ord(AB)=m if all eta_j=+1, else 2m.

Each exact component sign is recovered by one named diagonal read of (AB)^m; the unmarked determinant retains only their multisets. The g bits are independent (flip one edge in each cycle), so any lossless marked flux read requires at least g bits and one read per component achieves it. Exhaustive signed-edge replay for every even n=4,...,12 and eligible odd s<n/2: 14,928 boards, 172,480 named starting-site transport checks, all agreed.

## Why the special distance is not determined by the clock alone

For n=8, multiplication by 3 mod 8 sends the step-1 clock to the step-3 clock, preserves start parity and the root 0, and carries the edge sign labels if present. Even with a marked origin, both two-axis transports therefore have the same abstract structure and all corresponding spectral laws. More generally any odd unit step is conjugate to step 1 by a parity-preserving multiplication. In contrast a separate marked *ordinary temporal successor* i->i+1 breaks that equivalence: an isomorphism preserving this directed successor and root must be the identity. A rotation without a root also preserves the step. The distinction of distance three must use relative placement with respect to a separate time register, not merely an unmarked periodicity or orthogonality analogy.

The union of the two **unsigned** relation graphs step ±1 and ±3 at n=8 is K_{4,4}: all odd differences are covered. Thus there are two Hamilton cycles decomposing a single complete bipartite graph; treating that union as an unmarked graph erases their separate ownership. With the ordinary successor marked, the complementary Hamilton cycle is exactly distance three. This provides one minimal finite construction of a distinct three-step relation but not a derivation of its empirical strength.

Archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [literal boundary-owner repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42519-L42530), [binary cut/cycle charts at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [peer's signed curvature seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798469689942999) similarly distinguishes edge support from its potential/gauge class. Our single cycle flux is a global one-bit invariant which disappears on the open forest, rather than a triangle-curvature count. A possible next problem is comparing the signed products on the two named cycles of K_{4,4} with shared vertex gauge, retaining the physical edge signs and a common frame. No topological Bott-period proof or unrestricted open-conjecture claim follows.
