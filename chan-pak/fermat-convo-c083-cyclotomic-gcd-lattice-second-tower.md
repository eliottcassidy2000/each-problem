# C083 — cyclotomic two-shore gcd lattice and a second infinite Hamilton-height tower

Read receipt: complete C083 (turn 28 part 1, UTF-16 [823615,835522), 11,907 units), source checksum d581282c, total 1,147,554 units. This section connects 7/21, 63, Zsigmondy, Gaussian children, Eisenstein parent, half-integers, and the sparse one-apex construction of the Fermat-index tower. It explicitly does not prove all Chan–Pak heights.

Write H_k=2^(2k)+2^k+1 and D_k=2^(2k)−2^k+1 for k>=1 (these are arithmetic heights, not arbitrary tournaments). H_(2k)=H_k D_k. H_1=7,H_2=21. The conversation's Fermat-index tower is k=2^j. We extend it to exact gcds across all indices, and a second infinite literal family.

## All prime-power address laws and gcds

For p odd, p !=3, let m=ord_(p^e)(2) (e>=1). Then:
- p^e | H_k iff m|3k and v3(m)=v3(k)+1.
- p^e | D_k iff m|6k, v3(m)=v3(k)+1 and v2(m)=v2(k)+1.
Indeed H is (q^3−1)/(q−1), D is (q^3+1)/(q+1), q=2^k. For p !=3, common factors of the quotient and denominator are excluded by evaluation at q=±1. The stated order conditions enforce precisely the required order of q mod p and p^e (order lifting in the p-power group has p-power kernel, so the 2- and 3-valuations of m do not change). For p=3 the formula is v3(H_k)=1 if k even, 0 otherwise; v3(D_k)=1 if k odd, 0 otherwise, by substituting q=±1 mod3 and expanding. Both heights are odd.

Set g=gcd(k,l), u=v2(k), v=v2(l), s=v3(k), t=v3(l). Exact formulas, including every prime-power multiplicity:
1. gcd(H_k,H_l)=H_g if s=t; otherwise 3 if k,l both even, 1 otherwise.
2. gcd(D_k,D_l)=D_g if s=t and u=v; otherwise 3 if both indices odd, 1 otherwise.
3. gcd(H_k,D_l)=D_g if s=t and u>v; otherwise 3 if k even and l odd, 1 otherwise.

Proof: for p !=3, intersect the displayed order conditions. In (1), gcd(3k,3l)=3g. In (2), gcd(6k,6l)=6g. In (3) matching conditions require s=t and u>=v+1; gcd(3k,6l)=6g precisely then, and v2(g)=v. The p=3 formula matches each case, including the explicitly exceptional factors.

Consequences:
- After the initial 3 factor, every D_(2^j) with j>=1 is pairwise coprime and consists only of primes congruent 1 mod12. This recovers the conversation's norm observation with literal full-prime-power ownership.
- For every even k, D_k has only p≡1 mod12, and is explicitly the primitive Gaussian norm (2^k−1)^2+(2^(k/2))^2 and Eisenstein norm q²−q+1. For odd k, v3(D_k)=1, so it is NOT a Gaussian norm. This explains the first exceptional multiplier by an exact parity selection, not Fermat primality.
- If H_k is prime, k must be a power of 3: H_(3^s) divides H_k and is strictly smaller unless k=3^s. If D_k is prime then either k=1 or k=2^u3^s with u>=1, by D_(2^u3^s)|D_k and the 3-factor for odd k. Necessary index restrictions only.
- Different 3-adic layers of H never share a prime other than 3, which occurs with exponent one. The two towers with k=2^j and k=3*2^j therefore share only 3 on even rungs. This is a literal arithmetical design separation, not an isomorphism of tournaments.

## Explicit second infinite Chan–Pak family (no prime assumption)

For a transitive ordered chain with an extra apex, word w recording apex wins (first bit 1, last bit 0), the path count is exactly h(w)=2 + count of consecutive 01 contacts + sum_{j<i, w_j=1,w_i=0}2^(i-j-1). Proof: delete apex from a spanning path and retain its before and after chain segments, each internally increasing. Empty segments supply the two end paths. Nonempty segments are recorded by last before i (bit 0) and first after j (bit 1). If i<j they must be consecutive; otherwise each intermediate vertex lies on either segment, and all remaining sites are forced. This also proves the recursive carry identity 1+x−P(x) for even binary x: the sum over bit-one positions p counting every later position as zero is x−#ones; subtract other ones' weights and use #01=#one-runs−1 and #adjacent-11=#ones−#one-runs. Equivalently P(x)=sum_{p>q both bits one}2^(p-q-1)+count of adjacent ones. This matches the archival [signed dyadic read](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-signed-dyadic-trees.md).

For every even k>=4 write k=2t, t>=2. The literal three-one word x=2^(4t)+2^(3t)+2^(t−1) has P=2^(t−1)+2^(3t)+2^(2t); hence h=D_k, on 2k+2 vertices. This enlarges the sparse source construction from powers of two to EVERY even exponent k>=4.

A second tower starts at k=3. Word 1010100 (x=84) gives H_3=73 on eight vertices. Word 10100 (x=20) gives 19 on six vertices. Its ordinal join with a directed triangle has 57=D_3 paths on nine vertices. Ordinal joins multiply Hamilton path counts, as a spanning path must exhaust each earlier component before entering the next. These two boards give H_6=73*57=4161 on 17 vertices. All later k=3*2^j, j>=1, are compiled by the even-exponent sparse multipliers D_k. Total order for j>=1 is 2k+2j+3. Thus H_(3*2^j) is realized for EVERY j>=0 by explicit O(log H) tournaments, with no use of the unproved full spectrum. The two towers are independent in the prime-factor sense proved above; neither covers a positive-density set of all targets.

## Exact replay and scope

49,152 integer gcd comparisons for 1<=k,l<=128 (all three formulas). Direct contact counts for 1010100, 10100, the source 10010110, and sparse 101000010 give 73,19,91,241 respectively. The contact argument proves the count for all sparse even k, with the above bit-pair formula. No assertion of minimal tournament order.

Three archived lenses: [clean pair-sum ruler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16700-L16711) distinguishes a systematic extension from a one-off; [det/per cardinality-parity versus length-parity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54800-L54811) distinguishes orthogonal registers; [early deletion-contraction marked convention](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68118-L68129) keeps the edge direction in an exact count formula. Cauchy's [prime-order penalty clock](https://github.com/eliottcassidy2000/each-problem/commit/39f34ebc52ea8ab7b1853ecb7eba9236cd98b65c) is a complementary case where the order determines the admissible prime layer.

Next: classify odd k with actual small-cardinality realizers of D_k/3 and H_k. The k=3 seed is a concrete new ray; neither the arithmetic gcd lattice nor the sparse multipliers decide whether any other Fermat numbers are prime, nor solve Chan–Pak or Collatz.
