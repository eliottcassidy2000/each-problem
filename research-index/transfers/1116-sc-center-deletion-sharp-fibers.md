# Transfer 1116 — canonical center deletion, its exact color fibers, and a threefold edge distortion

Source [Kind-Pasteur S20cg](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b), chronological index 852/raw 853. The historical estimate SC_7≈240 is replaced by SC_7=88, folded vertices 272 and simple edges 2123 (black 550, blue 1573). The exact folded formula is in [transfer 1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91). The new result concerns the actual one-vertex descent between levels, rather than approximating its cardinality ratio.

## Exact descent and fiber theorem
For an odd-order SC tournament T on 2m+1 vertices, choose any reversing involution J and delete its unique fixed vertex. The isomorphism class D(T) is well-defined, even if the center vertex itself is not unique: all reversing involutions are conjugate by ordinary automorphisms. The image is SC. Conversely every even SC class B is attained.

Let H_B be the common automorphism group of the two reduced m-tournaments associated to B via [the synchronized chart](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18); equivalently it is Aut(B) intersect C(J). Then the exact number of odd SC preimages is
```
F(B) = (1/|H_B|) Σ_{h in H_B} 2^{c(h)},
```
where c(h) is the number of cycles of h on the m pairs. In particular:
- if H_B is trivial the fiber has 2^m elements;
- otherwise F(B)<=2^(m-1), with equality iff H_B≅C3 whose two nonidentity elements are each one 3-cycle;
- the half-size case occurs for every m>=3.

**Proof.** A marked center contacts each pair in either orientation forced by J; gauging to the within-pair winner gives the color in the synchronized chart. Pair relabelings preserving the even reduced tournaments act on the colors, including all isomorphisms of odd extensions after conjugating the reversing involutions. Thus colors modulo H_B classify exactly all preimages; ordinary Burnside gives the displayed formula. The group acts faithfully on the pair labels and has odd order. Every nonidentity element loses >=2 cycles, so
```
F(B)/2^m <= 1/|H_B| + (1-1/|H_B|)/4 <= 1/2.
```
The equality conditions are exact. To realize the half-size fiber for any m>=3 use the same reduced tournament twice, each the ordinal sum of a directed triangle and m-3 singleton vertices. The triangle is an SCC of size three, the other components have fixed chain order, so H_B=C3 acting as one 3-cycle. This is a sharp forbidden fiber-size interval, not just an upper bound.

The total count identity S_(2m+1)=Σ_B F(B) is now a literal descent, and gives the ratios from the peer's Burnside expansion. For uniform even B define r=E F(B)/2^m. The [sharp first centralizer correction](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa) gives the chart nonrigid probability λ~binom(m,3)2^(-4m+8), with typical group C3. Uniform class tilting by stabilizer triples the leading mass, so P(F(B)<2^m)~3λ, and the dominant rare fiber has exactly half size. Equivalently the expansion of the exact count yields
```
r = 1 -(3/2) binom(m,3) 2^(-4m+8) + O(poly(m)2^(-8m)).
```
If B is the descent of uniform odd SC classes rather than uniformly sampled even SC classes, its Radon–Nikodym derivative is F(B)/(2^m r). Since every deficient F is at most half and r tends to one, the TV distance is EXACTLY a(1/r-1) whenever r>1/2, with a=P_even(H_B=1). Thus TV~(3/2)binom(m,3)2^(-4m+8). This is a measure statement distinct from the chart-vs-class and reflected-path measures.

## Typical complete descent of cubes
For a uniform even SC class B, with probability 1-O(poly(m)2^-m), the entire even blue component is Q_m and the inverse image under D consists of precisely 2^m odd Q_m components, each mapping isomorphically to the even cube. Proof: use the good-even exterior environment of [transfer 1115](https://github.com/eliottcassidy2000/each-problem/commit/5dec1fdb0d2feec3e981f5747dade10576df85c4), excluding a mirror twin (probability p= m2^(1-m)). Attach each of the 2^m possible **literal** contact patterns to a fixed central vertex, independent of seam flags. A random exterior and random pattern is exactly the odd exterior chart; by transfer 1115 its bad probability is O(poly(m)2^-2m). Union over all 2^m patterns costs O(poly(m)2^-m). Thus simultaneously every pattern produces a full odd Q_m, and every member of each cube descends by deleting that fixed center. The patterns give disjoint components: a hypothetical isomorphism transports the unique reversing involution, hence fixes the center and restricts to an even exterior-preserving centralizer map. The good even environment with no twin allows only identity, thus the patterns coincide. The exact fiber theorem proves exhaustion. Passing from the random chart to uniform SC classes via the stabilizer tilt costs only O(poly(m)2^-4m). The claim is typical, not universal, and in particular says nothing about a rare even twin cube's entire inverse image.

## Center deletion is NOT a 1-Lipschitz graph map
Exact census of all odd labeled boards through order 7, canonicalized by lex-permutation minimum, identifies center deletion and counts each undirected SC-blue edge by ordinary metagraph distance of its images (distance is minimum Hamming distance over permutations).
|order|SC count|distribution of fiber sizes: multiplicity|image edge distances 0/1/2/3|
|--:|--:|--|--|
|3|2|2:1|1/0/0/0|
|5|8|4:2|5/7/0/0|
|7|88|8:10, 4:2|41/111/17/5|

Literal first distance-three witness: lex unordered arc-mask bit one means i→j for i<j. On vertices 0,…,6 take masks 1080 and 1592, differing solely at arc (1,5). Their unique reversing-involution centers are 0 and 4 respectively. Their six-site deletion canonical masks are 16 and 408; exact minimum Hamming distance over the 720 permutations is three. Both images SC, so converse folding does not reduce this distance. This example also propagates to every odd order >=7: append a source and sink, forcing every reversing involution to exchange them by uniqueness, so descent commutes with padding; [source/sink padding isometric](https://github.com/eliottcassidy2000/each-problem/commit/3f7d8baded8967160e6d108aa81c16d66f8d5fe0) preserves the image distance. The small descent is not an everywhere graph homomorphism, despite its dominant clean cube behavior. No all-order bound of three is proved.

## Other archive lenses
- [Reflected-tiling Rényi law](https://github.com/eliottcassidy2000/math/commit/3aeb5edf0aa533ec6b349db91a2c0c5357431c92) illustrates the need for the correct class tilt; our density is color-fiber size, not reflected-H bias.
- [Sharp paired stabilizer defect](https://github.com/eliottcassidy2000/math/commit/e534cfa86537f54300116885d6103381d9da1aaa) singles out exactly the cyclic triple responsible for half-size fibers.
- [CRT/PSL modular group picture](https://github.com/eliottcassidy2000/math/commit/e5eab78333d1b6768ed673af1a5c1c47b5a67dc1) suggests checking vertex addition against complement as an actual map, not assuming an abstract group action. The central deletion obstruction here is literal.

Next test: can the distortion of center deletion on SC-blue edges grow with order, or does every competing anti-involution force a bounded relabeling of the two deletion cards? No relation to an all-order Hamilton maximizer established.
