# Corpus 1 — when three-position opposition is actually forced

Read the first 225 lines (11,787 UTF-16 units), the first passage after wrapping from 93. The source distinguishes a hypothesized interaction at ordinal separation three from ordinary alternating polarity. We give a precise mathematical construction in which three-step opposition is genuinely forced, and also its limits. This does not establish any empirical statement about human strategies, gender, psychology or Wilber's theory.

## The eight-state theorem

Let Q_3 be the cube on F2^3, with edges differing in one coordinate, and let (v_0,...,v_7) be **any cyclic Gray ordering** (Hamilton cycle). The antipode of v_i differs in all three coordinates. It occurs at circular distance exactly three from i. Moreover the eight edges of ordinal cyclic distance three alternate between antipodal pairs and the four cube edges not used by the Gray cycle.

Proof. The additive parity of bits alternates along the Gray cycle. An antipodal pair differs in parity, so its cyclic ordinal separation is odd; the only possibilities in an eight-cycle are 1 and 3. Hamming distance three rules out 1, proving the claim. Every even index is adjacent in the union of ordinal ±1 and ±3 to every odd index: this union is K4,4. The cube is K4,4 minus its four antipodal edges. The Gray cycle uses eight of the cube's twelve edges; its complement within K4,4 is exactly the ordinal ±3 cycle (since gcd(3,8)=1). Each vertex has one omitted cube edge and one antipodal edge in this complementary cycle, so the two types alternate. This explains a privileged lag-three register by the **combination** of eight states, Hamming-distance-three opposition, and a closed one-bit traversal. Parity alone does not explain it. Lag three includes both true antipodes and nonantipodal cube neighbors, so the two meanings cannot be identified.

For an open Hamilton path the cyclic hypothesis is essential: an antipode can occupy the opposite endpoint, seven positions apart. Anchored at binary 000, the 18 directed Hamilton paths of Q_3 have linear antipodal-gap distributions {3,3,5,5}, {3,3,3,7}, {3,3,3,5}, with multiplicity six each. For example (0,1,3,2,6,4,5,7) has an endpoint antipode. The first theorem applies to closed cycles, not every linear level ordering.

For a weighted lag graph on the eight-cycle, nearest-neighbor edges weight a>=0 and third-neighbor edges weight b>=0, the Laplacian has eigenvalues
```
lambda_k = 2a(1-cos(pi*k/4))+2b(1-cos(3*pi*k/4)).
```
The alternating mode k=4 has eigenvalue 4(a+b), the maximum for a,b positive. The weights a,b are isospectral under exchange (multiply ordinal labels by 3 mod8). Thus even the full unmarked spectrum cannot select which of the two odd-lag couplings is stronger; named distances or another observable are required.

## All-dimension binary reflected Gray code: a Cantor lag law

Let N=2^d, d>=3, and G(i)=i xor floor(i/2). This is a bijective cyclic Gray ordering. Its inverse is the cumulative XOR of the binary digits from high to low. Complementing all d Gray digits therefore changes the ordinary index by XOR with the mask M whose ones are at positions d-1,d-3,d-5,... down to the last nonnegative position. If h=ceil(d/2), then the circular ordinal distance D between opposite cube vertices is
```
D=N/2-|sum_{j=1}^{h-1} eps_j 2^(d-1-2j)|
 =3N/8 + sum_{j=2}^{h-1} eps'_j 2^(d-1-2j).
```
Here eps signs are independent fair signs under a uniformly chosen starting vertex. The second equality is equality in distribution: the largest lower contribution N/8 exceeds the sum of all remaining contributions, so the sign of the absolute-value argument is fixed by that term and relative signs remain independent. Each possible signed sum of the remaining terms is distinct, since the largest differing term exceeds the sum of the smaller ones.

Consequently:
- D has 2^(h-2) equiprobable values; among unordered antipodal pairs each value occurs 2^(d-h+1) times.
- E D/N=3/8 in every d>=3.
- Var(D/N)=sum_{j=2}^{h-1} 2^(-2-4j), which tends to 1/960.
- D/N converges in law to 3/8+sum_{l>=0} eps_l/(32·4^l), a signed base-four Cantor distribution supported in [1/3,5/12], of Hausdorff dimension 1/2. The two maps of contraction 1/4 have separated intervals, so the standard similarity-dimension formula applies (or cover by 2^k separated length-O(4^-k) cylinders).
- d=3 gives fixed distance3; d=4 gives fixed distance6 for the reflected order; d=5 gives distances11,13. There is no universal three-position opposition law for general Gray orders.

Indeed already Q_4 admits rooted cyclic Gray paths with all antipodal distances4, or all6, or all8. Examples, labels in binary numerical representation:
```
all4: [0,1,3,2,6,7,5,13,9,8,10,11,15,14,12,4]
all6: [0,1,3,2,6,7,5,4,12,13,15,14,10,11,9,8]
```
All steps, including the closing step, differ in a single bit. Full rooted enumeration by depth-first search over unused Hamming neighbors yields 2688 directed cyclic orderings of Q_4; the three constant-gap strata have 192,96,96 orderings respectively (other strata have mixed gaps). This shows the distinction between the special eight-state theorem and a chosen higher-dimensional coordinate chart.

## Exact replay

For d=3 open paths and d=4 cycles, start at 0 and recursively append any unused Hamming neighbor. At length 2^d retain all paths, or only closed paths when requested. Build inverse-position array pos, then for each v<2^(d-1) record |pos[v]-pos[v xor (2^d-1)]|, or its minimum with N minus it when cyclic. The counts above come from this exact integer enumeration. The all-dimension reflected identity follows without enumeration.

## Connections and limits

Three prior archive methods: [Gray code on the tournament cube](https://github.com/eliottcassidy2000/math/commit/71d6ef86bb8a3e8fdaf135c4d1a8e6b2952faf88) treats time ordering and actual arc flips separately; [partial antipodal Gray generator cost](https://github.com/eliottcassidy2000/math/commit/a7a6443b0bf9f93a6265c60fbdc1148972bfea7e) keeps the opposite-label vector rather than just the ordinal gap; [Sierpinski retention](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3) motivates geometric Cantor scaling, now with a literal base-four random variable. A distinct related result from the team's [named pairing transport](https://github.com/eliottcassidy2000/each-problem/commit/5208ba7bb3d68300306ab5da9ba86be3156e7dfc) distinguishes a named pairing from its quotient. The present result explains a precise mathematical sense of privileged third lag in an eight-address cycle, not empirical dominance or eight abstract strategic levels, and not a Collatz or tournament count theorem.
