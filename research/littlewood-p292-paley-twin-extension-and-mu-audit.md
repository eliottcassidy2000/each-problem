# Paley extension uniqueness and a corrected eight-site weighted-triangle audit

Pass 292/5413, actual index 28, [Opus S8](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050). The historical S8 asks whether T_657 is the unique self-converse extension of P7, and whether its purported uniform weighted triangle load characterizes Paley extensions. The answer to the former extends to ALL Paley primes; the latter rests on incorrect counts of multiple directed cycles on one support.

## Universal twin extension law

Let R be an odd-order regular tournament, and let T be one site larger. If both T-x and T-y are regular, then for every other u, its two deletion scores must agree. Hence u→x iff u→y. The two deleted sites are twins (their external directions match). There can be at most two regular deletion sites: if three were available, each pair would have identical directions to the third, impossible on either a directed or transitive triangle.

If T is self-converse and one deletion is a self-converse regular tournament R, then a converse involution cannot fix the deleted vertex. To justify this, a tournament automorphism has odd order (a nontrivial involution would swap some pair, impossible since its directed edge would reverse). The square of a converse permutation is an automorphism; raising it to the odd order of its square gives a converse involution. That involution fixes at most one site, because two fixed sites would have to reverse their connecting arc. On even order it therefore has no fixed sites. It sends the deletion to a second regular deletion, proving T is a twin extension of R.

Conversely for vertex-transitive self-converse R, duplicate any site into a transitive pair. The resulting graph is self-converse: compose an anti-isomorphism of R with a vertex-transitive automorphism to fix the cloned site, then swap the twins. All choices of R's cloned site are equivalent. Thus for **every Paley prime p≡3 mod4**, there is exactly one self-converse extension of P(p) to p+1 vertices, the twin extension. It has exactly two Paley deletion sites, and these cannot belong to the same automorphism orbit (the pair's one-way arrow forbids exchanging them).

There is also an exact count of all extensions up to isomorphism. For p prime write h=(p-1)/2. The standard affine automorphism group of the Paley tournament is F_p⋊QR (h square multipliers), acting on the new vertex's outgoing subset. Burnside gives the number of pointed extension types:
  
    [2^p + 2(p-1) + p sum_{d|h,d>1} φ(d) 2^(1+(p-1)/d)] / (p h).

Translations have a single p-cycle and hence two fixed subsets. Multiplier maps of order d have one fixed point and (p-1)/d cycles; there are p φ(d) such elements. Subtract exactly one to count *unpointed* extension types: the unique twin extension gives two inequivalent deletion marks; all other extensions give just one. At p7 this is 12−1=11, confirmed below. This Burnside formula uses the usual prime Paley automorphism group; the uniqueness of the twin argument requires only regularity, vertex transitivity and self-converse.

## Corrected exact order-eight census

Define D_v=Σ_{directed triangles C containing v} H(T\C). Enumerate all 6880 eight-site isomorphism classes from [pass 287](https://github.com/eliottcassidy2000/each-problem/commit/0e97b73c2b5d5f1189da13e83f396eaa5f7209e8). All subset Hamilton path counts use endpoint DP. Test each vertex deletion for regular 7-site degree 3 and common outdegree 1 (the unique P7). Exactly 11 classes contain P7: 10 have one deletion, one has two, the twin extension with H=657, Aut=3 and mask 226544305 in the canonical orientation convention used in the earlier census.

For the twin extension the real data are:

    c3=20, c5=84, c7=114.
    mu(3): {3:2, 5:6, 13:12}
    mu(5): {1:60,3:24}; mu(7) all 1.
    D_v=78 at the two twins, 70 everywhere else.
    I(Omega,x)=1+218x+55x², hence I(Omega,2)=657.

Thus D_v is NOT uniform! The historical 54 at each vertex, 76 total cycles, and mu=9 in place of 13 conflate distinct actual directed cycles or incorrect residual counts. The exact weighted triangle load sum is 576=3*(2*3+6*5+12*13). The historical possibility mu=7 is also inconsistent with the known five-site H spectrum.

Among ALL 6880 eight-site classes, only two have exactly uniform D_v:
* transitive H=1, D_v=0;
* the strong tournament of H=153, Aut=9, D_v=18, with score list (1,2,2,2,5,5,5,6), not a Paley extension. Its adjacency rows are
  0:{7}, 1:{0,3}, 2:{0,1}, 3:{0,2}, 4:{0,1,2,3,6}, 5:{0,1,2,3,4}, 6:{0,1,2,3,5}, 7:{1,2,3,4,5,6}.
  It is strong: vertices 0→7→(three low or three high sites), and all others reach 0 directly except 7, which reaches it through another site. This is a separate asymmetric degree profile, not the near-regular class.

The other two historical specimens, identified by H and automorphism:
* H=621, Aut=9: cycles (20,72,108), mu(3)={3:2,11:18}, mu(5)={1:54,3:18}, loads 99 twice and 69 six times; I=[1,200,55].
* H=621, Aut=3: cycles (20,78,96), mu(3)={3:2,9:12,15:6}, mu(5)={1:54,3:24}, loads 72 twice and 78 six times; I=[1,194,58].

The original three specimens indeed have c3=20, but not identical higher cycle counts. Two additional H=657, Aut=3 classes are converse partners, not self-converse Paley extensions. Full counts use every directed cycle, not merely one per strong induced support.

Replay: for each canonical mask use signed bit adjacency; endpoint DP on all 256 subsets computes H(S). For each cyclic triple C, add H(V\C) to entries of D_v at its three sites. For deletion test, compute all six pair-common outneighborhood counts (actually all 21 unordered pairs) and seven degrees. To independently check the specimen polynomials, enumerate each simple cycle from its least vertex by DFS; count lengths and residual H of its support; count unordered disjoint cycle pairs by bitmasks. Since n8 no three-way odd pack fits, I=1+c x+d x². Exact replay over 6880 classes plus all five H=621/657 relevant aut>1 specimens.

Three archive lenses: [S8 anomaly](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050), [Paley voltage and cycle-count distinction](https://github.com/eliottcassidy2000/each-problem/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), and [named residual mu overlap](https://github.com/eliottcassidy2000/each-problem/commit/9e4bd472be112bc03fd7ffc949cd9e6496e60a7b). They explain why support count, cycle count and residual H are different registers. No claim of a unique BlackSelf definition (which the historical division criterion made impossible on odd H), no direct Fermat prime or open-problem proof.
