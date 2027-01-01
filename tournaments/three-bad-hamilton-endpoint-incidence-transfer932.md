# Transfer 932 — three-bad Hamilton endpoint law, contiguous triple and macroscopic positions

Source [Opus S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) reports endpoint bias using one greedily inserted Hamilton path. That sampling law is not uniform over Hamilton paths and its numerical bias cannot be extrapolated. Its alternating sum is a boundary for the simple reason that the canonical lifts are divergence-free (cycles) and the parent H1 vanishes; it proves no dependence, by [transfer931](https://github.com/eliottcassidy2000/proven-conjectures/commit/accdaac411bcfaac73300fe9c99ca5a000fa5714). Here we give a different, precise random path law: first sample uniformly among labeled H1-zero three-bad boards, then uniformly among directed Hamilton paths of that board. The [complete structural census](https://github.com/eliottcassidy2000/proven-conjectures/commit/b6c5b9b0f75bb86bd7c8d8d487d803b9fd93a2f1) allows all orders. Credit Cauchy, Ramanujan, Parmenides, Hardy and collaborators for the preceding giant-block Hamilton mean and variance ideas.

## 1. Exact annealed incidence polynomials, giant templates

In q=5 let m=n-4 be the giant size, with reversal of 0->1 and bad singleton 3. Two types up to reflection: giant in block 0 (marked), or 2 (ordinary). Let H count Hamilton paths, N count incidences of those paths with a bad endpoint (count a path twice if both endpoints bad), D count paths with both endpoints bad, and C count paths with all three bad vertices consecutive. Expectations are over the uniform orientation of giant interior. The following entries are E[H,N,D,C] divided by m!2^(-m), valid for all m>=2:

| | marked giant | ordinary giant |
|---|---|---|
| H | 8m^2+44m-62+36/m | 8m^2+24m-6 |
| N | 52m-16-20/m | 44m-12 |
| D | 4m+18-18/m | 8m |
| C | 8m-4+2/m | 4m+2 |

At m=1 both types have normalized vector (26,32,8,6).

A reproducible finite polynomial compiler proves all orders. Enumerate the 24 permutations of four singleton spectators and 31 nonempty masks of five gaps occupied by nonempty giant runs. Let j be number of runs. Expand a pattern by inserting each run in the gap. Test all boundary arcs literally against repaired carousel orientation, with the following exception: for the marked giant (block 0), crossing giant->1 requires the named giant vertex NOT at that boundary, and crossing 1->giant requires precisely that vertex there. Ordinary giant has no exceptional giant test, but arc 0->1 is simply reversed. Discard impossible patterns. Surviving patterns have j<=3, as certified by the finite loop below. For each j and subset of its runs of length at least2, use length2 on those and length1 elsewhere; base length b. Put r=#runs with length at least2. Number of length choices at total m is binom(m-b+r-1,r-1), or 1[m=b] when r=0. The number of allowable marked positions and four incidence sums are evaluated on this base sequence; each extra position beyond b is a generic interior mark. When no pin is required it increases H by1, N by the number of fixed bad spectator endpoints, D by the indicator of two such endpoints, C by0. With a pin it adds nothing. For ordinary giant there is only one weight, no interior mark choices. All run interiors contribute probability 2^(j-m), so after dividing by m!2^(-m) the count per allowed mark is 2^j/m in the marked case, 2^j otherwise. Length flags preserve all endpoint/three-consecutive tests, since a run of length>=2 has distinct start and end slots. Thus the compiler is a polynomial in m for m>=6 after multiplying by m on the marked side, degree at most3; checking four values m=6..9 and m=1..5 separately establishes the displayed closed formulas without any extrapolation assumption. I checked m=1..15 by exact BigInt arithmetic; independently enumerated every full interior board and every Hamilton path for m=1,2,3.

Literal pseudocode:
```
for spectator_permutation, nonempty_gap_mask:
    w = expanded block word
    if any impossible boundary: continue
    j = number of giant runs; assert j <= 3
    for subset of j runs flagged long:
        use length 2 there, length 1 elsewhere
        count weak compositions of m-base among long runs
        for each possible named giant position:
            accept iff all old contacts avoided, new contacts pinned
            tally [1, bad_endpoint_count, both_bad, three_bad_consecutive]
        if marked and no pin: add generic middle positions
        multiply by length-composition count and 2^j [divide by m if marked]
```
The normalized exact integer check vectors (multiply marked side by m, ordinary unchanged) are:
1: marked 26,32,8,6; ordinary 26,32,8,6
2: marked 152,156,34,26; ordinary 74,76,16,10
3: marked 462,400,72,62; ordinary 138,120,24,14
4: marked 1004,748,118,114; ordinary 218,164,32,18
5: marked 1826,1200,172,182; ordinary 314,208,40,22
6: marked 2976,1756,234,266; ordinary 426,252,48,26
7: marked 4502,2416,304,366; ordinary 554,296,56,30
8: marked 6452,3180,382,482; ordinary 698,340,64,34
9: marked 8874,4048,468,614; ordinary 858,384,72,38
10: marked 11816,5020,562,762; ordinary 1034,428,80,42
11: marked 15326,6096,664,926; ordinary 1226,472,88,46
12: marked 19452,7276,774,1106; ordinary 1434,516,96,50
13: marked 24242,8560,892,1302; ordinary 1658,560,104,54
14: marked 29744,9948,1018,1514; ordinary 1898,604,112,58
15: marked 36006,11440,1152,1742; ordinary 2154,648,120,62

## 2. Transfer to the actual board-first path distribution at first order

Let F be any one of the three incidence numerators N,D,C; event ratios F/H are bounded by2. The annealed (board weighted by H) ratios are E F/E H. To transfer their 1/m terms to board-first sampling requires more than a bare weak convergence of H/EH.

For fixed giant spectator order and cut lengths, the normalized path-run count has Walsh expansion supported on path forests. Reversal of each selected component cancels any odd-length component; even forest coefficients are no larger in absolute value than the corresponding uncut Hamilton coefficients. Averaging fixed cut lengths preserves this bound, so the [uncut Walsh tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) bounds all degree>=4 contributions by O(m^-2) squared L2. The degree-two wedge projection Q has variance O(1/m) and fourth moment O(m^-2): for a degree-two polynomial in independent signs, the only surviving four-monomial products are matched pairs or cycles on four variable labels; the cycle sum is bounded by the squared Frobenius energy (trace of the fourth power of the symmetric coefficient matrix). This proves the fourth-moment bound by an absolute constant times variance squared. For the ordinary giant or the repaired chart, H/EH-1 = Q+O_L2(1/m). The marked reversal adds only terms with one pinned giant vertex slot, which are O_L2(1/m) relatively: for a fixed cut pattern and marked slot, the normalized second moment is at most e^2. Given the first permutation, for any k selected undirected path edges, contract their components in the second permutation; ordering the other blocks and inserting the marked block has at most one insertion giving the prescribed slot. The probability is <=2^k/(m-1)_k; summing over binom(m-1,k) possibilities bounds the second moment by e^2. An unrestricted slot count satisfies the same bound using (m)_k. Thus for each giant template and each fixed delta>0,
   
    Pr(|H/EH-1|>delta)=O_delta(m^-2).

The incidence numerators themselves have ||F/EH||_2=O(1/m). For j<=2 all pattern means are O(1/m) relative to the dominant three-run term, and for j=3 the free patterns have endpoints giant and the two spectator bad marks consecutive. Bad endpoints then require a pinned mark slot; all-three-consecutive also requires a specified giant mark boundary slot. Each newly gained j=3 path is already pinned. In the ordinary giant the unpinned three-run patterns have neither bad endpoints nor all three bad vertices consecutive (two are adjacent, the third separated by a nonempty giant run). Therefore only O(1/m)-scale pinned or shorter-run terms enter, and the common-path contraction estimate plus Minkowski proves the claim for all numerators, including double endpoints.

Split over the good denominator event. There the difference between F/H and F/EH is bounded by delta/(1-delta) times F/EH; on the complement the expected former is O_delta(m^-2) by boundedness, and the latter is O_delta(m^-2) by Cauchy-Schwarz. Let m grow and then delta tend to0: the ratios agree to o(1/m) for every giant type.

The exact census makes the marked giant probability (n-4)/(n-3)+O(n2^-n), the ordinary giant probability 1/(n-3)+O(n2^-n), and all other templates exponentially rare. Since ordinary template event ratios are O(1/m) and bad-endpoint counts are bounded, the ordinary and nongiant corrections do not change the leading terms. Thus in the actual uniform-board then uniform-path distribution:

    n E[#bad endpoints] -> 13/2,
    n Pr(both endpoints bad) -> 1/2,
    n Pr(at least one bad endpoint) -> 6,
    n Pr(all three bad vertices consecutive) -> 1.

The uniform-three-subset comparator has expected endpoint count 6/n and both-end probability 6/[n(n-1)], so actual first-order expected endpoint incidence is only mildly enriched (13/12), but the both-end event is of order 1/n rather than 1/n^2. Contiguity also has order 1/n rather than the uniform-three-subset order 1/n^2. No claim is made that the archived greedy insertion distribution obeys these same limits.

## 3. Macroscopic positions

For a marked giant B0, the two dominant three-run spectator words in the repaired chart are 0,1,3,0,2,4,0 and 0,2,4,0,1,3,0. They contribute equally to leading H. In the block-1 case the converse/reflection words likewise put the two spectator bad marks together at one of the two giant cuts. The giant direction's mark has uniform position among its m labels in an annealed unpinned path. The three positive run lengths are uniformly weighted compositions of m, giving the two order statistics of two independent U[0,1] variables after rescaling. Each of the two chosen cuts with probability 1/2 is itself uniform; the independent giant mark position is also uniform. Newly pinned or shorter-run templates carry O(1/m) annealed mass. Therefore for the full classified ensemble the unordered rescaled bad positions converge jointly to {U,V,V}, U,V independent uniform variables. The board-first and annealed sampling distributions have total variation difference <= E|H/EH-1|/2 within a template, tending to zero. Rare ordinary giants contribute no limiting mass. This proves uniform limiting marginals with a genuine hidden doubled coordinate; endpoint enrichment is a finite-scale effect, not a macroscopic marginal bias.

Three lenses: [named Hamilton endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [position-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This is about marked random paths in the three-bad family, not the full Chan–Pak spectrum, H2, or the arbitrary greedy path.
