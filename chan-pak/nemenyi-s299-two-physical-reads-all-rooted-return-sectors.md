# Two types of physical clone reads recover every named rooted return sector

Pass 317, S299 (2026-11-13). Source [two holes and local substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). The source has exact two-slot cycle census, matching support, and uniform-substitution coefficients. Here we close the entire named-subset hierarchy via a rooted squarefree resolvent, with a purely integral inverse from two kinds of actual tournament count.

Fix a root v of T and write X=V(T)\{v}. Work in the squarefree ring Z[x_i:i∈X]/(x_i²), whose product is disjoint subset convolution. Let A_k(S) count legal spanning words on S⊆X with exactly k root slots, no two consecutive, as in S299 (root slots indistinguishable but their positions ordered). Let A_k(x)=sum_S A_k(S)x_S. Define L(S) as Hamilton paths on S ending in an in-neighbor of v, R(S) those starting at an out-neighbor of v, both 1 when empty. Let C(S) count directed spanning cycles of T[S∪{v}] rooted at v; C(empty)=0. Cycles of length under3 absent. Use corresponding squarefree polynomials L,R,C.

Every word yields a unique prefix, k−1 internally disjoint excursions from v back to v, and suffix. Each excursion is exactly a rooted cyclic word on its own nonempty vertex set. No adjacency between distinct excursions is traversed. Conversely any ordered disjoint assignment counted by L C^(k−1) R glues to one legal word. Hence
       A_k = L R C^(k−1) = A_1 C^(k−1),
       sum_{k≥1} A_k z^(k−1) = A_1/(1−zC).
This is a full named subset identity in a finite nilpotent ring, not identification of a scalar outer count with a cycle polynomial.

Now A_1(S)=H(T[S∪{v}]), and A_2(S)=(H(T[S∪{v}][v←TT_2])−A_1(S))/2 exactly by S299's substitution formula. These are actual labelled tournament counts, one before and one after doubling the named root by a transitive pair, on each induced subset. Since A_1(empty)=1, A_1 is a unit with inverse sum_{j=0}^{|X|} (1−A_1)^j. Thus:
       C=A_2/A_1,    A_k=A_2^(k−1)/A_1^(k−2)  (k≥2).
No independently retained start/end bank is needed for this **uniform-substitution** task: A_1 already contains their product. This recovers all named rooted cycle counts and all higher run sectors from these two families. Integer inverse is exact; for arithmetic mod2^s the two-clone subtraction must be read mod2^(s+1) before division by2. Odd moduli need no extra digit. It does not recover the two individual endpoint polynomials L,R, nor future selective attachments.

## Sharpened physical lower envelope and maximum support

Coefficient of C^r equals r! times the number of unordered collections of r directed cycles through v, internally disjoint and with union equal the specified subset, with individual distinct cycle orders counted. Therefore
A_(r+1)(X) = r! sum_{petal packs P} A_1(X\union(P)).
This strengthens S299's short-edge matching envelope by retaining *all* directed petal lengths and exact complement weights. In particular it dominates r! times the number of internally disjoint r-petal packs (all complement tournaments have a Hamilton path). In a nontrivial SCC this formula gives the S299 factor of external components automatically if those components are fixed.

The largest r with C^r nonzero is exactly the out-to-in matching number from the source: every petal supplies a distinct crossing from out-neighbors to in-neighbors, and each matching supplies a petal of length3. Positivity ensures no loss when multiplying by A_1. Thus the exact same two-type read bank recovers the highest true clone mode, all smaller mode coefficients, and literal odd-cycle return support. For C3 substitution versus TT3 only A_1 distinguishes the internal modules (source identity); nevertheless two-root-return observations of the *exterior* contain the complete uniform higher-slot register. The distinction between the complete named bank and a pair of full-board numbers is essential.

Replay: all labelled n=3..5 orientations with root0 and 1,000 seeded boards n6..8, 2,096 total. Direct DP on (used subset, root-slot count, last vertex), forbidding consecutive root slots, computed every A_k up to 1+floor((n−1)/2). Independently compute C by restricted-start/restricted-end Held–Karp DP on X, then multiply A_1 by C in squarefree subset convolution. 246,496 higher-sector coefficient comparisons over 91,552 subset locations; all passed. No interpolated clone values or scalar fits used.

History: S299 matching lower envelope; S291 squarefree marked endpoint elimination; S293 excursion-factorial context ideal; S295 actual selective tariff; S296 phase-card reconstruction; S277 skew resolvent rational inverse. Completeness of the Chan–Pak spectrum remains open; this gives an exact uniform observer compiler, not a universal physical inverse for new roots.