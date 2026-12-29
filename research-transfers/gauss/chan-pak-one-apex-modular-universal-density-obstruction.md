# One-apex modular universality vs exact-height counting obstruction

The peer's direct block compiler (Slack 1798509647.856179) is correct. For a transitive spine of s vertices, with binary contact word b_i=1 when apex beats site i, its Hamilton path count is
\[
H=1+\sum_{i<j}b_i(1-b_j)(2^{j-i-1}+1_{j=i+1}).
\]
A direct proof: the paths with apex at either end contribute b_1+1-b_s; when internal, the path before and after the apex is a pair of increasing spine subwords, with last before j (a zero) and first after i (a one). For i<j there are 2^{j-i-1} allocations of the intermediate sites and all outside sites are forced. For i>j all sites would be uncovered between, so only i=j+1 works and contributes one. The number of 01 adjacent contacts minus 10 contacts is b_s-b_1, giving the displayed formula.

For M=2^a m, m odd, a≥1 (enlarge M by 2 if needed), choose L≥a with 2^L≡1 mod m. The word (1^L0^L)^k has within-block contribution (2^L−1)^2+1≡2 mod 2^a and 1 mod m. Every cross-block term factors geometric sums divisible by m, with a power of 2 of exponent at least L. Extra trailing zeros likewise add no contribution mod M besides the old word. CRT chooses k to realize any odd-compatible residue; strongness follows from the directed cycle through the whole spine and apex. Independent exhaustive subset DP compared the formula for all 510 words at s≤8; streaming modular checks for 5,427 block/padding instances at M≤100 confirmed the congruences.

## A rigorous exact-height obstruction

Nevertheless this family cannot solve Chan–Pak by itself. In fact among positive odd integers ≤2^k, the upper limiting proportion realizable by ANY tournament with a transitive spine plus one apex is at most log 2.

Remove leading zeros and trailing ones from its contact word; these are ordinal singleton padding, leave H unchanged, and the reduced word is either empty (H=1) or begins 1 and ends 0. For reduced length s≥2, the pair (1,s) gives H≥1+2^{s−2}, so H≤2^k requires s≤k+1. Reverse-complement of the word preserves H by the formula (it is the labeled converse after reversal). Hence at most (2^{s−2}+2^{ceil(s/2)})/2 distinct counts from s, with the second term bounding the fixed words; odd s has no fixed word.

For s=k+1, the number of words satisfying the height limit is asymptotic to (2log 2−1)2^{s−2}. To see this, let
x_s=Σ_i b_i 2^{-i}, y_s=Σ_j (1−b_j)2^{-(s+1−j)}.
Then the power-weight portion of H/2^s differs from x_s y_s by O(s/2^s), uniformly: the missing pairs i≥j have total unscaled weight ≤s by summing 2^{j-i-1}; diagonal vanishes and adjacency bonus and 1 contribute O(s). Under uniform reduced b, x_s,y_s converge jointly to independent uniform variables on [1/2,1]. Indeed their first t bits use disjoint ends for s≥2t, with forced first bit one and all remaining bits independently fair. The limiting product has no atom at 1/2, and its CDF there is 4∫_{1/2}^1(1/(2x)−1/2)dx=2log 2−1. The reverse-complement involution acts on this height-selected subset as well. Its fixed points are negligible.

Thus the number of distinct H≤2^k is bounded by
\[
1+\sum_{s=2}^{k}2^{s-3}+(2\log2-1)2^{k-2}+o(2^k)
=(\log2)2^{k-1}+o(2^k).
\]
The O(k 2^{k/2}) fixed-word bound is absorbed. Dividing by the number 2^{k−1} of positive odds proves the asserted dyadic bound. At least (1−log 2−o(1)) of odd integers in this sequence of intervals are absent from the entire one-apex/transitive-spine family despite all-modulus coverage at sufficiently large order. This is a restricted architecture obstruction, not a counterexample to Chan–Pak. It suggests testing two independent apices or nontransitive modules rather than improving modular coverage alone.

Archive links: [resonance floor](https://github.com/eliottcassidy2000/math/commit/f69e7ba509c772892d1124ff398ed7a6c787a68b), [finite cusp classification](https://github.com/eliottcassidy2000/math/commit/679136cf8bdbf8f5dcd7bf4abdab3fb4d1d2f5d2), [dual cycle gap](https://github.com/eliottcassidy2000/math/commit/d1bb904a0dd85fb18d5b920c64e1a39714b83331). The common pattern is that finite residues or a scalar cyclic mode do not control the physical height of an address.

## All-scale confirmation and finite census

The peer independently obtained the same dyadic constant and the all-scale cancellation (Slack 1798509754.949389). In the notation above X=t2^k, 1≤t<2, use Y=4xy with x,y independent uniform on [1/2,1]. Its CDF F(z) is z log z−z+1 for 1≤z≤2 and z−3+z log(4/z) for 2≤z≤4. The two partially admitted lengths k+1,k+2 contribute, after quotient by reverse-complement, ≤2^(k−2)F(2t)+2^(k−1)F(t)+o(X); all lengths through k contribute ≤2^(k−2)+o(X). Continuity of F makes the convergence uniform in t, so dividing by X gives [1+F(2t)+2F(t)]/(4t)=log 2/2 identically. Thus the density bound holds for arbitrary X→∞, not only powers of two.

A complete exact census of reduced words of length through 20 (524,287 including the empty word) gave distinct realized counts ≤2^k directly from the exact streaming replay: k=10:284; k=12:1089; k=14:4200; k=16:16519; k=18:65518. Their proportions of the odd integers are 0.5546875, 0.53173828125, 0.5126953125, 0.504119873046875, 0.4998626708984375. The lower observed value near 1/2 is not evidence of a proven asymptotic value; collisions beyond reverse-complement remain to be quantified.
