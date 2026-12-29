# The archived grid-symmetry bug is a hidden S3 action on staircase coordinates

Transfer 1195. The selected S20db commit is session metadata only; the actual [S20db saved output](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/node_profiles_n7_s20db.out) and [program](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/node_profiles_n7_s20db.py) explicitly claim 401 grid-symmetric tilings belong to NS classes. This is impossible: literal path reversal symmetry is an anti-automorphism. We locate the exact coordinate mismatch and derive its structural consequence.

## A hidden transpose
The code builds orientations from the list
`tiles=[(r,c) for r in range(1,n-1) for c in range(1,n-r)]`,
where the physical unordered pair is {r+c,c−1}. But it tests bit equality with a symmetry permutation built from the different list
`explorer_tiles=[(x,y) for y in range(1,n-1) for x in range(n,y+1,-1)]`.
Both lists have the same row lengths. At the same list index the coordinates satisfy y=r, x=n−c+1. The explorer reflection sends (x,y) to (n−y+1,n−x+1); on the mistaken physical indexing this is **(r,c)→(c,r)**, the diagonal transpose, not the intended global path reversal. The correct reflection of physical pair coordinates sends (r,c)→(r,n−r−c). This explains why the count of fixed binary strings happens to be right, although the individual fixed strings are wrong.

Define the third positive coordinate d=n−r−c. Correct reversal swaps c,d; mistaken transpose swaps r,c. Together they generate the symmetric group on the positive triples r+c+d=n. Therefore exactly

**2^((binom(n−1,2)+3 floor((n−1)/2)+2·1[3 divides n])/6)**

tilings are fixed by both tests. Proof: Burnside on S3. Identity fixes all L=binom(n−1,2) cells, each transposition fixes floor((n−1)/2), each 3-cycle fixes one iff 3 divides n. A binary pattern fixed by both is constant on each triple orbit, hence the indicated power of two. By contrast each individual involution fixes 2^((L+floor((n−1)/2))/2) bit assignments. Thus correct total count is no evidence of correct named classification. The intersection logarithm is n²/12+O(n), whereas each individual fixed bank has logarithm n²/4+O(n).

## Exact replay at seven
All 32768 fixed-path masks, class lookup from transfer 1178. The original wrong permutation and the physical permutation in the archived bit order:
wrong = 0,5,9,12,14,1,6,10,13,2,7,11,3,8,4;
right = 4,3,2,1,0,8,7,6,5,11,10,9,13,12,14.
The old grid test accepts 512 tilings (111 SC,401 NS). The corrected test accepts 512, **all SC**, agreeing with the all-order reversal argument. Only 16 tilings pass both tests (four S3 cell orbits). Across all physical tiling flips, project to the simple converse-merged class edge, discard loops. Tag an edge blue-only if all its physical witnesses are symmetric flips, black-only if none are, mixed otherwise.
- Wrong test: blue-only 0, black-only 1587, mixed 536, exactly the saved output.
- Correct test: blue-only 6, black-only 1997, mixed 120. The 126 edges having at least one symmetric-flip witness agree with the proven common-involution criterion (transfer 1192).

The total SC tiling bank is 7308, NS 25460; the correct fraction of SC tilings that are grid-symmetric is 512/7308, not 111/7308. This verifies the substantive correction rather than merely explaining a discrepancy.

## Three archive lenses
- [Bounded denominator witness refutation](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662): a plausible invariant can fail when the physical witness is required.
- [Path reversal as a primitive generator](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2): reversal acts on vertex labels, whereas transpose of staircase coordinates is not that permutation.
- [Fast-M bug and n-specificity](https://github.com/eliottcassidy2000/math/commit/565c0dda7e0f728e9d17066c29c9b201c260cbfd): reproduce the wrong output before claiming a correction.
- Nemenyi's and Littlewood's independent [symmetric-frame proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae3016476eebc6edb74895cab947c4dd01471c9a) makes the NS grid-symmetric assertion a genuine contradiction. The hidden S3 action diagnoses why matching raw counts did not catch it. Source archive left unchanged under owner main-only new-work instruction.
