# S325: the seven-rail singleton-start sum is itself a binary decoder

Archive index 5383. Source: [rail overlap and hidden order](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/RAIL_OVERLAP_AND_HIDDEN_ORDER.md). Its literal star has an ordinal reservoir U made from a directed-triangle count a and singleton count b. It proves H(T)=7*3^a(2^(9+2a+b)+1), and each singleton's actual start count is 168*3^a*2^(2a_R+b_R), where the suffix counts are to its right. If 3a+b>12, the source identifies U as the intrinsic largest proper module. Thus the set of marked starting vertices is then intrinsic, not arbitrary external labels.

## One aggregate, not a list

Let B(T) be the number of Hamilton paths of the full tournament whose starting vertex is one of the singleton SCCs inside U. It is one nonnegative scalar, the sum of those start counts. Normalize M=B(T)/(168*3^a). Put L=2a+b. For given a,b, the map from reservoir SCC words to M is injective and its image is exactly the length-L binary words tiled by 1 and 00, using precisely b ones and a double-zero tiles, read from the least significant end.

Proof: scan the reservoir right to left. A singleton marks its current suffix coordinate with bit 1 and increases the coordinate by 1. A triangle contributes no singleton mark and increases it by 2, i.e. writes 00. All singleton exponents are distinct, so summation introduces no carry. Conversely read the binary expansion in length L from the least significant end, interpreting 1 as singleton and any 0 as the start of a required double-zero tile. This uniquely decodes the word or rejects it. The source proves (a,s) are determined uniquely by H in this rail; b=s-9-2a. Thus for these intrinsic inflations the pair (H,B) distinguishes every SCC ordering at the same count and order. For small reservoirs the same result holds for the specified marked U only. This is highly special: it does not make an arbitrary sum of marked path counts injective.

There are binom(a+b,b) possible M. Numeric ranking/unranking is a direct binomial recursion. Scan the most significant tile: the 00 branch contains binom(a+b-1,b) smaller words; the 1 branch contains binom(a+b-1,b-1). Recurse with the appropriate updated counts. No enumeration of orientations is needed.

## Sharp low-bit budget, exact minimum gap, and errors

For a,b>=1 the smallest k such that M mod 2^k determines the whole word is exactly L-2. For the upper bound, read L-2 low bits: if this stops halfway through a 00, its remaining zero is forced and the last bit is forced by the residual counts. Otherwise the remaining two sites can only be a 00 or 11, again determined by residual counts. For the lower bound take any common suffix of a-1 double-zeros and b-1 ones; the top three bits can be 001 or 100, which first differ at bit L-3. This is a genuine first-hit bit budget, not a cardinality lower bound.

Every M is congruent to b mod 2 interpreted as 0 or 1 modulo 3: the jth right-to-left one has exponent j-1 mod 2, so the residues alternate (+1,-1) modulo 3. Hence different numeric M have difference divisible by 3, and the minimum positive difference is exactly 3, obtained by placing the two exchanged tiles at the bottom (1 vs 4) with identical remaining tiles above them. As constant-weight binary strings these words have exact minimum Hamming distance two, again from that swap. One erased bit is recoverable, but not one adversarial wrong bit in general. The low-bit budget is a different notion from the information minimum ceil(log2 binom(a+b,b)); the binomial rank achieves the latter if a full exact M is available first.

## If the marks are compressed to an exponent sum instead

Let E be the sum of singleton exponents, not of their path counts. Under uniform choice among the reservoir SCC words,
E=b(b-1)/2+2J,
where J is the number of singleton/triangle inversion pairs (triangle to its right). Its exact count-generating polynomial is the Gaussian binomial [a+b choose b]_q after stripping the constant and factor 2 in the statistic. This follows by the positive recursion P(a,b)=P(a-1,b)+q^a P(a,b-1) on the first (leftmost) tile, with P(a,0)=P(0,b)=1. The exponent sum is a compressed register, and typically collides: at a=b=2, inverse counts J=2 occur twice (M=12 and 33). The mean is b(b-1)/2+ab, variance ab(a+b+1)/3: selecting the b singleton positions uniformly without replacement from 1..a+b identifies J with a constant minus their sum. The usual finite-population variance of that sum is ab(a+b+1)/12; doubling gives the result.

Thus two superficially similar symmetric sums have radically different information: the raw marked-start sum has no carry, whereas the exponent sum is an area statistic losing placement.

## Replay and bridges

{
  "checks": 48602,
  "rows": [
    {
      "a": 1,
      "b": 1,
      "L": 3,
      "count": 2,
      "vals": [
        "1",
        "4"
      ]
    },
    {
      "a": 1,
      "b": 2,
      "L": 4,
      "count": 3,
      "vals": [
        "3",
        "9",
        "12"
      ]
    },
    {
      "a": 1,
      "b": 3,
      "L": 5,
      "count": 4,
      "vals": [
        "7",
        "19",
        "25",
        "28"
      ]
    },
    {
      "a": 2,
      "b": 1,
      "L": 5,
      "count": 3,
      "vals": [
        "1",
        "4",
        "16"
      ]
    },
    {
      "a": 2,
      "b": 2,
      "L": 6,
      "count": 6,
      "vals": [
        "3",
        "9",
        "12",
        "33",
        "36",
        "48"
      ]
    },
    {
      "a": 2,
      "b": 3,
      "L": 7,
      "count": 10,
      "vals": [
        "7",
        "19",
        "25",
        "28",
        "67",
        "73",
        "76",
        "97",
        "100",
        "112"
      ]
    },
    {
      "a": 3,
      "b": 1,
      "L": 7,
      "count": 4,
      "vals": [
        "1",
        "4",
        "16",
        "64"
      ]
    },
    {
      "a": 3,
      "b": 2,
      "L": 8,
      "count": 10,
      "vals": [
        "3",
        "9",
        "12",
        "33",
        "36",
        "48",
        "129",
        "132",
        "144",
        "192"
      ]
    },
    {
      "a": 3,
      "b": 3,
      "L": 9,
      "count": 20,
      "vals": [
        "7",
        "19",
        "25",
        "28",
        "67",
        "73",
        "76",
        "97",
        "100",
        "112",
        "259",
        "265",
        "268",
        "289",
        "292",
        "304",
        "385",
        "388",
        "400",
        "448"
      ]
    }
  ]
}

Exact enumeration for 1<=a,b<=8, 48,602 words, verifies decode, mod-3 constraint, sharp residue cutoff, and minimum numeric gap. Algorithm: recursively append 1 or 00 at current exponent, count down b or a, sort values, compare residue cardinalities at k=L-2 and L-3, and parse every value. General proofs above are independent of the finite audit.

Three fresh archive lenses from the source's lateral pass: [modular Fourier/Zeckendorf routes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/modular_fourier_zeckendorf_routes_20261003.md), [mixed Smith uniform residues](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/third_20260906_smith_density.md), and [planar Jacobian boundary audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/planar_jc48_sep08_four_three_one_audit.md). The first has a literal carry register; here the singleton aggregate itself avoids all carries. Gauss's [physical XOR compiler](https://github.com/eliottcassidy2000/each-problem/commit/5b65a978f2f52aad0d6ecbc48292ae4a4cf203b2) shows a different kind of recovery with noisy queries. The present scalar is exact and physically defined but its bit noise tolerance is only the proved distance two, and neither result alone creates all absolute Chan–Pak targets.
