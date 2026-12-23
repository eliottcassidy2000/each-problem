# Opus S89 continuation: complete mixed symmetric/skew Hamilton path coefficient bank

Source [THM-5041](https://github.com/eliottcassidy2000/math/blob/7e86bdf8f9f54304a1a5bdc3b82a52a01ea12e9e/01-canon/theorems/THM-5041-matrix-tiling-pair-dictionary.md) gives the pair-of-tilings dictionary and single-tile additivity. This extension is a mixed coefficient law on ALL four tile states, not merely a tournament-only expansion.

For unordered edge e={i<j}, let s_e=Aij+Aji-1 and y_e=Aij-Aji. Thus the four actual states are (s,y)=(+1,0),(-1,0),(0,+1),(0,-1). Arc indicators equal (1+s_e±y_e)/2. Define F(s,y)=2^(n-1)H. It is separately affine at each tile, with no s_e y_e product. For disjoint marked sets D,S, the coefficient of prod_{e∈D}s_e prod_{e∈S}y_e is as follows:
- zero unless D∪S is a disjoint union of nontrivial undirected paths (a linear forest), AND each path contains an even number of S edges;
- otherwise its magnitude is exactly 2^c(n-k)!, where c is the number of nontrivial paths and k=|D∪S|. Its sign is the product of skew edge signs along one chosen traversal of each path (each choice has same sign because skew counts are even).

Proof. Expand the Hamilton path permutation sum. The selected edges must lie consecutively in the permutation wherever they meet, hence form a linear forest. Contract each path to one block; the remaining n-k blocks can be permuted in (n-k)! ways. Each nontrivial block independently has two possible directions, and reversing it reverses the sign iff its number of skew markers is odd. This proves every cancellation and every surviving coefficient, including the constant n! at k=c=0. It requires no additional assumptions on D,S. In particular on the tournament slice s=0, precisely even-length path components survive (Fourier characters in independent skew bits). In the four-state board an odd path length can survive with symmetric markers. The single-tile additivity is only the first degree of this mixed statement.

## Exact support census
For k≥1, c≥1, k+c≤n, the number of nonzero monomials with k marked edges and c components is
n! C(k-1,c-1) 2^(k-c) / [(n-k-c)! 2^c c!].
Choose ordered positive path lengths summing to k, choose their ordered vertices, divide by 2^c c! for reversal and permutation, and choose any even subset of skew marks separately in each component. All factors have combinatorial meaning. For n=2..7 the nonzero support sizes including constant are 2,10,82,866,10996,162772.

## Continuous defect mixture, exact second moment
Choose each unordered pair independently. With probability rho select a symmetric defect, equally reciprocal or missing; otherwise choose one of the two tournament orientations equally. Then E(s)=E(y)=E(s y)=0, variances rho and 1-rho. Different monomials are orthogonal, and E H=n!/2^(n-1) regardless of rho.

Define g_l=(1+(2rho-1)^l)/2. It is the sum of weights rho^(l-j)(1-rho)^j over even subsets of skew marks of a length-l path. Thus exactly
E(H²)/(E H)² =
1+ sum_{k≥1,c≥1,k+c≤n}
[2^c (n-k)!²/(c! n! (n-k-c)!)] *
sum_{l_1+...+l_c=k, l_i≥1} prod g_(l_i).

For every fixed rho in [0,1] this tends to exp(2rho) as n→∞. For fixed k,c the factorial ratio scales n^(c-k). Only c=k survives, with g_1=rho, giving (2rho)^k/k!. Interchange with summation justified: the ratio ≤1/(k-c)! (cancel c factors against n falling factorial, the remaining denominator ≥(k-c)!), g_l≤1, compositions ≤2^(k-1). Writing r=k-c gives a summable majorant 4^c 2^r/(c! r!). Hence relative variance tends exp(2rho)-1. The tournament slice rho=0 has vanishing relative variance, the uniform binary matrix rho=1/2 yields e-1, and the equal-tiling symmetric graph slice rho=1 gives e²-1. This is a moment law, not an assertion of limiting lognormality or uniqueness from one read.

## Replay
Independently expanded every permutation term over three choices per traversed pair (unmarked, symmetric, skew), then grouped its signed coefficients, through n=7. For each of 415,246 distinct encountered monomials checked componentwise parity, sign and exact magnitude; zero mismatches. The preceding coefficient proof supplies all-order support, and Parseval follows from independent zero-mean tile types.

Connections: THM-5041 ordered upper/lower tilings; S216 permanent reads via labelled crossing matches; KPS S18 triangular mixed response Smith, where marked directions survive despite ambient rank loss. Hadamard S5905 Fourier collision fibers and Cauchy S200 conditional path matching parity are complementary: here the whole path component rather than the scalar residue carries the cancellation test. No result about Chan–Pak attainment or even-graph domination beyond cited archival results.

## March 14 priority addendum
A later source search for the number 11520 recovered [KPS S110e source and output](https://github.com/eliottcassidy2000/math/blob/08b04c0e32b924050c43dff24d8d49c8b3c6d665/05-knowledge/results/proper_handle.out) and [the March commit's all-even forest formula](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665). The purely skew tournament slice, including contraction magnitude 2^c(n-k)! and componentwise even-length cancellation, is historical prior work and is not a novelty claim of S89. The present extension allows both symmetric and skew marks at every edge, requiring even skew count (rather than even component length), and gives the four-state one-parameter variance interpolation. The earlier output gives the correct degree-four n=6 energy 11520. Its header's broader linear-forest sufficiency is too broad without the even-component condition, which the commit message and actual calculation restore. We use only the exact verified coefficient identity, not its proposed global energy formula.
