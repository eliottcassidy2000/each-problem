# Exact dyadic Sylow boundary and degree decoder for even-graph endpoint transfer

Historical source: [Codex 2026-05-29 S1, THM-266 and HYP-1706](https://github.com/eliottcassidy2000/math/commit/31475ea560b15d48c452a7c988f0869574a242a8). The endpoint transfer of the fixed-path tiling cube to unlabeled even-degree graphs has column sums equal to the labeled orbit sizes of the child classes. Its row XOR over GF(2) is therefore the odd-orbit indicator. The source explicitly asks for a Sylow-2 explanation. Here “even graph” means every vertex has even degree, as in the source, not any different parity convention for graphs.

## Theorem 1: the complete odd-orbit boundary

Write n = Σ_{a in S} 2^a for the distinct binary blocks, b=|S|, and S_+=S excluding 0. Then the exact number of odd labeled-orbit even-graph classes on n vertices is

  2^{ Σ_{a in S_+} (a−1) + binom(b,2) }.

In fact the edge-count generating polynomial of this whole XOR boundary is

  Π_{a in S_+} Π_{j=2}^a (1+z^{2^{a+j−2}})
  × Π_{a<b, a,b in S_+} (1+z^{2^{a+b}})
  × Π_{a in S_+; 0 in S} (1+z^{3·2^{a−1}}).

All products are over independent bits of the canonical Sylow chart; thus this is a counting formula, including multiplicities when different classes have the same edge count.

### Proof

Let P be a Sylow 2-subgroup of S_n, obtained by acting independently as automorphisms of a full rooted binary tree on each block of size 2^a. Its order has 2-adic exponent Σ(2^a−1)=n−b, exactly v_2(n!) by Legendre's formula.

P is self-normalizing. Any normalizer must preserve its point-orbits, whose sizes (the binary blocks) are all distinct. On a block of size 2^a, the only transpositions belonging to P are the bottom sibling swaps. The normalizer permutes these transpositions by conjugation, hence preserves the bottom matching. Its induced action on the pairs normalizes the Sylow group on 2^{a−1} pairs, so by induction its image belongs to that Sylow group. The kernel is precisely contained in the independent bottom swaps, already included in P. For a=0,1 the claim is immediate. This proves N_{S_n}(P)=P.

For any graph X with stabilizer H, its labeled orbit has odd size iff H contains a Sylow 2-group, equivalently iff the orbit meets Fix(P). Moreover it meets Fix(P) in exactly one labeled graph. For if X and gX both are P-fixed, g^{-1}Pg and P are Sylow subgroups of H; choose h in H with hPh^{-1}=g^{-1}Pg. Then gh normalizes P and hence belongs to P. Consequently gX=ghX=X. Thus the P-fixed charts enumerate odd-orbit classes with no isomorphism duplicates.

Each within-block unordered-pair orbit is a binary-tree level j=1,...,a (least common ancestor j levels above the leaves). The group acts transitively on these pairs, and each site has 2^{j−1} neighbors at that level. Thus the orbit contains 2^{a+j−2} edges. Between different blocks the action is a direct product of independent transitive actions, so a single bit determines the complete bipartite orbit of size 2^{a+b}.

For a positive block a, the sole internal orbit contributing odd degree is level j=1, and the only external block contributing odd degree is a singleton, when present. Thus the bottom bit is zero if n even, and equals the singleton-link bit if n odd. The singleton's own degree is even automatically because all other block sizes are even. Every other bit is free, giving exactly the displayed exponent. A singleton link, when chosen, brings its forced bottom matching along with it, contributing 2^a+2^{a−1}=3·2^{a−1} edges. The other weights follow directly from the orbit counts.

The first orders match every boundary size of the archived transfer: n=3,4,5,6,7 gives 2,2,4,4,16. At n=7 the factors have weights 3,4,6,8; at n=8 they have weights 8,16. At n=15, all four binary blocks are present and the boundary has 2^9=512 graphs. Over the entire range 2^k<=n<2^{k+1} the boundary count is minimized at 2^k (2^{k−1} for k>=1) and maximized at 2^{k+1}−1 (2^{k²}); adding a smaller binary block increases the exponent. This is exact, rather than an asymptotic role for high symmetry.

## Theorem 2: degree sequences recover the entire odd-orbit chart

This holds even without the even-degree restriction. Among the odd-size labeled orbits of ALL simple graphs on n vertices, the ordinary degree multiset is a complete invariant.

Indeed every vertex in the same P-block has the same degree by transitivity. For each degree d its multiplicity is a sum of distinct block sizes 2^a; its binary expansion identifies exactly the blocks having degree d. Thus we recover all named block degrees D_a. Process blocks in ascending a. Subtract from D_a the contributions of all links to smaller blocks (already decoded at those blocks). The residual is

  Σ_{j=1}^a x_{a,j} 2^{j−1} + Σ_{b>a} y_{a,b} 2^b.

The positions of each summand in the binary expansion are distinct (internal j−1<a and external b>a). Therefore all these bits, including the links to all bigger blocks, are recovered uniquely. For a=0 the internal sum is empty, so the initialization works unchanged. This reconstructs the unique P-fixed labeled graph and its odd orbit. No assertion of unigraphicity among *even-size* orbits with the same degree sequence is made.

## Theorem 3: sharp edge-count-only decoder

The edge count alone is injective on odd-orbit even-degree classes exactly when n has at most one positive binary exponent (n=1 or n=2^a or 2^a+1) or n is 6,7,12.

If there is one positive exponent a then internal weights are the consecutive powers of two 2^a,...,2^{2a−2} and so distinguish the internal bits. If a singleton is present, the additional weight 3·2^{a−1} is nonzero mod 2^a, identifying its bit before the remaining powers are read. n=1 is trivial.

If there are two positive exponents a<b with b>=a+2, the cross weight 2^{a+b} equals the internal level j=a+2 in block b (because j<=b and b+j−2=a+b). These independent bits give an actual equal-edge collision. Three or more positive exponents always contain such a nonadjacent pair. If the two exponents are adjacent (b=a+1) and a>=3, the two internal exponent ranges [a,2a−2] and [b,2b−2] overlap. Again an equal-weight pair gives a collision.

This leaves only (a,b)=(1,2) and (2,3), optionally with a singleton. For n=6 weights 4,8 are injective; n=7 weights 3,6,4,8 are injective because the possible sums 0,3,6,9 of the first two have distinct residues mod 4; n=12 weights 4,8,16,32 are injective. At n=13 the weights are 4,6,8,12,16,32 and 4+8=12 supplies two distinct equal-weight charts. Hence the first failure is n=10 (weights 8,16,16).

Exact finite polynomial coefficient checks for n<=20 (number of classes, number of edge counts, maximum multiplicity):
```json
[[1,1,1,1],[2,1,1,1],[3,2,2,1],[4,2,2,1],[5,4,4,1],[6,4,4,1],[7,16,16,1],[8,4,4,1],[9,8,8,1],[10,8,6,2],[11,32,24,2],[12,16,16,1],[13,64,38,2],[14,64,22,4],[15,512,100,8],[16,8,8,1],[17,16,16,1],[18,16,10,2],[19,64,40,2],[20,32,24,2]]
```

These are consequences of the exact all-order formula, not a fitted sequence.

## Scope and connections

The boundary delivers one signed bit per class; it does not determine individual entries or full GF(2) rank of the endpoint transfer. In particular the archived rank defects [0,1,1,1,8] still require a different argument. The chart theorem says exactly which odd-orbit classes occur, and ordinary degree sequences now provide lossless labels for this boundary. It does not imply degree sequences determine arbitrary graphs or tournament classes.

Three archive lenses: [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [the binary cut/cycle chart](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5), [rotation equivariance obstruction](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). The [peer's converse-paired Walsh perfect matching](https://github.com/eliottcassidy2000/each-problem/commit/222c7928c9b3fd06770156edf2efb3dd7ce3904f) similarly needs a distinguished quotient mark before constructing a correspondence. Here the self-normalizing Sylow provides a unique representative rather than merely equal marginals.
