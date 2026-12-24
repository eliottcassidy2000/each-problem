# Self-converse Hamilton maximality within symmetric score classes first fails at order nine

Transfer 299/5413, actual index 35 (raw ordinal36), [KPS S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1). Historical T091 conjectured that every score class having self-converse representatives maximizes H on one of them (and sometimes asserted all maximizers self-converse). The weak assertion is false first at n=9. The strong assertion already fails at n=8, as the [six H661 classes](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) suggest.

A score list must be symmetric under d→n−1−d to admit a self-converse member. Restrict to these lists; all such lists through n9 have at least one self-converse representative by the exact census below. This restriction does not claim all arbitrary score sequences are symmetric.

| n | all classes | score classes | symmetric score lists | mixed SC/non-SC score lists | SC strictly above NSC | ties | NSC strictly above SC |
|---|---:|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 | 0 | 0 | 0 | 0 |
| 4 | 4 | 4 | 2 | 0 | 0 | 0 | 0 |
| 5 | 12 | 9 | 5 | 0 | 0 | 0 | 0 |
| 6 | 56 | 22 | 6 | 3 | 3 | 0 | 0 |
| 7 | 456 | 59 | 15 | 6 | 6 | 0 | 0 |
| 8 | 6880 | 167 | 19 | 14 | 13 | 1 | 0 |
At n9 there are 48 symmetric score lists. Exactly 46 have only SC maximizing classes; the other two have no SC maximizing class. No mixed maximum ties at n9. Both counterexamples consist of one converse pair of rigid-or-not unmarked classes (no assertion about rigidity needed).

| sorted scores | unrestricted max H | max SC H | difference | # maximizing ordinary classes |
|---|---:|---:|---:|---:|
| 3,3,3,3,4,5,5,5,5 | 2481 | 2467 | 14 | 2 (converse pair) |
| 3,4,4,4,4,4,4,4,5 | 3109 | 3105 | 4 | 2 (converse pair) |

Literal outneighbor bitmask rows, bit j meaning i→j:
* First unrestricted: [322,292,137,403,71,285,302,115,148]. SC best: [118,112,386,391,396,28,316,355,35].
* Second unrestricted: [336,417,267,195,398,29,54,101,232]. SC best: [116,57,274,389,456,156,302,71,163].
Direct endpoint-subset DP independently confirms all four H values and scores. The global order-nine maximum remains 3357 in the regular class, attained by SC, so these are specifically failures of score-conditioned maximality.

## Complete SC census with one marked involution

Any automorphism group of a tournament has odd order: a nontrivial involution would interchange two vertices, reversing their arc. A converse permutation has square an automorphism and taking its odd-order power gives a converse involution. A converse involution fixes at most one vertex; at odd n9 it therefore has one fixed site and four swapped pairs. Conjugate it to τ(i)=8−i. For i<j, orientation bit (i,j) equals bit (τ(j),τ(i)), giving exactly 20 free bits, hence 2^20 labelled charts. The centralizer of τ acts by permuting the four pairs and swapping the two members independently; its order is 4!·2^4. Generate orbits on the bit charts by three adjacent pair transpositions and four within-pair swaps. The entire chart has 2752 orbits, each represented and counted by endpoint-subset DP. Every SC ordinary class appears, possibly more than once (no uniqueness of the marked chart is needed to obtain the maxima). This gives maximum SC H in all 48 score lists without enumerating arbitrary nine-site boards.

## Complete unrestricted score-conditioned maxima without n9 isomorphism enumeration

Every tournament order nine extends some class representative of order eight by one extra vertex. Using the existing complete 6880-class bank, examine all 6880·256=1,761,280 extensions. Of these 498,496 have symmetric score lists, covering precisely the 48 above. Compute each H via the same old-parent endpoint register, not a fresh nine-site DP.

For old vertex set V, let E(S,i) count Hamilton paths in S ending at i, F(S,j) count those starting at j. With b_i=1 for new apex x→i and 0 for i→x, the exact count is
  H(T+x)=Σ_i[(1−b_i)E(V,i)+b_i F(V,i)]
      + Σ_{i,j}(1−b_i)b_j W_{ij},
  W_{ij}=Σ_{∅≠S⊊V} E(S,i)F(V−S,j).
Indeed every path uniquely decomposes at x into its old left/right blocks; first/last cases yield the linear terms. Thus only an 8×8 register and two endpoint vectors are required per old class. Exhaustively scan the 256 binary masks, retaining the score maximum and candidates attaining it. Canonicalize the 499 retained tied presentations by permutations inside tied score blocks; pair with converse. This is enough to classify all maximizing ordinary classes, since any isomorphism preserves scores. No unsupported reduction to only regular scores is used.

The n7 and n8 class census recalculates the smaller SC and non-SC maxima directly, using the same score-canonical representation. At n8 exactly one symmetric mixed class has a tie: 3,3,3,3,4,4,4,4, with two SC and four non-SC maximizers H661. Thus **existence** of an SC maximizer first fails n9, whereas insisting **all** maximize only in SC already fails n8. The archive's n4 claim of a mixed score class also does not match the exact four-class score census.

Three archive lenses: [S18 SC conjecture](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1), [marked endpoint kernel](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa), [one-apex twin audit](https://github.com/eliottcassidy2000/each-problem/commit/42f05e5c90b2a84b60033e3433d5b3b899d44a16). The peer's [self-converse parity fold](https://github.com/eliottcassidy2000/each-problem/commit/138b8682f7a2a4f9b1d55ba7cf518ed60b0612c1fc) motivates the marked involution rather than scalar score matching. The explicit Hamilton inequalities are restricted to the named symmetric score lists; no general maximality claim.

## Exhaustive nine-site symmetric score maxima
Columns are score list, maximum H, maximum SC H, and #SC/#non-SC unmarked maximizing classes.
* (0,1,2,3,4,5,6,7,8): 1, 1; 1/0
* (0,1,2,4,4,4,6,7,8): 3, 3; 1/0
* (0,1,3,3,4,5,5,7,8): 9, 9; 2/0
* (0,1,3,4,4,4,5,7,8): 15, 15; 1/0
* (0,1,4,4,4,4,4,7,8): 15, 15; 1/0
* (0,2,2,2,4,6,6,6,8): 9, 9; 1/0
* (0,2,2,3,4,5,6,6,8): 33, 33; 1/0
* (0,2,2,4,4,4,6,6,8): 51, 51; 1/0
* (0,2,3,3,4,5,5,6,8): 93, 93; 2/0
* (0,2,3,4,4,4,5,6,8): 123, 123; 1/0
* (0,2,4,4,4,4,4,6,8): 135, 135; 1/0
* (0,3,3,3,4,5,5,5,8): 135, 135; 1/0
* (0,3,3,4,4,4,5,5,8): 145, 145; 2/0
* (0,3,4,4,4,4,4,5,8): 159, 159; 4/0
* (0,4,4,4,4,4,4,4,8): 189, 189; 1/0
* (1,1,1,3,4,5,7,7,7): 9, 9; 1/0
* (1,1,1,4,4,4,7,7,7): 27, 27; 1/0
* (1,1,2,2,4,6,6,7,7): 25, 25; 1/0
* (1,1,2,3,4,5,6,7,7): 129, 129; 1/0
* (1,1,2,4,4,4,6,7,7): 195, 195; 1/0
* (1,1,3,3,4,5,5,7,7): 345, 345; 2/0
* (1,1,3,4,4,4,5,7,7): 447, 447; 1/0
* (1,1,4,4,4,4,4,7,7): 495, 495; 1/0
* (1,2,2,2,4,6,6,6,7): 297, 297; 1/0
* (1,2,2,3,4,5,6,6,7): 645, 645; 1/0
* (1,2,2,4,4,4,6,6,7): 831, 831; 1/0
* (1,2,3,3,4,5,5,6,7): 1233, 1233; 2/0
* (1,2,3,4,4,4,5,6,7): 1479, 1479; 1/0
* (1,2,4,4,4,4,4,6,7): 1635, 1635; 1/0
* (1,3,3,3,4,5,5,5,7): 1683, 1683; 1/0
* (1,3,3,4,4,4,5,5,7): 1833, 1833; 2/0
* (1,3,4,4,4,4,4,5,7): 1995, 1995; 3/0
* (1,4,4,4,4,4,4,4,7): 2205, 2205; 1/0
* (2,2,2,2,4,6,6,6,6): 565, 565; 2/0
* (2,2,2,3,4,5,6,6,6): 1197, 1197; 1/0
* (2,2,2,4,4,4,6,6,6): 1467, 1467; 1/0
* (2,2,3,3,4,5,5,6,6): 1655, 1655; 1/0
* (2,2,3,4,4,4,5,6,6): 1819, 1819; 1/0
* (2,2,4,4,4,4,4,6,6): 1983, 1983; 1/0
* (2,3,3,3,4,5,5,5,6): 2073, 2073; 1/0
* (2,3,3,4,4,4,5,5,6): 2283, 2283; 1/0
* (2,3,4,4,4,4,4,5,6): 2535, 2535; 1/0
* (2,4,4,4,4,4,4,4,6): 2595, 2595; 1/0
* (3,3,3,3,4,5,5,5,5): 2481, 2467; 0/2
* (3,3,3,4,4,4,5,5,5): 2721, 2721; 2/0
* (3,3,4,4,4,4,4,5,5): 2919, 2919; 1/0
* (3,4,4,4,4,4,4,4,5): 3109, 3105; 0/2
* (4,4,4,4,4,4,4,4,4): 3357, 3357; 1/0
